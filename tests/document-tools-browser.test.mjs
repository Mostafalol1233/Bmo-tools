// End-to-end regression for local PDF, EPUB, DOCX and audio utility tools.
// Requires a local app at BMO_BASE_URL (default http://127.0.0.1:5000) and Chromium.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import JSZip from 'jszip';
import * as XLSX from 'xlsx';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { Document, Packer, Paragraph } from 'docx';
import WebSocket from 'ws';

const base = process.env.BMO_BASE_URL || 'http://127.0.0.1:5000';
const chrome = process.env.CHROMIUM_PATH || 'chromium';
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'bmo-doc-tools-test-'));
const profile = path.join(temp, 'chrome');
const downloadDir = path.join(temp, 'downloads');
fs.mkdirSync(downloadDir);
const pdfPath = path.join(temp, 'search.pdf');
const epubPath = path.join(temp, 'book.epub');
const docxPath = path.join(temp, 'draft.docx');
const docxArchivePath = path.join(temp, 'archive-sample.docx');
const pptxPath = path.join(temp, 'slides.pptx');
const audioPath = path.join(temp, 'quiet.wav');
const videoPath = path.join(temp, 'logo-test.webm');
const htmlPath = path.join(temp, 'html-sample.html');
const plainTextPath = path.join(temp, 'plain.txt');
const rtfPath = path.join(temp, 'rtf-sample.rtf');
const exifJpegPath = path.join(temp, 'metadata-sample.jpg');
const markdownPath = path.join(temp, 'markdown-sample.md');
const csvPath = path.join(temp, 'table.csv');
  const tsvPath = path.join(temp, 'matrix.tsv');
  const markdownTablePath = path.join(temp, 'markdown-table.md');
  const xlsxPath = path.join(temp, 'workbook.xlsx');
  const jsonlPath = path.join(temp, 'people.jsonl');
  const jsonArrayPath = path.join(temp, 'array-records.json');
  const transposePath = path.join(temp, 'transpose.csv');
  const auditXlsxPath = path.join(temp, 'audit.xlsx');
  const csvBeforePath = path.join(temp, 'before.csv');
  const csvAfterPath = path.join(temp, 'after.csv');
  const docxTablesPath = path.join(temp, 'tables.docx');
  const stereoAudioPath = path.join(temp, 'stereo.wav');
  const alphaPngPath = path.join(temp, 'alpha.png');
  const batchColorPngPath = path.join(temp, 'batch-color.png');
  const batchColorSecondPngPath = path.join(temp, 'batch-color-second.png');
  const tonePngPath = path.join(temp, 'tones.png');
  const sharpenPngPath = path.join(temp, 'sharpen.png');
  const sharpenSecondPngPath = path.join(temp, 'sharpen-second.png');
  const metadataPngPath = path.join(temp, 'metadata.png');
  const batchSecondPngPath = path.join(temp, 'alpha-second.png');
  const placeholderSecondPath = path.join(temp, 'placeholder-second.png');
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function command(name, args, options = {}) {
  return execFileSync(name, args, { stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 8 * 1024 * 1024, ...options });
}
function wavBytes(samples, sampleRate) { return wavBytesChannels([samples], sampleRate); }
function wavBytesChannels(channels, sampleRate) {
  const frames = channels[0].length;
  const channelCount = channels.length;
  if (!frames || channelCount < 1 || channelCount > 2 || channels.some((channel) => channel.length !== frames)) throw new Error('Test WAV channels must have equal non-empty lengths.');
  const dataBytes = frames * channelCount * 2;
  const output = Buffer.alloc(44 + dataBytes);
  output.write('RIFF', 0); output.writeUInt32LE(36 + dataBytes, 4); output.write('WAVE', 8);
  output.write('fmt ', 12); output.writeUInt32LE(16, 16); output.writeUInt16LE(1, 20); output.writeUInt16LE(channelCount, 22);
  output.writeUInt32LE(sampleRate, 24); output.writeUInt32LE(sampleRate * channelCount * 2, 28); output.writeUInt16LE(channelCount * 2, 32); output.writeUInt16LE(16, 34);
  output.write('data', 36); output.writeUInt32LE(dataBytes, 40);
  let offset = 44;
  for (let frame = 0; frame < frames; frame += 1) for (const channel of channels) {
    const sample = channel[frame];
    output.writeInt16LE(Math.round(sample < 0 ? sample * 0x8000 : sample * 0x7fff), offset);
    offset += 2;
  }
  return output;
}
function exifJpegBytes() {
  const tiff = Buffer.alloc(44);
  tiff.write('II', 0, 'ascii'); tiff.writeUInt16LE(42, 2); tiff.writeUInt32LE(8, 4); tiff.writeUInt16LE(2, 8);
  const makeEntry = 10; const makeOffset = 38;
  tiff.writeUInt16LE(0x010f, makeEntry); tiff.writeUInt16LE(2, makeEntry + 2); tiff.writeUInt32LE(6, makeEntry + 4); tiff.writeUInt32LE(makeOffset, makeEntry + 8);
  const orientationEntry = makeEntry + 12;
  tiff.writeUInt16LE(0x0112, orientationEntry); tiff.writeUInt16LE(3, orientationEntry + 2); tiff.writeUInt32LE(1, orientationEntry + 4); tiff.writeUInt16LE(6, orientationEntry + 8);
  tiff.write('Canon\0', makeOffset, 'ascii');
  const identifier = Buffer.from('Exif\0\0', 'ascii');
  const segmentLength = 2 + identifier.length + tiff.length;
  const segment = Buffer.alloc(2); segment.writeUInt16BE(segmentLength);
  return Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe1]), segment, identifier, tiff, Buffer.from([0xff, 0xd9])]);
}
function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function pngChunk(type, payload) {
  const typeBytes = Buffer.from(type, 'ascii');
  const data = Buffer.from(payload);
  const body = Buffer.concat([typeBytes, data]);
  const chunk = Buffer.alloc(12 + data.length);
  chunk.writeUInt32BE(data.length, 0);
  body.copy(chunk, 4);
  chunk.writeUInt32BE(crc32(body), 8 + data.length);
  return chunk;
}
async function until(fn, description, timeout = 30000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    const value = await fn();
    if (value) return value;
    await delay(200);
  }
  throw new Error(`Timed out waiting for ${description}`);
}

let browser;
let socket;
try {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  pdf.addPage([360, 220]).drawText('Invoice AB-123 with searchable text.', { x: 20, y: 120, font, size: 14 });
  pdf.addPage([360, 220]).drawText('Archive ab-123 on page two.', { x: 20, y: 120, font, size: 14 });
  fs.writeFileSync(pdfPath, await pdf.save());
  const docx = await Packer.toBuffer(new Document({ sections: [{ children: [new Paragraph('Hello world'), new Paragraph('Second line')] }] }));
  fs.writeFileSync(docxPath, docx);
  const docxArchive = new JSZip();
  docxArchive.file('word/document.xml', '<w:document xmlns:w="urn:word" xmlns:r="urn:rel"><w:body><w:p><w:r><w:t>Review this paragraph.</w:t></w:r><w:commentRangeStart w:id="4"/><w:commentRangeEnd w:id="4"/></w:p><w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Browser outline</w:t></w:r></w:p><w:p><w:hyperlink r:id="rIdLink"><w:r><w:t>Linked reference</w:t></w:r></w:hyperlink></w:p></w:body></w:document>');
  docxArchive.file('word/comments.xml', '<w:comments xmlns:w="urn:word"><w:comment w:id="4" w:author="Editor &amp; Co" w:date="2026-12-01T10:00:00Z"><w:p><w:r><w:t>Please review &amp; revise.</w:t></w:r></w:p></w:comment></w:comments>');
  docxArchive.file('word/_rels/document.xml.rels', '<Relationships><Relationship Id="rIdLink" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="https://example.test/browser" TargetMode="External"/></Relationships>');
  docxArchive.file('word/footnotes.xml', '<w:footnotes xmlns:w="urn:word"><w:footnote w:id="2"><w:p><w:r><w:t>Browser footnote.</w:t></w:r></w:p></w:footnote></w:footnotes>');
  docxArchive.file('word/endnotes.xml', '<w:endnotes xmlns:w="urn:word"><w:endnote w:id="3"><w:p><w:r><w:t>Browser endnote.</w:t></w:r></w:p></w:endnote></w:endnotes>');
  docxArchive.file('word/media/image1.png', Buffer.from([137, 80, 78, 71, 1, 2, 3]));
  fs.writeFileSync(docxArchivePath, await docxArchive.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  const docxTables = new JSZip();
  docxTables.file('word/document.xml', '<w:document xmlns:w="urn:word"><w:body><w:tbl><w:tr><w:tc><w:p><w:r><w:t>Name</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Value &amp; notes</w:t></w:r></w:p></w:tc></w:tr><w:tr><w:tc><w:p><w:r><w:t>Alpha, beta</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>=2+2</w:t></w:r></w:p></w:tc></w:tr></w:tbl></w:body></w:document>');
  fs.writeFileSync(docxTablesPath, await docxTables.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  const pptx = new JSZip();
  pptx.file('ppt/presentation.xml', '<p:presentation xmlns:p="urn:p"/>');
  pptx.file('ppt/slides/slide1.xml', '<p:sld xmlns:p="urn:p" xmlns:a="urn:a" xmlns:r="urn:rel"><p:sp><a:p><a:r><a:rPr><a:hlinkClick r:id="rIdLink" tooltip="Open reference"/></a:rPr><a:t>First &amp; foremost</a:t></a:r></a:p><a:p><a:r><a:t>Opening slide</a:t></a:r></a:p></p:sp></p:sld>');
  pptx.file('ppt/slides/_rels/slide1.xml.rels', '<Relationships><Relationship Id="rIdLink" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="https://slides.example.test/browser" TargetMode="External"/></Relationships>');
  pptx.file('ppt/slides/slide2.xml', '<p:sld xmlns:p="urn:p" xmlns:a="urn:a"><p:sp><a:p><a:r><a:t>Second slide</a:t></a:r></a:p></p:sp><p:pic><p:nvPicPr/></p:pic><p:graphicFrame><a:graphic><a:graphicData><a:tbl><a:tr/></a:tbl></a:graphicData></a:graphic></p:graphicFrame></p:sld>');
  pptx.file('ppt/notesSlides/notesSlide1.xml', '<p:notes xmlns:p="urn:p" xmlns:a="urn:a"><p:sp><p:ph type="sldNum"/><a:p><a:r><a:t>999</a:t></a:r></a:p></p:sp><p:sp><p:ph type="body" idx="1"/><a:p><a:r><a:t>Explain &amp; discuss</a:t></a:r></a:p></p:sp></p:notes>');
  pptx.file('ppt/notesSlides/_rels/notesSlide1.xml.rels', '<Relationships><Relationship Type="slide" Target="../slides/slide1.xml"/></Relationships>');
  pptx.file('ppt/media/image1.png', Buffer.from([137, 80, 78, 71, 8, 9, 10]));
  fs.writeFileSync(pptxPath, await pptx.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  const sampleRate = 48_000;
  const samples = Float32Array.from({ length: sampleRate }, (_, index) => 0.25 * Math.sin(2 * Math.PI * 440 * index / sampleRate));
  fs.writeFileSync(audioPath, wavBytes(samples, sampleRate));
  const stereoLeft = Float32Array.from({ length: sampleRate }, (_, index) => index >= sampleRate * 0.2 && index < sampleRate * 0.6 ? 0 : 0.2 * Math.sin(2 * Math.PI * 440 * index / sampleRate));
  const stereoRight = Float32Array.from({ length: sampleRate }, (_, index) => index >= sampleRate * 0.2 && index < sampleRate * 0.6 ? 0 : 0.1 * Math.sin(2 * Math.PI * 660 * index / sampleRate));
  fs.writeFileSync(stereoAudioPath, wavBytesChannels([stereoLeft, stereoRight], sampleRate));
  fs.writeFileSync(exifJpegPath, exifJpegBytes());
  fs.writeFileSync(htmlPath, '<!doctype html><html><head><title>hidden title</title></head><body><h1>Heading</h1><p>A &amp; B <script>script-leak</script></p></body></html>');
  fs.writeFileSync(plainTextPath, 'One & <two>\nSecond line\n');
  fs.writeFileSync(rtfPath, '{\\rtf1\\ansi Plain & text\\par second line\\par Unicode: \\u1575?}');
  fs.writeFileSync(markdownPath, '# Converted heading\n\nA **bold** sentence.\n\n<script>not-active</script>');
  fs.writeFileSync(csvPath, 'Name,Notes\nAda,"Design | docs"\nEve,<script>alert(1)</script>');
  fs.writeFileSync(tsvPath, 'Name\tNotes\nFile\tUses tabs');
  fs.writeFileSync(markdownTablePath, '| Name | Note | Formula |\n| --- | --- | --- |\n| Ada | Design \\| docs | =2+2 |\n| Eve | &lt;script&gt; | +cmd |');
  const xlsxFixture = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(xlsxFixture, XLSX.utils.aoa_to_sheet([['Name', 'Score'], ['Ada', 10], ['Eve', 7]]), 'People');
  XLSX.utils.book_append_sheet(xlsxFixture, XLSX.utils.aoa_to_sheet([['ID', 'Amount'], [1, 3]]), 'Sales');
  fs.writeFileSync(xlsxPath, XLSX.write(xlsxFixture, { bookType: 'xlsx', type: 'buffer' }));
  const auditFixture = XLSX.utils.book_new();
  const auditSheet = XLSX.utils.aoa_to_sheet([['Name', 'Calc', 'Link'], ['Ada', 2, 'Example']]);
  auditSheet.B2 = { t: 'n', v: 2, f: '1+1' };
  auditSheet.C2 = { t: 's', v: 'Example', l: { Target: 'https://example.test', Tooltip: 'Example site' } };
  XLSX.utils.book_append_sheet(auditFixture, auditSheet, 'Audit');
  fs.writeFileSync(auditXlsxPath, XLSX.write(auditFixture, { bookType: 'xlsx', type: 'buffer' }));
  fs.writeFileSync(jsonlPath, '{"name":"Ada","score":10,"formula":"=2+2"}\n{"name":"Eve","active":true}\n');

  const zip = new JSZip();
  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });
  zip.file('META-INF/container.xml', '<container xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OPS/book.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
  zip.file('OPS/chapter-1.xhtml', '<html xmlns="http://www.w3.org/1999/xhtml"><body><h1>Browser book</h1><p>First chapter.</p><script>ignoreThis()</script></body></html>');
  zip.file('OPS/chapter-2.xhtml', '<html xmlns="http://www.w3.org/1999/xhtml"><body><h2>Second chapter</h2><p>In spine order.</p></body></html>');
  zip.file('OPS/book.opf', '<package xmlns="http://www.idpf.org/2007/opf"><metadata><dc:title xmlns:dc="http://purl.org/dc/elements/1.1/">Browser EPUB</dc:title></metadata><manifest><item id="c1" href="chapter-1.xhtml" media-type="application/xhtml+xml"/><item id="c2" href="chapter-2.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="c1"/><itemref idref="c2"/></spine></package>');
  fs.writeFileSync(epubPath, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));

  const health = await fetch(base);
  assert.ok(health.ok, `Local app server at ${base} returned ${health.status}`);
  browser = spawn(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
  const activePort = path.join(profile, 'DevToolsActivePort');
  await until(() => fs.existsSync(activePort), 'Chromium debugging endpoint', 20000);
  const port = fs.readFileSync(activePort, 'utf8').split('\n')[0];
  const targetResponse = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' });
  if (!targetResponse.ok) throw new Error(`Chromium could not create a test tab (${targetResponse.status})`);
  const target = await targetResponse.json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await once(socket, 'open');
  let sequence = 0;
  const requests = new Map();
  socket.on('message', (buffer) => {
    const message = JSON.parse(buffer.toString());
    const pending = requests.get(message.id);
    if (!pending) return;
    requests.delete(message.id);
    if (message.error) pending.reject(new Error(`${message.error.message} (${message.id})`));
    else pending.resolve(message.result);
  });
  const cdp = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence;
    requests.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const result = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  const pngBase64 = await evaluate(`(() => { const canvas=document.createElement('canvas'); canvas.width=4; canvas.height=3; const context=canvas.getContext('2d'); const image=context.createImageData(4,3); const set=(x,y,r,g,b,a)=>image.data.set([r,g,b,a],(y*4+x)*4); set(1,1,255,0,0,255); set(2,1,255,0,0,128); context.putImageData(image,0,0); return canvas.toDataURL('image/png').split(',')[1]; })()`);
  fs.writeFileSync(alphaPngPath, Buffer.from(pngBase64, 'base64'));
  fs.copyFileSync(alphaPngPath, batchColorPngPath);
  fs.copyFileSync(alphaPngPath, batchColorSecondPngPath);
  fs.copyFileSync(alphaPngPath, batchSecondPngPath);
  const tonePngBase64 = await evaluate(`(() => { const canvas=document.createElement('canvas'); canvas.width=4; canvas.height=3; const context=canvas.getContext('2d'); const image=context.createImageData(4,3); const tones=[0,64,128,192]; for(let y=0;y<3;y++) for(let x=0;x<4;x++){const offset=(y*4+x)*4;image.data.set([tones[x],tones[x],tones[x],255],offset)} context.putImageData(image,0,0); return canvas.toDataURL('image/png').split(',')[1]; })()`);
  fs.writeFileSync(tonePngPath, Buffer.from(tonePngBase64, 'base64'));
  const sharpenPngBase64 = await evaluate(`(() => { const canvas=document.createElement('canvas'); canvas.width=3; canvas.height=3; const context=canvas.getContext('2d'); const image=context.createImageData(3,3); for(let y=0;y<3;y++) for(let x=0;x<3;x++){const value=x===1&&y===1?120:100;image.data.set([value,value,value,255],(y*3+x)*4)} context.putImageData(image,0,0); return canvas.toDataURL('image/png').split(',')[1]; })()`);
  fs.writeFileSync(sharpenPngPath, Buffer.from(sharpenPngBase64, 'base64'));
  fs.copyFileSync(sharpenPngPath, sharpenSecondPngPath);
  const videoBase64 = await evaluate(`(async()=>{const canvas=document.createElement('canvas');canvas.width=160;canvas.height=120;const context=canvas.getContext('2d');const stream=canvas.captureStream(12);const mime=['video/webm;codecs=vp8','video/webm'].find((type)=>MediaRecorder.isTypeSupported(type));if(!mime)throw new Error('Chromium does not support WebM MediaRecorder for the logo overlay test.');const recorder=new MediaRecorder(stream,{mimeType:mime});const chunks=[];const stopped=new Promise((resolve,reject)=>{recorder.addEventListener('dataavailable',(event)=>{if(event.data.size)chunks.push(event.data)});recorder.addEventListener('error',()=>reject(new Error('Synthetic video recording failed.')));recorder.addEventListener('stop',()=>resolve(new Blob(chunks,{type:mime})),{once:true})});recorder.start();for(let frame=0;frame<10;frame++){context.fillStyle=frame%2?'#0000ff':'#0030f0';context.fillRect(0,0,160,120);await new Promise((resolve)=>setTimeout(resolve,100))}recorder.stop();const blob=await stopped;stream.getTracks().forEach((track)=>track.stop());const bytes=new Uint8Array(await blob.arrayBuffer());let binary='';for(const byte of bytes)binary+=String.fromCharCode(byte);return btoa(binary)})()`);
  fs.writeFileSync(videoPath, Buffer.from(videoBase64, 'base64'));
  assert.ok(fs.statSync(videoPath).size > 100, 'synthetic WebM fixture should contain video data');
  const basePng = fs.readFileSync(alphaPngPath);
  const metadataMarker = Buffer.from('Comment\0private-test-marker', 'latin1');
  fs.writeFileSync(metadataPngPath, Buffer.concat([basePng.subarray(0, 33), pngChunk('tEXt', metadataMarker), basePng.subarray(33)]));
  assert.ok(fs.readFileSync(metadataPngPath).includes(Buffer.from('private-test-marker')));
  const readPngPixel = async (filePath, x, y) => {
    const encoded = fs.readFileSync(filePath).toString('base64');
    const pixel = await evaluate(`(async()=>{const response=await fetch('data:image/png;base64,${encoded}');const bitmap=await createImageBitmap(await response.blob());const canvas=document.createElement('canvas');canvas.width=bitmap.width;canvas.height=bitmap.height;const context=canvas.getContext('2d');context.drawImage(bitmap,0,0);const data=Array.from(context.getImageData(${x},${y},1,1).data);bitmap.close();return JSON.stringify(data);})()`);
    return JSON.parse(pixel);
  };
  const navigate = async (toolId, hasFileInput = true) => {
    await cdp('Page.navigate', { url: `${base}/tools/${toolId}` });
    await until(() => evaluate(hasFileInput ? `!!document.querySelector('#file-${toolId}')` : "!!document.querySelector('form button[type=submit]')"), `${toolId} form`);
  };
  const waitForResult = async (label) => await until(async () => {
    const state = await evaluate("JSON.stringify({error: document.querySelector('[role=alert]')?.textContent || '', done: !!document.querySelector('[role=status] ul button')})");
    const parsed = JSON.parse(state);
    if (parsed.error) throw new Error(`${label} UI failed: ${parsed.error}`);
    return parsed.done;
  }, `${label} result`);
  const downloadAt = async (index, extension, label = 'tool') => {
    const previous = new Set(fs.readdirSync(downloadDir));
    const count = await evaluate("document.querySelectorAll('[role=status] ul button').length");
    if (count <= index) throw new Error(`Expected ${label} output download button ${index}, found ${count}.`);
    await evaluate(`document.querySelectorAll('[role=status] ul button')[${index}].click()`);
    try { return await until(() => {
      const files = fs.readdirSync(downloadDir).filter((name) => !previous.has(name) && name.endsWith(extension) && !name.endsWith('.crdownload'));
      return files.length ? path.join(downloadDir, files[files.length - 1]) : null;
    }, `downloaded ${extension} output`, 10000); }
    catch (error) {
      const controls = await evaluate("JSON.stringify({status:document.querySelector('[role=status]')?.innerText||'',buttons:[...document.querySelectorAll('[role=status] ul button')].map(button=>({text:button.innerText,aria:button.getAttribute('aria-label'),disabled:button.disabled,html:button.outerHTML.slice(0,240)}))})");
      throw new Error(`${label} download timed out; directory=${JSON.stringify(fs.readdirSync(downloadDir))}; controls=${controls}; ${error.message}`);
    }
  };
  const downloadFirst = async (extension, label) => downloadAt(0, extension, label);
  const runFileToolPath = async (toolId, filePath, outputExtension, fields = {}) => {
    await navigate(toolId);
    const root = await cdp('DOM.getDocument', { depth: 1 });
    const input = await cdp('DOM.querySelector', { nodeId: root.root.nodeId, selector: `#file-${toolId}` });
    await cdp('DOM.setFileInputFiles', { nodeId: input.nodeId, files: Array.isArray(filePath) ? filePath : [filePath] });
    if (Object.keys(fields).length) {
      const encoded = JSON.stringify(fields);
      await evaluate(`(() => { for (const [key,value] of Object.entries(${encoded})) { const e=document.querySelector('#${toolId}-'+key); if(!e) throw new Error('Missing file-tool form field '+key); const p=e instanceof HTMLSelectElement?HTMLSelectElement.prototype:e instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p,'value').set.call(e,value); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); } })()`);
    }
    await evaluate("document.querySelector('form button[type=submit]').click()");
    await waitForResult(toolId);
    return await downloadFirst(outputExtension, toolId);
  };
  const runBatchImageTool = async (toolId, filePaths, fields = {}) => {
    const outputPath = await runFileToolPath(toolId, filePaths, '.png', fields);
    const outputCount = Number(await evaluate("document.querySelectorAll('[role=status] ul li').length"));
    assert.equal(outputCount, filePaths.length, `${toolId} should produce one PNG for each input image`);
    return outputPath;
  };
  const downloadBatchZip = async () => {
    const previous = new Set(fs.readdirSync(downloadDir));
    await evaluate("(()=>{const button=[...document.querySelectorAll('[role=status] button')].find((item)=>item.textContent.includes('ZIP'));if(!button)throw new Error('Batch ZIP control is missing');button.click()})()");
    return await until(() => {
      const files = fs.readdirSync(downloadDir).filter((name) => !previous.has(name) && name.endsWith('.zip') && !name.endsWith('.crdownload'));
      return files.length ? path.join(downloadDir, files[files.length - 1]) : null;
    }, 'downloaded batch ZIP');
  };
  const runFileTool = async (toolId, filePath, outputExtension, fields = {}) => {
    const outputPath = await runFileToolPath(toolId, filePath, outputExtension, fields);
    return fs.readFileSync(outputPath, 'utf8');
  };
  const runMultiFileTool = async (toolId, filePaths, outputExtension, fields = {}) => {
    const outputPath = await runFileToolPath(toolId, filePaths, outputExtension, fields);
    return fs.readFileSync(outputPath, 'utf8');
  };
  const runTextareaTool = async (toolId, text) => {
    await navigate(toolId, false);
    const encoded = JSON.stringify(text);
    await evaluate(`(() => { const e=document.querySelector('#${toolId}-text'); const s=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set; s.call(e,${encoded}); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); })()`);
    await evaluate("document.querySelector('form button[type=submit]').click()");
    return await until(async () => {
      const state = JSON.parse(await evaluate("JSON.stringify({error:document.querySelector('[role=alert]')?.textContent||'',text:document.querySelector('section[aria-live=polite] pre')?.textContent||''})"));
      if (state.error) throw new Error(`${toolId} UI failed: ${state.error}`);
      return state.text || null;
    }, `${toolId} rendered result`);
  };
  const runFormTool = async (toolId, fields) => {
    await navigate(toolId, false);
    const encoded = JSON.stringify(fields);
    await evaluate(`(() => { for (const [key,value] of Object.entries(${encoded})) { const e=document.querySelector('#${toolId}-'+key); if(!e) throw new Error('Missing form field '+key); const p=e instanceof HTMLSelectElement?HTMLSelectElement.prototype:e instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p,'value').set.call(e,value); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); } })()`);
    await evaluate("document.querySelector('form button[type=submit]').click()");
    return await until(async () => {
      const state = JSON.parse(await evaluate("JSON.stringify({error:document.querySelector('[role=alert]')?.textContent||'',text:document.querySelector('section[aria-live=polite] pre')?.textContent||''})"));
      if (state.error) throw new Error(`${toolId} UI failed: ${state.error}`);
      return state.text || null;
    }, `${toolId} rendered result`);
  };
  const runNoFileToolPath = async (toolId, fields, outputExtension) => {
    await navigate(toolId, false);
    const encoded = JSON.stringify(fields);
    await evaluate(`(() => { for (const [key,value] of Object.entries(${encoded})) { const e=document.querySelector('#${toolId}-'+key); if(!e) throw new Error('Missing form field '+key); const p=e instanceof HTMLSelectElement?HTMLSelectElement.prototype:e instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p,'value').set.call(e,value); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); } })()`);
    await evaluate("document.querySelector('form button[type=submit]').click()");
    await waitForResult(toolId);
    return await downloadFirst(outputExtension);
  };
  const runDownloadedFormTool = async (toolId, fields, outputExtension) => {
    const outputPath = await runNoFileToolPath(toolId, fields, outputExtension);
    const bytes = fs.readFileSync(outputPath);
    assert.ok(bytes.length > 0, `${toolId} should produce a non-empty ${outputExtension} file`);
    return { path: outputPath, text: bytes.toString('utf8') };
  };

  await cdp('Page.enable');
  await cdp('DOM.enable');
  await cdp('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: downloadDir });

  await navigate('pdf-text-search');
  let root = await cdp('DOM.getDocument', { depth: 1 });
  let input = await cdp('DOM.querySelector', { nodeId: root.root.nodeId, selector: '#file-pdf-text-search' });
  await cdp('DOM.setFileInputFiles', { nodeId: input.nodeId, files: [pdfPath] });
  await evaluate("(() => { const e=document.querySelector('#pdf-text-search-phrase'); const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; s.call(e,'AB-123'); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); const c=document.querySelector('#pdf-text-search-caseSensitive'); const t=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set; t.call(c,'yes'); c.dispatchEvent(new Event('change',{bubbles:true})); })()");
  assert.equal(await evaluate("document.querySelector('#pdf-text-search-phrase').value"), 'AB-123');
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await waitForResult('PDF text search');
  const jsonPath = await downloadFirst('.json');
  const report = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  assert.equal(report.phrase, 'AB-123');
  assert.equal(report.totalMatches, 1, 'case-sensitive browser search should match only the first page');
  assert.equal(report.pages[0].page, 1);
  assert.match(report.pages[0].snippets[0], /AB-123/);
  const pdfMarkdown = await runFileTool('pdf-to-markdown', pdfPath, '.md');
  assert.match(pdfMarkdown, /## Page 1/);
  assert.match(pdfMarkdown, /Invoice AB-123 with searchable text/);
  assert.match(pdfMarkdown, /## Page 2/);
  assert.match(pdfMarkdown, /Archive ab-123 on page two/);

  await navigate('epub-to-text');
  root = await cdp('DOM.getDocument', { depth: 1 });
  input = await cdp('DOM.querySelector', { nodeId: root.root.nodeId, selector: '#file-epub-to-text' });
  await cdp('DOM.setFileInputFiles', { nodeId: input.nodeId, files: [epubPath] });
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await waitForResult('EPUB-to-text');
  const textPath = await downloadFirst('.txt');
  const text = fs.readFileSync(textPath, 'utf8');
  assert.equal(text, 'Browser book\n\nFirst chapter.\n\nSecond chapter\n\nIn spine order.');
  assert.ok(!text.includes('ignoreThis'));

  await navigate('docx-to-json');
  root = await cdp('DOM.getDocument', { depth: 1 });
  input = await cdp('DOM.querySelector', { nodeId: root.root.nodeId, selector: '#file-docx-to-json' });
  await cdp('DOM.setFileInputFiles', { nodeId: input.nodeId, files: [docxPath] });
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await waitForResult('DOCX-to-JSON');
  const docxJsonPath = await downloadFirst('.json');
  const docxJson = JSON.parse(fs.readFileSync(docxJsonPath, 'utf8'));
  assert.equal(docxJson.source, 'draft.docx');
  assert.deepEqual(docxJson.paragraphs, ['Hello world', 'Second line']);

  await navigate('docx-word-count');
  root = await cdp('DOM.getDocument', { depth: 1 });
  input = await cdp('DOM.querySelector', { nodeId: root.root.nodeId, selector: '#file-docx-word-count' });
  await cdp('DOM.setFileInputFiles', { nodeId: input.nodeId, files: [docxPath] });
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await waitForResult('DOCX word count');
  const countPath = await downloadFirst('-count.txt');
  const countText = fs.readFileSync(countPath, 'utf8');
  assert.match(countText, /Words: 4/);
  assert.match(countText, /Paragraphs: 2/);

  const docxTablesCsvPath = await runFileToolPath('docx-tables-to-csv', docxTablesPath, '.zip');
  const docxTablesCsvZip = await JSZip.loadAsync(fs.readFileSync(docxTablesCsvPath));
  const exportedTableCsv = await docxTablesCsvZip.file('tables/table-001.csv').async('string');
  assert.match(exportedTableCsv, /Name,Value & notes/);
  assert.match(exportedTableCsv, /"Alpha, beta",'=2\+2/);
  assert.equal(JSON.parse(await docxTablesCsvZip.file('tables-index.json').async('string')).tables[0].rows, 2);
  const docxTablesJson = JSON.parse(await runFileTool('docx-tables-to-json', docxTablesPath, '.json'));
  assert.deepEqual(docxTablesJson.tables[0].rows, [['Name', 'Value & notes'], ['Alpha, beta', '=2+2']]);

  const docxMediaPath = await runFileToolPath('docx-extract-images', docxArchivePath, '.zip');
  const docxMedia = await JSZip.loadAsync(fs.readFileSync(docxMediaPath));
  assert.ok(docxMedia.file('media/001-image1.png'));
  assert.deepEqual([...await docxMedia.file('media/001-image1.png').async('uint8array')], [137, 80, 78, 71, 1, 2, 3]);
  const commentsPath = await runFileToolPath('docx-comments-report', docxArchivePath, '.json');
  const comments = JSON.parse(fs.readFileSync(commentsPath, 'utf8'));
  assert.equal(comments.commentsFound, 1);
  assert.equal(comments.comments[0].author, 'Editor & Co');
  assert.equal(comments.comments[0].text, 'Please review & revise.');
  assert.equal(comments.comments[0].anchorParagraph, 'Review this paragraph.');
  const docxOutline = JSON.parse(await runFileTool('docx-heading-outline', docxArchivePath, '.json'));
  assert.deepEqual(docxOutline.headings.map(({ level, text }) => ({ level, text })), [{ level: 1, text: 'Browser outline' }]);
  const docxLinkReport = JSON.parse(await runFileTool('docx-hyperlink-report', docxArchivePath, '.json'));
  assert.deepEqual(docxLinkReport.hyperlinks[0], { paragraph: 3, text: 'Linked reference', target: 'https://example.test/browser', anchor: '', mode: 'External' });
  const docxNotesReport = JSON.parse(await runFileTool('docx-notes-to-json', docxArchivePath, '.json'));
  assert.equal(docxNotesReport.footnotes[0].text, 'Browser footnote.');
  assert.equal(docxNotesReport.endnotes[0].text, 'Browser endnote.');

  const pptxText = await runFileTool('pptx-to-text', pptxPath, '.txt');
  assert.ok(pptxText.indexOf('Slide 1') < pptxText.indexOf('Slide 2'));
  assert.match(pptxText, /First & foremost/);
  assert.match(pptxText, /Second slide/);
  const pptxJson = JSON.parse(await runFileTool('pptx-to-json', pptxPath, '.json'));
  assert.equal(pptxJson.slideCount, 2);
  assert.deepEqual(pptxJson.slides[0].paragraphs, ['First & foremost', 'Opening slide']);
  const pptxInventory = JSON.parse(await runFileTool('pptx-slide-inventory', pptxPath, '.json'));
  assert.equal(pptxInventory.slides[1].pictures, 1);
  assert.equal(pptxInventory.slides[1].graphicFrames, 1);
  assert.equal(pptxInventory.slides[1].tables, 1);
  const pptxLinkReport = JSON.parse(await runFileTool('pptx-hyperlink-report', pptxPath, '.json'));
  assert.deepEqual(pptxLinkReport.hyperlinks[0], { slide: 1, text: 'First & foremost', target: 'https://slides.example.test/browser', action: '', tooltip: 'Open reference' });
  const pptxNotes = await runFileTool('pptx-speaker-notes', pptxPath, '.txt');
  assert.match(pptxNotes, /Slide 1 notes:/);
  assert.match(pptxNotes, /Explain & discuss/);
  assert.doesNotMatch(pptxNotes, /999/);
  const pptxMediaPath = await runFileToolPath('pptx-extract-images', pptxPath, '.zip');
  const pptxMedia = await JSZip.loadAsync(fs.readFileSync(pptxMediaPath));
  assert.ok(pptxMedia.file('media/001-image1.png'));
  assert.deepEqual([...await pptxMedia.file('media/001-image1.png').async('uint8array')], [137, 80, 78, 71, 8, 9, 10]);

  const exifReportPath = await runFileToolPath('image-exif-viewer', exifJpegPath, '.json');
  const exifReport = JSON.parse(fs.readFileSync(exifReportPath, 'utf8'));
  assert.equal(exifReport.format, 'JPEG');
  assert.equal(exifReport.exifFound, true);
  assert.equal(exifReport.fields.cameraMake, 'Canon');
  assert.equal(exifReport.fields.orientation, '6 (rotated 90° clockwise)');
  const placeholderPath = await runNoFileToolPath('placeholder-image-generator', { width: '320', height: '180', format: 'png', background: '#ff0000', textColor: '#ffffff', label: 'Sample', fontSize: '24' }, '.png');
  fs.copyFileSync(placeholderPath, placeholderSecondPath);
  const placeholderPng = fs.readFileSync(placeholderPath);
  assert.equal(placeholderPng.toString('hex', 0, 8), '89504e470d0a1a0a');
  assert.equal(placeholderPng.readUInt32BE(16), 320);
  assert.equal(placeholderPng.readUInt32BE(20), 180);
  const fileInspectionPath = await runFileToolPath('file-inspector', pdfPath, '.json');
  const fileInspection = JSON.parse(fs.readFileSync(fileInspectionPath, 'utf8'));
  assert.equal(fileInspection.detectedSignature.format, 'PDF document');
  assert.equal(fileInspection.sampleBytesPerEnd, 32);
  assert.ok(fileInspection.headerPreview.ascii.startsWith('%PDF-'));
  assert.match(fileInspection.readNote, /first and last 32 bytes/);
  const histogramPath = await runFileToolPath('image-color-histogram', placeholderPath, '.json');
  const histogram = JSON.parse(fs.readFileSync(histogramPath, 'utf8'));
  assert.deepEqual([histogram.width, histogram.height], [320, 180]);
  assert.equal(histogram.totalPixels, 320 * 180);
  assert.equal(histogram.analyzedPixels + histogram.fullyTransparentPixels, histogram.totalPixels);
  assert.ok(histogram.bins.red[255] > 0, 'red placeholder should contain the expected red channel bin');
  assert.equal(histogram.stats.luminance.min, 54, 'red pixels should have Rec. 709 luminance near 54');
  const priorHistogramDownloads = new Set(fs.readdirSync(downloadDir));
  await evaluate("document.querySelectorAll('[role=status] ul button')[1].click()");
  const histogramCsvPath = await until(() => {
    const files = fs.readdirSync(downloadDir).filter((name) => !priorHistogramDownloads.has(name) && name.endsWith('.csv') && !name.endsWith('.crdownload'));
    return files.length ? path.join(downloadDir, files[files.length - 1]) : null;
  }, 'downloaded histogram CSV');
  const histogramCsv = fs.readFileSync(histogramCsvPath, 'utf8').trim().split('\n');
  assert.equal(histogramCsv.length, 257);
  assert.equal(histogramCsv[0], 'intensity,red,green,blue,luminance');
  assert.match(histogramCsv[1], /^0,\d+,\d+,\d+,\d+$/);

  const trimmedPngPath = await runFileToolPath('image-trim-transparent-borders', alphaPngPath, '.png', { alphaThreshold: '100' });
  const trimmedPng = fs.readFileSync(trimmedPngPath);
  assert.equal(trimmedPng.toString('hex', 0, 8), '89504e470d0a1a0a');
  assert.deepEqual([trimmedPng.readUInt32BE(16), trimmedPng.readUInt32BE(20)], [2, 1]);
  const alphaMaskPath = await runFileToolPath('image-alpha-mask', alphaPngPath, '.png');
  assert.deepEqual(await readPngPixel(alphaMaskPath, 0, 0), [0, 0, 0, 255]);
  assert.deepEqual(await readPngPixel(alphaMaskPath, 1, 1), [255, 255, 255, 255]);
  assert.deepEqual(await readPngPixel(alphaMaskPath, 2, 1), [128, 128, 128, 255]);
  const colorReplacedPath = await runFileToolPath('image-color-replace', alphaPngPath, '.png', { targetColor: '#ff0000', replacementColor: '#0000ff', tolerance: '0' });
  assert.deepEqual(await readPngPixel(colorReplacedPath, 1, 1), [0, 0, 255, 255]);
  assert.deepEqual(await readPngPixel(colorReplacedPath, 2, 1), [0, 0, 255, 128]);

  const freeRotatedPath = await runBatchImageTool('image-batch-rotate-angle', [alphaPngPath, batchSecondPngPath], { degrees: '90' });
  const freeRotatedPng = fs.readFileSync(freeRotatedPath);
  assert.deepEqual([freeRotatedPng.readUInt32BE(16), freeRotatedPng.readUInt32BE(20)], [3, 4]);
  assert.deepEqual(await readPngPixel(freeRotatedPath, 1, 1), [255, 0, 0, 255]);
  const freeRotateZipPath = await downloadBatchZip();
  const freeRotateZip = await JSZip.loadAsync(fs.readFileSync(freeRotateZipPath));
  assert.equal(Object.values(freeRotateZip.files).filter((entry) => !entry.dir).length, 2);

  const filteredBatchPath = await runBatchImageTool('image-batch-filter', [alphaPngPath, batchSecondPngPath], { filter: 'invert', amount: '100' });
  assert.deepEqual(await readPngPixel(filteredBatchPath, 1, 1), [0, 255, 255, 255]);
  const paddedBatchPath = await runBatchImageTool('image-batch-padding', [alphaPngPath, batchSecondPngPath], { padding: '1', color: '#ffffff' });
  const paddedBatchPng = fs.readFileSync(paddedBatchPath);
  assert.deepEqual([paddedBatchPng.readUInt32BE(16), paddedBatchPng.readUInt32BE(20)], [6, 5]);
  assert.deepEqual(await readPngPixel(paddedBatchPath, 0, 0), [255, 255, 255, 255]);
  assert.deepEqual(await readPngPixel(paddedBatchPath, 2, 2), [255, 0, 0, 255]);
  const roundedBatchPath = await runBatchImageTool('image-batch-rounded-corners', [placeholderPath, placeholderSecondPath], { radius: '32' });
  assert.deepEqual(await readPngPixel(roundedBatchPath, 0, 0), [0, 0, 0, 0]);
  const filledBatchPath = await runBatchImageTool('image-batch-fill-background', [alphaPngPath, batchSecondPngPath], { color: '#00ff00' });
  assert.deepEqual(await readPngPixel(filledBatchPath, 0, 0), [0, 255, 0, 255]);
  const brightnessBatchPath = await runBatchImageTool('image-batch-brightness', [alphaPngPath, batchSecondPngPath], { amount: '50' });
  assert.ok(Math.abs((await readPngPixel(brightnessBatchPath, 1, 1))[0] - 128) <= 1);
  const contrastBatchPath = await runBatchImageTool('image-batch-contrast', [tonePngPath, tonePngPath], { amount: '200' });
  assert.ok((await readPngPixel(contrastBatchPath, 1, 1))[0] <= 3);
  const saturationBatchPath = await runBatchImageTool('image-batch-saturation', [alphaPngPath, batchSecondPngPath], { amount: '0' });
  const desaturated = await readPngPixel(saturationBatchPath, 1, 1);
  assert.ok(Math.abs(desaturated[0] - desaturated[1]) <= 1 && Math.abs(desaturated[1] - desaturated[2]) <= 1);
  assert.ok(Math.abs(desaturated[0] - 54) <= 2);
  const hueBatchPath = await runBatchImageTool('image-batch-hue', [alphaPngPath, batchSecondPngPath], { degrees: '120' });
  const hueShifted = await readPngPixel(hueBatchPath, 1, 1);
  assert.ok(hueShifted[1] > hueShifted[0] && hueShifted[1] > hueShifted[2] && hueShifted[1] > 100);
  const blurredBatchPath = await runBatchImageTool('image-batch-blur', [alphaPngPath, batchSecondPngPath], { radius: '1' });
  assert.ok((await readPngPixel(blurredBatchPath, 0, 1))[3] > 0);
  const pixelatedBatchPath = await runBatchImageTool('image-batch-pixelate', [alphaPngPath, batchSecondPngPath], { block: '2' });
  const pixelatedPng = fs.readFileSync(pixelatedBatchPath);
  assert.deepEqual([pixelatedPng.readUInt32BE(16), pixelatedPng.readUInt32BE(20)], [4, 3]);
  assert.notDeepEqual(await readPngPixel(pixelatedBatchPath, 1, 1), [255, 0, 0, 255]);
  const trimmedBatchPath = await runBatchImageTool('image-batch-trim-transparent', [alphaPngPath, batchSecondPngPath], { alphaThreshold: '100' });
  const trimmedBatchPng = fs.readFileSync(trimmedBatchPath);
  assert.deepEqual([trimmedBatchPng.readUInt32BE(16), trimmedBatchPng.readUInt32BE(20)], [2, 1]);
  assert.deepEqual(await readPngPixel(trimmedBatchPath, 0, 0), [255, 0, 0, 255]);
  const metadataRemovedBatchPath = await runBatchImageTool('image-batch-remove-metadata', [metadataPngPath, batchSecondPngPath]);
  assert.ok(!fs.readFileSync(metadataRemovedBatchPath).includes(Buffer.from('private-test-marker')));
  const alphaMaskBatchPath = await runBatchImageTool('image-batch-alpha-mask', [batchSecondPngPath, alphaPngPath]);
  assert.deepEqual(await readPngPixel(alphaMaskBatchPath, 0, 0), [0, 0, 0, 255]);
  assert.deepEqual(await readPngPixel(alphaMaskBatchPath, 1, 1), [255, 255, 255, 255]);
  assert.deepEqual(await readPngPixel(alphaMaskBatchPath, 2, 1), [128, 128, 128, 255]);
  const replacedBatchPath = await runBatchImageTool('image-batch-color-replace', [batchColorPngPath, batchColorSecondPngPath], { targetColor: '#ff0000', replacementColor: '#0000ff', tolerance: '0' });
  assert.deepEqual(await readPngPixel(replacedBatchPath, 1, 1), [0, 0, 255, 255]);
  assert.deepEqual(await readPngPixel(replacedBatchPath, 2, 1), [0, 0, 255, 128], 'batch color replacement retains partial alpha');
  const chromaBatchPath = await runBatchImageTool('image-batch-chroma-key', [alphaPngPath, batchSecondPngPath], { color: '#ff0000', tolerance: '0' });
  assert.deepEqual(await readPngPixel(chromaBatchPath, 1, 1), [0, 0, 0, 0]);
  assert.deepEqual(await readPngPixel(chromaBatchPath, 2, 1), [0, 0, 0, 0]);
  const sharpenBatchPath = await runBatchImageTool('image-batch-sharpen', [sharpenPngPath, sharpenSecondPngPath]);
  assert.deepEqual(await readPngPixel(sharpenBatchPath, 1, 1), [200, 200, 200, 255], 'sharpen kernel strengthens the center detail');
  const thresholdBatchPath = await runBatchImageTool('image-batch-threshold', [tonePngPath, tonePngPath], { threshold: '128' });
  assert.deepEqual(await readPngPixel(thresholdBatchPath, 1, 1), [0, 0, 0, 255]);
  assert.deepEqual(await readPngPixel(thresholdBatchPath, 2, 1), [255, 255, 255, 255]);
  const duotoneBatchPath = await runBatchImageTool('image-batch-duotone', [alphaPngPath, batchSecondPngPath], { shadow: '#0000ff', highlight: '#ffffff' });
  assert.deepEqual(await readPngPixel(duotoneBatchPath, 1, 1), [54, 54, 255, 255]);
  assert.equal((await readPngPixel(duotoneBatchPath, 2, 1))[3], 128, 'duotone retains partial alpha');
  const posterizeBatchPath = await runBatchImageTool('image-batch-posterize', [tonePngPath, tonePngPath], { levels: '2' });
  assert.deepEqual(await readPngPixel(posterizeBatchPath, 1, 1), [0, 0, 0, 255]);
  assert.deepEqual(await readPngPixel(posterizeBatchPath, 2, 1), [255, 255, 255, 255]);
  const gammaBatchPath = await runBatchImageTool('image-batch-gamma', [tonePngPath, tonePngPath], { gamma: '2' });
  assert.equal((await readPngPixel(gammaBatchPath, 1, 1))[0], 128);
  assert.ok((await readPngPixel(gammaBatchPath, 2, 1))[0] > 128, 'gamma adjustment brightens midtones');
  const solarizeBatchPath = await runBatchImageTool('image-batch-solarize', [tonePngPath, tonePngPath], { threshold: '128' });
  assert.deepEqual(await readPngPixel(solarizeBatchPath, 1, 1), [64, 64, 64, 255]);
  assert.deepEqual(await readPngPixel(solarizeBatchPath, 2, 1), [127, 127, 127, 255]);
  const embossBatchPath = await runBatchImageTool('image-batch-emboss', [tonePngPath, tonePngPath]);
  assert.deepEqual(await readPngPixel(embossBatchPath, 1, 1), [255, 255, 255, 255]);
  const edgeBatchPath = await runBatchImageTool('image-batch-edge-detection', [tonePngPath, tonePngPath], { threshold: '32' });
  assert.deepEqual(await readPngPixel(edgeBatchPath, 1, 1), [64, 64, 64, 255]);
  const grainBatchPath = await runBatchImageTool('image-batch-film-grain', [tonePngPath, tonePngPath], { strength: '35' });
  const grainedPixel = await readPngPixel(grainBatchPath, 1, 1);
  assert.notDeepEqual(grainedPixel, [64, 64, 64, 255]);
  assert.equal(grainedPixel[3], 255, 'film grain retains alpha');
  const photoFilterBatchPath = await runBatchImageTool('image-batch-photo-filters', [alphaPngPath, batchSecondPngPath], { filter: 'warm' });
  assert.deepEqual(await readPngPixel(photoFilterBatchPath, 1, 1), [255, 6, 0, 255]);
  const sketchBatchPath = await runBatchImageTool('image-batch-pencil-sketch', [tonePngPath, tonePngPath], { threshold: '28' });
  assert.deepEqual(await readPngPixel(sketchBatchPath, 1, 1), [191, 191, 191, 255]);
  const vignetteBatchPath = await runBatchImageTool('image-batch-vignette', [tonePngPath, tonePngPath], { strength: '55' });
  assert.ok((await readPngPixel(vignetteBatchPath, 3, 0))[0] < (await readPngPixel(tonePngPath, 3, 0))[0]);
  assert.deepEqual(await readPngPixel(vignetteBatchPath, 1, 1), [64, 64, 64, 255], 'vignette leaves the center unchanged');

  const extractedHtmlText = await runFileTool('html-to-text', htmlPath, '.txt');
  assert.match(extractedHtmlText, /Heading/);
  assert.match(extractedHtmlText, /A & B/);
  assert.doesNotMatch(extractedHtmlText, /script-leak|hidden title/);
  const convertedMarkdown = await runFileTool('html-to-markdown', htmlPath, '.md');
  assert.match(convertedMarkdown, /# Heading/);
  assert.match(convertedMarkdown, /A & B/);
  assert.doesNotMatch(convertedMarkdown, /script-leak|hidden title/);
  const convertedTextHtml = await runFileTool('txt-to-html', plainTextPath, '.html');
  assert.match(convertedTextHtml, /<p>One &amp; &lt;two&gt;<\/p>/);
  assert.match(convertedTextHtml, /<p>Second line<\/p>/);
  const convertedRtfHtml = await runFileTool('rtf-to-html', rtfPath, '.html');
  assert.match(convertedRtfHtml, /<p>Plain &amp; text<\/p>/);
  assert.match(convertedRtfHtml, /<p>second line<\/p>/);
  assert.match(convertedRtfHtml, /<p>Unicode: ا<\/p>/);
  const convertedMarkdownHtml = await runFileTool('markdown-to-html', markdownPath, '.html');
  assert.match(convertedMarkdownHtml, /<h1>Converted heading<\/h1>/);
  assert.match(convertedMarkdownHtml, /<strong>bold<\/strong>/);
  assert.match(convertedMarkdownHtml, /&lt;script&gt;not-active&lt;\/script&gt;/);
  assert.doesNotMatch(convertedMarkdownHtml, /<script>/);
  const extractedRtfText = await runFileTool('rtf-to-text', rtfPath, '.txt');
  assert.match(extractedRtfText, /Plain & text\nsecond line\nUnicode: ا/);
  assert.doesNotMatch(extractedRtfText, /\\rtf1|\\u1575/);
  const rtfDocxPath = await runFileToolPath('rtf-to-docx', rtfPath, '.docx');
  const rtfDocx = await JSZip.loadAsync(fs.readFileSync(rtfDocxPath));
  const rtfDocxXml = await rtfDocx.file('word/document.xml').async('string');
  assert.match(rtfDocxXml, /Plain &amp; text/);
  assert.match(rtfDocxXml, /second line/);
  assert.match(rtfDocxXml, /Unicode: ا/);
  const csvMarkdown = await runFileTool('csv-to-markdown-table', csvPath, '.md');
  assert.match(csvMarkdown, /\| Name \| Notes \|/);
  assert.match(csvMarkdown, /Design \\\| docs/);
  assert.match(csvMarkdown, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(csvMarkdown, /<script>/);
  const tsvMarkdown = await runFileTool('tsv-to-markdown-table', tsvPath, '.md');
  assert.match(tsvMarkdown, /\| File \| Uses tabs \|/);
  const reverseCsv = await runFileTool('markdown-table-to-csv', markdownTablePath, '.csv');
  assert.match(reverseCsv, /Name,Note,Formula/);
  assert.match(reverseCsv, /Ada,Design \| docs,'=2\+2/);
  assert.match(reverseCsv, /Eve,<script>,'\+cmd/);
  const reverseTsv = await runFileTool('markdown-table-to-tsv', markdownTablePath, '.tsv');
  assert.match(reverseTsv, /Name\tNote\tFormula/);
  assert.match(reverseTsv, /Ada\tDesign \| docs\t'=2\+2/);
  assert.match(reverseTsv, /Eve\t<script>\t'\+cmd/);
  fs.writeFileSync(jsonArrayPath, '[{"name":"Ada","formula":"=2+2"},{"name":"Eve","active":true}]');
  fs.writeFileSync(transposePath, 'a,b\n=1,2\nx,y\n');
  const csvJsonl = await runFileTool('csv-to-jsonl', csvPath, '.jsonl');
  assert.deepEqual(csvJsonl.trim().split('\n').map((line) => JSON.parse(line)), [
    { Name: 'Ada', Notes: 'Design | docs' }, { Name: 'Eve', Notes: '<script>alert(1)</script>' },
  ]);
  const jsonlCsv = await runFileTool('jsonl-to-csv', jsonlPath, '.csv');
  assert.match(jsonlCsv, /name,score,formula,active/);
  assert.match(jsonlCsv, /Ada,10,'=2\+2,/);
  assert.match(jsonlCsv, /Eve,,,true/);
  const jsonArrayCsv = await runFileTool('json-to-csv', jsonArrayPath, '.csv');
  assert.match(jsonArrayCsv, /name,formula,active/);
  assert.match(jsonArrayCsv, /Ada,'=2\+2,/);
  const csvSql = await runFileTool('csv-to-sql', csvPath, '.sql', { tableName: 'people' });
  assert.match(csvSql, /CREATE TABLE "people"/);
  assert.match(csvSql, /'Design \| docs'/);
  const transposedCsv = await runFileTool('csv-transpose', transposePath, '.csv');
  assert.equal(transposedCsv, "a,'=1,x\r\nb,2,y");
  fs.writeFileSync(csvBeforePath, 'id,value\n1,old\n2,keep\n3,gone\n');
  fs.writeFileSync(csvAfterPath, 'id,value\n1,new\n2,keep\n4,added\n');
  const diffCsv = await runMultiFileTool('csv-diff-by-key', [csvBeforePath, csvAfterPath], '.csv', { keyColumn: 'id' });
  const diffRows = XLSX.utils.sheet_to_json(XLSX.read(diffCsv, { type: 'string' }).Sheets.Sheet1, { header: 1, raw: true, defval: '' });
  assert.deepEqual(diffRows.slice(1).map((row) => row.slice(0, 2).map(String)), [['changed', '1'], ['removed', '3'], ['added', '4']]);
  const joinCsv = await runMultiFileTool('csv-join-by-key', [csvBeforePath, csvAfterPath], '.csv', { leftKey: 'id', rightKey: 'id', joinType: 'full' });
  const joinRows = XLSX.utils.sheet_to_json(XLSX.read(joinCsv, { type: 'string' }).Sheets.Sheet1, { header: 1, raw: true, defval: '' });
  assert.deepEqual(joinRows[0], ['key', 'left_value', 'right_value']);
  assert.equal(joinRows.length, 5);

  const selectedCsv = await runFormTool('csv-select-columns', { text: 'name,formula\nAda,=2+2', columns: '2,1', mode: 'keep' });
  assert.equal(selectedCsv, "formula,name\r\n'=2+2,Ada");
  const pivotCsv = await runFormTool('csv-pivot-table', { text: 'team,month,sales\nA,Jan,2\nA,Feb,4\nB,Jan,3\nA,Jan,1', rowColumn: 'team', columnColumn: 'month', valueColumn: 'sales' });
  assert.equal(pivotCsv, 'team,Jan,Feb\r\nA,3,4\r\nB,3,0');
  const webvtt = await runTextareaTool('srt-to-vtt', '1\n00:00:01,000 --> 00:00:02,000\nHello');
  assert.equal(webvtt, 'WEBVTT\n\n00:00:01.000 --> 00:00:02.000\nHello\n');
  const srt = await runTextareaTool('vtt-to-srt', 'WEBVTT\n\n00:00:01.000 --> 00:00:02.000\nHello');
  assert.equal(srt, '1\n00:00:01,000 --> 00:00:02,000\nHello\n');
  const workbookJsonl = await runFileTool('xlsx-to-jsonl', xlsxPath, '.jsonl');
  assert.deepEqual(workbookJsonl.trim().split('\n').map((line) => JSON.parse(line)), [
    { Name: 'Ada', Score: '10' }, { Name: 'Eve', Score: '7' },
  ]);
  const roundTripWorkbookPath = await runFileToolPath('jsonl-to-xlsx', jsonlPath, '.xlsx');
  const roundTripWorkbook = XLSX.read(fs.readFileSync(roundTripWorkbookPath), { type: 'buffer' });
  const roundTripRows = XLSX.utils.sheet_to_json(roundTripWorkbook.Sheets[roundTripWorkbook.SheetNames[0]], { header: 1, raw: true, defval: '' });
  assert.deepEqual(roundTripRows, [['name', 'score', 'formula', 'active'], ['Ada', 10, "'=2+2", ''], ['Eve', '', '', true]]);
  const inventoryCsv = await runFileTool('xlsx-sheet-inventory', auditXlsxPath, '.csv');
  assert.match(inventoryCsv, /Audit,visible,A1:C2,2,3,6,1,0/);
  const formulaAuditCsv = await runFileTool('xlsx-formula-audit', auditXlsxPath, '.csv');
  assert.match(formulaAuditCsv, /Audit,B2,'=1\+1,2/);
  const hyperlinkAuditCsv = await runFileTool('xlsx-hyperlink-audit', auditXlsxPath, '.csv');
  assert.match(hyperlinkAuditCsv, /Audit,C2,Example,https:\/\/example\.test,Example site/);

  await navigate('text-to-epub', false);
  await evaluate("(() => { const set=(selector,value)=>{const e=document.querySelector(selector); const p=e instanceof HTMLSelectElement?HTMLSelectElement.prototype:e instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p,'value').set.call(e,value); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true}));}; set('#text-to-epub-title','Browser EPUB'); set('#text-to-epub-language','en'); set('#text-to-epub-format','markdown'); set('#text-to-epub-source','## Welcome\\n\\n- First\\n- Second\\n\\n<script>alert(1)</script>'); })()");
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await waitForResult('text-to-EPUB');
  const createdEpubPath = await downloadFirst('.epub');
  const createdEpub = await JSZip.loadAsync(fs.readFileSync(createdEpubPath));
  const createdChapter = await createdEpub.file('OEBPS/chapter.xhtml').async('string');
  assert.match(createdChapter, /<h2>Welcome<\/h2>/);
  assert.match(createdChapter, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(createdChapter, /<script>/);

  const byteSize = JSON.parse((await runDownloadedFormTool('byte-size-converter', { value: '1', unit: 'GB' }, '.json')).text);
  assert.equal(byteSize.bytes, 1_000_000_000);
  const textDiff = await runDownloadedFormTool('text-diff', { leftText: 'alpha\nbeta', rightText: 'alpha\ngamma' }, '.txt');
  assert.match(textDiff.text, /- beta/); assert.match(textDiff.text, /\+ gamma/);
  const subnet = JSON.parse((await runDownloadedFormTool('ipv4-subnet-calculator', { cidr: '192.168.10.15/24' }, '.json')).text);
  assert.equal(subnet.networkAddress, '192.168.10.0');
  const cssClamp = await runDownloadedFormTool('css-clamp-generator', { property: 'font-size', minRem: '1', maxRem: '2', minViewportPx: '320', maxViewportPx: '1440' }, '.css');
  assert.match(cssClamp.text, /font-size: clamp\(/);
  const parsedUrl = JSON.parse((await runDownloadedFormTool('url-parser', { url: 'https://example.com/path?source=demo#section' }, '.json')).text);
  assert.equal(parsedUrl.hostname, 'example.com'); assert.equal(parsedUrl.query[0].name, 'source');
  const utmLink = await runDownloadedFormTool('utm-builder', { url: 'https://example.com/?keep=1', source: 'newsletter', medium: 'email', campaign: 'winter' }, '.txt');
  assert.match(utmLink.text, /utm_campaign=winter/); assert.match(utmLink.text, /keep=1/);
  const contrast = JSON.parse((await runDownloadedFormTool('color-contrast-checker', { textColor: '#000000', backgroundColor: '#ffffff' }, '.json')).text);
  assert.equal(contrast.ratio, 21); assert.equal(contrast.normalTextAAA, true);
  const browserInfo = JSON.parse((await runDownloadedFormTool('browser-info', {}, '.json')).text);
  assert.ok(browserInfo.userAgent.includes('Chrome'));
  const breakEven = JSON.parse((await runDownloadedFormTool('break-even-calculator', { fixedCosts: '10000', pricePerUnit: '100', variableCostPerUnit: '60', targetUnits: '250' }, '.json')).text);
  assert.equal(breakEven.breakEvenUnits, 250);
  const cagr = JSON.parse((await runDownloadedFormTool('cagr-calculator', { beginningValue: '10000', endingValue: '18000', years: '5' }, '.json')).text);
  assert.ok(cagr.annualGrowthPercent > 12 && cagr.annualGrowthPercent < 13);
  const electricity = JSON.parse((await runDownloadedFormTool('electricity-cost-calculator', { watts: '1500', hoursPerDay: '4', days: '30', ratePerKwh: '0.5', quantity: '1' }, '.json')).text);
  assert.equal(electricity.energyKwh, 180); assert.equal(electricity.estimatedCost, 90);
  const freelance = JSON.parse((await runDownloadedFormTool('freelance-rate-calculator', { annualIncome: '60000', annualExpenses: '12000', taxReservePercent: '20', billableHoursPerWeek: '20', workWeeks: '48' }, '.json')).text);
  assert.equal(freelance.annualBillableHours, 960);
  const isoWeek = JSON.parse((await runDownloadedFormTool('iso-week-number', { date: '2024-12-30' }, '.json')).text);
  assert.equal(isoWeek.isoYear, 2025); assert.equal(isoWeek.week, 1);
  const weightedAverage = JSON.parse((await runDownloadedFormTool('weighted-average-calculator', { items: '10,1\n20,3' }, '.json')).text);
  assert.equal(weightedAverage.weightedAverage, 17.5);

  await navigate('audio-peak-normalizer');
  root = await cdp('DOM.getDocument', { depth: 1 });
  input = await cdp('DOM.querySelector', { nodeId: root.root.nodeId, selector: '#file-audio-peak-normalizer' });
  await cdp('DOM.setFileInputFiles', { nodeId: input.nodeId, files: [audioPath] });
  await evaluate("(() => { const e=document.querySelector('#audio-peak-normalizer-targetDbFs'); const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; s.call(e,'-6'); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); })()");
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await waitForResult('audio peak normalization');
  const normalizedPath = await downloadFirst('-peak-normalized.wav');
  const normalizedWav = fs.readFileSync(normalizedPath);
  assert.equal(normalizedWav.toString('ascii', 0, 4), 'RIFF');
  assert.equal(normalizedWav.toString('ascii', 8, 12), 'WAVE');
  const channels = normalizedWav.readUInt16LE(22);
  const outputRate = normalizedWav.readUInt32LE(24);
  const outputFrames = (normalizedWav.length - 44) / (channels * 2);
  let maxSample = 0;
  for (let offset = 44; offset < normalizedWav.length; offset += 2) maxSample = Math.max(maxSample, Math.abs(normalizedWav.readInt16LE(offset)) / 32768);
  assert.equal(channels, 1);
  assert.ok(Math.abs(outputFrames / outputRate - 1) < 0.02, 'normalizer should preserve approximately one second of audio');
  assert.ok(maxSample > 0.49 && maxSample < 0.52, `expected a -6 dBFS peak, got ${maxSample}`);
  const fadedPath = await runFileToolPath('audio-fade', audioPath, '.wav', { fadeIn: '0.2', fadeOut: '0.2' });
  const fadedWav = fs.readFileSync(fadedPath);
  assert.equal(fadedWav.toString('ascii', 0, 4), 'RIFF');
  const fadedChannels = fadedWav.readUInt16LE(22);
  const fadedRate = fadedWav.readUInt32LE(24);
  const fadedFrames = Math.floor((fadedWav.length - 44) / (fadedChannels * 2));
  const sampleAt = (frame) => Math.abs(fadedWav.readInt16LE(44 + frame * fadedChannels * 2)) / 32768;
  const rangePeak = (fromSeconds, toSeconds) => {
    let peak = 0;
    for (let frame = Math.floor(fromSeconds * fadedRate); frame < Math.min(Math.floor(toSeconds * fadedRate), fadedFrames); frame += 1) peak = Math.max(peak, sampleAt(frame));
    return peak;
  };
  assert.equal(fadedChannels, 1);
  assert.ok(Math.abs(fadedFrames / fadedRate - 1) < 0.02, 'fade should preserve approximately one second of audio');
  assert.ok(rangePeak(0, 0.1) < rangePeak(0.4, 0.6) * 0.6, 'fade-in should reduce the initial peak');
  assert.ok(rangePeak(0.9, 1) < rangePeak(0.4, 0.6) * 0.6, 'fade-out should reduce the final peak');
  const monoPath = await runFileToolPath('audio-to-mono', stereoAudioPath, '.wav');
  const monoWav = fs.readFileSync(monoPath);
  assert.equal(monoWav.readUInt16LE(22), 1, 'stereo-to-mono export should have one channel');
  const monoRate = monoWav.readUInt32LE(24);
  const monoFrames = (monoWav.length - 44) / 2;
  assert.ok(monoRate >= 8_000, 'mono export should use a supported audio sample rate');
  assert.ok(Math.abs(monoFrames / monoRate - 1) < 0.02, 'mono export should preserve approximately one second of audio');
  const splitToolId = 'audio-split-stereo';
  await navigate(splitToolId);
  root = await cdp('DOM.getDocument', { depth: 1 });
  input = await cdp('DOM.querySelector', { nodeId: root.root.nodeId, selector: `#file-${splitToolId}` });
  await cdp('DOM.setFileInputFiles', { nodeId: input.nodeId, files: [stereoAudioPath] });
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await waitForResult('stereo channel split');
  const leftWav = fs.readFileSync(await downloadAt(0, '.wav'));
  const rightWav = fs.readFileSync(await downloadAt(1, '.wav'));
  assert.equal(leftWav.readUInt16LE(22), 1);
  assert.equal(rightWav.readUInt16LE(22), 1);
  const splitRate = leftWav.readUInt32LE(24);
  assert.equal(rightWav.readUInt32LE(24), splitRate);
  const wavRms = (wav) => {
    const frames = (wav.length - 44) / 2;
    let sumSquares = 0;
    for (let frame = 0; frame < frames; frame += 1) {
      const sample = wav.readInt16LE(44 + frame * 2) / 32768;
      sumSquares += sample * sample;
    }
    return Math.sqrt(sumSquares / frames);
  };
  const leftRms = wavRms(leftWav);
  const rightRms = wavRms(rightWav);
  const channelRmsRatio = leftRms / rightRms;
  assert.ok(channelRmsRatio > 1.8 && channelRmsRatio < 2.2, `split output should preserve the channels' 2:1 RMS ratio; got ${channelRmsRatio}`);
  assert.notDeepEqual(leftWav.subarray(44), rightWav.subarray(44), 'split output should contain distinct channel samples');
  const silencePath = await runFileToolPath('audio-silence-finder', stereoAudioPath, '.json', { thresholdDbFs: '-40', minimumDurationSeconds: '0.2' });
  const silenceReport = JSON.parse(fs.readFileSync(silencePath, 'utf8'));
  assert.equal(silenceReport.channels, 2);
  assert.equal(silenceReport.regions.length, 1);
  assert.ok(Math.abs(silenceReport.regions[0].startSeconds - 0.2) < 0.001);
  assert.ok(Math.abs(silenceReport.regions[0].endSeconds - 0.6) < 0.001);
  const audioInfo = JSON.parse(await runFileTool('audio-info-statistics', stereoAudioPath, '.json'));
  const decodedRate = audioInfo.decodedMetadata.sampleRateHz;
  assert.equal(audioInfo.decodedMetadata.channelCount, 2); assert.ok(decodedRate >= 8_000 && decodedRate <= 192_000);
  const waveform = await runFileTool('audio-waveform-viewer', stereoAudioPath, '.svg');
  assert.match(waveform, /<svg[^>]+viewBox="0 0 1600 480"/);
  const volumeAdjusted = fs.readFileSync(await runFileToolPath('audio-volume-adjuster', audioPath, '.wav', { gainDb: '6' }));
  assert.equal(volumeAdjusted.toString('ascii', 0, 4), 'RIFF');
  assert.equal(volumeAdjusted.readUInt16LE(22), 1);
  assert.equal(volumeAdjusted.readUInt32LE(24), decodedRate);
  const mergedAudio = fs.readFileSync(await runFileToolPath('audio-merger', [audioPath, audioPath], '.wav'));
  assert.equal(mergedAudio.readUInt32LE(24), decodedRate);
  assert.ok(Math.abs((mergedAudio.length - 44) / 2 / mergedAudio.readUInt32LE(24) - 2) < 0.02);
  const reversedAudio = fs.readFileSync(await runFileToolPath('audio-reverser', audioPath, '.wav'));
  assert.equal(reversedAudio.readUInt32LE(24), decodedRate);
  assert.ok(Math.abs((reversedAudio.length - 44) / 2 / decodedRate - 1) < 0.02);
  const spedAudio = fs.readFileSync(await runFileToolPath('audio-speed-changer', audioPath, '.wav', { speed: '1.5' }));
  assert.equal(spedAudio.readUInt32LE(24), Math.round(decodedRate * 1.5));
  assert.ok(Math.abs((spedAudio.length - 44) / 2 / spedAudio.readUInt32LE(24) - 2 / 3) < 0.02);
  const removedSilenceAudio = fs.readFileSync(await runFileToolPath('audio-silence-remover', stereoAudioPath, '.wav', { thresholdDbFs: '-40', minimumDurationSeconds: '0.2' }));
  assert.ok(removedSilenceAudio.length < fs.statSync(stereoAudioPath).size * 0.9, 'silence removal should shorten the stereo fixture');

  const watermarkedVideoPath = await runFileToolPath('video-logo-watermark', [videoPath, alphaPngPath], '.webm', { position: 'bottom-right', widthPct: '20', opacity: '70' });
  const watermarkedVideo = fs.readFileSync(watermarkedVideoPath);
  assert.equal(watermarkedVideo.toString('hex', 0, 4), '1a45dfa3', 'logo watermark should export a WebM video');
  const encodedVideo = watermarkedVideo.toString('base64');
  const overlayCheck = JSON.parse(await evaluate(`(async()=>{const video=document.createElement('video');video.muted=true;video.src=URL.createObjectURL(new Blob([Uint8Array.from(atob('${encodedVideo}'),(character)=>character.charCodeAt(0))],{type:'video/webm'}));await new Promise((resolve,reject)=>{video.addEventListener('loadeddata',resolve,{once:true});video.addEventListener('error',()=>reject(new Error('The exported logo-watermarked WebM could not be decoded.')),{once:true})});if(video.duration>0.3){video.currentTime=Math.min(0.25,video.duration/2);await new Promise((resolve)=>video.addEventListener('seeked',resolve,{once:true}))}const canvas=document.createElement('canvas');canvas.width=video.videoWidth;canvas.height=video.videoHeight;const context=canvas.getContext('2d');context.drawImage(video,0,0);const pixels=context.getImageData(104,72,32,24).data;let redLogoPixels=0;for(let i=0;i<pixels.length;i+=4)if(pixels[i]>pixels[i+2]+35)redLogoPixels++;URL.revokeObjectURL(video.src);return JSON.stringify({width:video.videoWidth,height:video.videoHeight,redLogoPixels})})()`));
  assert.ok(overlayCheck.width >= 160 && overlayCheck.height >= 120);
  assert.ok(overlayCheck.redLogoPixels > 5, `logo should be visible in exported video frames, found ${overlayCheck.redLogoPixels} red-dominant pixels`);
  console.log('Browser regressions passed: previous PDF/EPUB/DOCX/PPTX, image, document, spreadsheet, subtitle and audio suites; all 14 new useful-tool pages; all 7 new audio pages; and logo overlay video export with decoded-frame verification.');
} finally {
  socket?.close();
  if (browser && browser.exitCode === null) {
    browser.kill('SIGTERM');
    await Promise.race([once(browser, 'exit').catch(() => undefined), delay(3000)]);
    if (browser.exitCode === null) browser.kill('SIGKILL');
  }
  fs.rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
