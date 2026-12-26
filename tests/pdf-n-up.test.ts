import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';
import { degrees, PDFDocument, PDFName, PDFNumber, StandardFonts, rgb } from 'pdf-lib';
import { createPdfNUp } from '../client/src/lib/second-tools/pdf';

const source = await PDFDocument.create();
const font = await source.embedFont(StandardFonts.Helvetica);
for (let index = 0; index < 5; index += 1) {
  const page = source.addPage([200 + index * 20, 300 + index * 10]);
  page.drawText(`SOURCE-${index + 1}`, { x: 20, y: page.getHeight() - 40, size: 16, font, color: rgb(0, 0, 0) });
}
const sourceBytes = await source.save({ useObjectStreams: false });

const rasterDir = mkdtempSync(join(tmpdir(), 'pdf-n-up-'));
try {
  const visualSource = await PDFDocument.create();
  const visualFont = await visualSource.embedFont(StandardFonts.Helvetica);
  for (const rotation of [0, 90, 180, 270]) {
    const page = visualSource.addPage([240, 160]);
    // Deliberately extends beyond MediaBox: the effective crop is [60,20,180,140].
    page.setCropBox(60, 20, 220, 180);
    page.setRotation(degrees(rotation));
    page.node.set(PDFName.of('UserUnit'), visualSource.context.register(PDFNumber.of(2)));
    page.drawRectangle({ x: 80, y: 30, width: 60, height: 40, color: rgb(0.95, 0.05, 0.05) });
    page.drawRectangle({ x: 140, y: 30, width: 60, height: 40, color: rgb(0.05, 0.75, 0.08) });
    page.drawRectangle({ x: 80, y: 70, width: 60, height: 40, color: rgb(0.08, 0.15, 0.95) });
    page.drawRectangle({ x: 140, y: 70, width: 60, height: 40, color: rgb(0.95, 0.75, 0.05) });
    page.drawText(`ROTATE-${rotation}`, { x: 86, y: 52, size: 7, font: visualFont, color: rgb(1, 1, 1) });
    if (rotation === 270) {
      page.node.delete(PDFName.of('UserUnit'));
    }
  }
  visualSource.catalog.Pages().set(PDFName.of('UserUnit'), visualSource.context.register(PDFNumber.of(2)));
  const visualSourceBytes = await visualSource.save({ useObjectStreams: false });
  const visualSourcePath = join(rasterDir, 'visual-source.pdf');
  writeFileSync(visualSourcePath, visualSourceBytes);
  execFileSync('pdftoppm', ['-png', '-r', '72', visualSourcePath, join(rasterDir, 'source')]);
  const orientationCheck = `from PIL import Image\n\n# Compare color positions in the original raster with the N-Up raster.\ncolors=(("r",(240,30,20)),("g",(15,190,20)),("b",(20,35,240)),("y",(240,190,15)))\ndef centers(path):\n im=Image.open(path).convert("RGB"); out={}\n for name,(rr,gg,bb) in colors:\n  pts=[]\n  for y in range(im.height):\n   for x in range(im.width):\n    r,g,b=im.getpixel((x,y))\n    if abs(r-rr)<35 and abs(g-gg)<35 and abs(b-bb)<35: pts.append((x,y))\n  if not pts: raise AssertionError(f"missing {name} in {path}")\n  out[name]=(sum(x for x,y in pts)/len(pts),sum(y for x,y in pts)/len(pts))\n return out\ndef normalized(c):\n left=min(x for x,y in c.values()); right=max(x for x,y in c.values()); top=min(y for x,y in c.values()); bottom=max(y for x,y in c.values())\n return {k:((x-left)/(right-left),(y-top)/(bottom-top)) for k,(x,y) in c.items()}\nfor i,rotation in enumerate((0,90,180,270),1):\n src=normalized(centers(f"${rasterDir}/source-{i}.png"))\n out=normalized(centers(f"${rasterDir}/output-{i}-1.png"))\n for name in src:\n  if abs(src[name][0]-out[name][0])>.08 or abs(src[name][1]-out[name][1])>.08: raise AssertionError(f"rotation {rotation}, color {name}: source {src[name]} != output {out[name]}")\n print(rotation, "ok")`;
  for (let index = 0; index < 4; index += 1) {
    const single = await PDFDocument.create();
    const [sourcePage] = await single.copyPages(visualSource, [index]);
    single.addPage(sourcePage);
    const inputPath = join(rasterDir, `input-${index + 1}.pdf`);
    const outputPath = join(rasterDir, `output-${index + 1}.pdf`);
    writeFileSync(inputPath, await single.save({ useObjectStreams: false }));
    const outputBytes = await createPdfNUp(await single.save({ useObjectStreams: false }), { pagesPerSheet: 2, paper: 'a4', orientation: 'landscape', gap: 12 });
    writeFileSync(outputPath, outputBytes);
    execFileSync('pdftoppm', ['-f', '1', '-l', '1', '-png', '-r', '72', outputPath, join(rasterDir, `output-${index + 1}`)]);
  }
  execFileSync('python3', ['-c', `${orientationCheck}\n`], { encoding: 'utf8' });
  for (let index = 0; index < 4; index += 1) {
    const sourceRaster = join(rasterDir, `source-${index + 1}.png`);
    const resultRaster = join(rasterDir, `output-${index + 1}-1.png`);
    assert.ok(readFileSync(sourceRaster).length > 0 && readFileSync(resultRaster).length > 0, 'pdftoppm should rasterize source and N-Up output');
  }
} finally {
  rmSync(rasterDir, { recursive: true, force: true });
}

const twoUpBytes = await createPdfNUp(sourceBytes, { pagesPerSheet: 2, paper: 'a4', orientation: 'auto', gap: 12 });
const twoUp = await PDFDocument.load(twoUpBytes);
assert.equal(twoUp.getPageCount(), 3, 'five source pages should produce three 2-up sheets');
assert.deepEqual([twoUp.getPage(0).getWidth(), twoUp.getPage(0).getHeight()], [841.89, 595.28], '2-up automatic orientation should use landscape A4');

const fourUpBytes = await createPdfNUp(sourceBytes, { pagesPerSheet: 4, paper: 'letter', orientation: 'portrait', gap: 0 });
const fourUp = await PDFDocument.load(fourUpBytes);
assert.equal(fourUp.getPageCount(), 2, 'five source pages should produce two 4-up sheets');
assert.deepEqual([fourUp.getPage(0).getWidth(), fourUp.getPage(0).getHeight()], [612, 792], '4-up portrait should use portrait Letter');

const outputText = Buffer.from(twoUpBytes).toString('latin1');
const inflatedStreams = [...outputText.matchAll(/stream\n([\s\S]*?)\nendstream/g)]
  .flatMap((match) => { try { return [inflateSync(Buffer.from(match[1], 'latin1')).toString('latin1')]; } catch { return []; } })
  .join('\n');
for (const marker of ['SOURCE-1', 'SOURCE-2', 'SOURCE-3', 'SOURCE-4', 'SOURCE-5']) {
  assert.ok(inflatedStreams.includes(marker) || inflatedStreams.includes(Buffer.from(marker).toString('hex').toUpperCase()), `embedded output should contain ${marker}`);
}

await assert.rejects(
  () => createPdfNUp(sourceBytes, { pagesPerSheet: 3 as 2 | 4, paper: 'a4', orientation: 'auto', gap: 12 }),
  /Pages per sheet must be 2 or 4/,
);
await assert.rejects(
  () => createPdfNUp(sourceBytes, { pagesPerSheet: 2, paper: 'a4', orientation: 'auto', gap: 73 }),
  /Gap must be between 0 and 72/,
);

console.log('PDF n-up tests passed: sheet count, dimensions, embedded source order markers, and limits.');
