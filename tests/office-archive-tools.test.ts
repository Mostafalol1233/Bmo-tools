import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { secondToolById } from '../client/src/lib/second-tool-catalog';
import { runOfficeTool } from '../client/src/lib/second-tools/office';

function namedBlob(data: BlobPart, name: string, type = 'application/zip'): File {
  const blob = new Blob([data], { type });
  Object.defineProperty(blob, 'name', { value: name });
  return blob as File;
}

async function archiveFile(name: string, archive: JSZip): Promise<File> {
  return namedBlob(await archive.generateAsync({ type: 'uint8array', compression: 'DEFLATE' }), name);
}

async function run(id: string, file: File) {
  const tool = secondToolById[id];
  assert.ok(tool, `Missing tool registration for ${id}`);
  assert.ok(tool.title.en && tool.title.ar && tool.description.en && tool.description.ar, `Incomplete bilingual metadata for ${id}`);
  const result = await runOfficeTool(tool, [file], {});
  assert.ok(result?.files.length, `No output was produced by ${id}`);
  return result;
}

const docx = new JSZip();
docx.file('word/document.xml', '<?xml version="1.0"?><w:document xmlns:w="urn:word" xmlns:r="urn:rel"><w:body><w:p><w:r><w:t>Review this paragraph.</w:t></w:r><w:commentRangeStart w:id="4"/><w:commentRangeEnd w:id="4"/></w:p><w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Project outline</w:t></w:r></w:p><w:p><w:pPr><w:outlineLvl w:val="1"/></w:pPr><w:r><w:t>Second level</w:t></w:r></w:p><w:p><w:hyperlink r:id="rIdLink"><w:r><w:t>Reference &amp; guide</w:t></w:r></w:hyperlink></w:p></w:body></w:document>');
docx.file('word/comments.xml', '<?xml version="1.0"?><w:comments xmlns:w="urn:word"><w:comment w:id="4" w:author="Editor &amp; Co" w:date="2026-12-01T10:00:00Z"><w:p><w:r><w:t>Please review &amp; revise.</w:t></w:r></w:p></w:comment></w:comments>');
docx.file('word/_rels/document.xml.rels', '<Relationships><Relationship Id="rIdLink" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="https://example.test/guide?a=1&amp;b=2" TargetMode="External"/></Relationships>');
docx.file('word/footnotes.xml', '<w:footnotes xmlns:w="urn:word"><w:footnote w:id="-1" w:type="separator"><w:p><w:r><w:t>Separator</w:t></w:r></w:p></w:footnote><w:footnote w:id="2"><w:p><w:r><w:t>Footnote text.</w:t></w:r></w:p></w:footnote></w:footnotes>');
docx.file('word/endnotes.xml', '<w:endnotes xmlns:w="urn:word"><w:endnote w:id="3"><w:p><w:r><w:t>Endnote text.</w:t></w:r></w:p></w:endnote></w:endnotes>');
docx.file('word/media/image1.png', new Uint8Array([137, 80, 78, 71, 1, 2, 3]));
const docxFile = await archiveFile('draft.docx', docx);

const pptx = new JSZip();
pptx.file('ppt/presentation.xml', '<?xml version="1.0"?><p:presentation xmlns:p="urn:p"/>');
pptx.file('ppt/slides/slide1.xml', '<p:sld xmlns:p="urn:p" xmlns:a="urn:a" xmlns:r="urn:rel"><p:sp><a:p><a:r><a:rPr><a:hlinkClick r:id="rIdLink" tooltip="Open reference"/></a:rPr><a:t>First &amp; foremost</a:t></a:r></a:p><a:p><a:r><a:t>Opening slide</a:t></a:r></a:p></p:sp></p:sld>');
pptx.file('ppt/slides/_rels/slide1.xml.rels', '<Relationships><Relationship Id="rIdLink" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="https://slides.example.test/deck" TargetMode="External"/></Relationships>');
pptx.file('ppt/slides/slide2.xml', '<p:sld xmlns:p="urn:p" xmlns:a="urn:a"><p:sp><a:p><a:r><a:t>Second slide</a:t></a:r></a:p></p:sp><p:pic><p:nvPicPr/></p:pic><p:graphicFrame><a:graphic><a:graphicData><a:tbl><a:tr/></a:tbl></a:graphicData></a:graphic></p:graphicFrame></p:sld>');
pptx.file('ppt/notesSlides/notesSlide1.xml', '<p:notes xmlns:p="urn:p" xmlns:a="urn:a"><p:sp><p:ph type="sldNum"/><a:p><a:r><a:t>999</a:t></a:r></a:p></p:sp><p:sp><p:ph type="body" idx="1"/><a:p><a:r><a:t>Explain &amp; discuss</a:t></a:r></a:p></p:sp></p:notes>');
pptx.file('ppt/notesSlides/_rels/notesSlide1.xml.rels', '<Relationships><Relationship Type="slide" Target="../slides/slide1.xml"/></Relationships>');
pptx.file('ppt/media/image1.png', new Uint8Array([137, 80, 78, 71, 8, 9, 10]));
const pptxFile = await archiveFile('deck.pptx', pptx);

const registered = ['docx-extract-images', 'docx-comments-report', 'pptx-to-text', 'pptx-speaker-notes', 'pptx-extract-images', 'docx-heading-outline', 'docx-hyperlink-report', 'docx-notes-to-json', 'pptx-to-json', 'pptx-slide-inventory', 'pptx-hyperlink-report'];
for (const id of registered) {
  assert.equal(secondToolById[id]?.group, 'documents', `${id} should be in the document tools group`);
}

const commentsResult = await run('docx-comments-report', docxFile);
const comments = JSON.parse(await commentsResult.files[0].blob.text());
assert.equal(comments.commentsFound, 1);
assert.deepEqual(comments.comments[0], {
  id: '4',
  author: 'Editor & Co',
  date: '2026-12-01T10:00:00Z',
  text: 'Please review & revise.',
  anchorParagraph: 'Review this paragraph.',
});

const headingResult = await run('docx-heading-outline', docxFile);
const outline = JSON.parse(await headingResult.files[0].blob.text());
assert.deepEqual(outline.headings.map(({ level, text }) => ({ level, text })), [
  { level: 1, text: 'Project outline' },
  { level: 2, text: 'Second level' },
]);

const docxLinkResult = await run('docx-hyperlink-report', docxFile);
const docxLinks = JSON.parse(await docxLinkResult.files[0].blob.text());
assert.deepEqual(docxLinks.hyperlinks, [{ paragraph: 4, text: 'Reference & guide', target: 'https://example.test/guide?a=1&b=2', anchor: '', mode: 'External' }]);

const docxNotesResult = await run('docx-notes-to-json', docxFile);
const docxNotes = JSON.parse(await docxNotesResult.files[0].blob.text());
assert.equal(docxNotes.footnoteCount, 1);
assert.equal(docxNotes.endnoteCount, 1);
assert.equal(docxNotes.footnotes[0].text, 'Footnote text.');
assert.equal(docxNotes.endnotes[0].text, 'Endnote text.');

const docxImagesResult = await run('docx-extract-images', docxFile);
const docxMedia = await JSZip.loadAsync(new Uint8Array(await docxImagesResult.files[0].blob.arrayBuffer()));
assert.ok(docxMedia.file('media/001-image1.png'));
assert.deepEqual([...await docxMedia.file('media/001-image1.png')!.async('uint8array')], [137, 80, 78, 71, 1, 2, 3]);
const docxIndex = JSON.parse(await docxMedia.file('media-index.json')!.async('string'));
assert.equal(docxIndex.files[0].sourcePart, 'word/media/image1.png');

const slideTextResult = await run('pptx-to-text', pptxFile);
const slideText = await slideTextResult.files[0].blob.text();
assert.ok(slideText.indexOf('Slide 1') < slideText.indexOf('Slide 2'));
assert.match(slideText, /First & foremost/);
assert.match(slideText, /Opening slide/);
assert.match(slideText, /Second slide/);

const slideJsonResult = await run('pptx-to-json', pptxFile);
const slideJson = JSON.parse(await slideJsonResult.files[0].blob.text());
assert.equal(slideJson.slideCount, 2);
assert.deepEqual(slideJson.slides[0].paragraphs, ['First & foremost', 'Opening slide']);

const inventoryResult = await run('pptx-slide-inventory', pptxFile);
const slideInventory = JSON.parse(await inventoryResult.files[0].blob.text());
assert.equal(slideInventory.slides[1].pictures, 1);
assert.equal(slideInventory.slides[1].graphicFrames, 1);
assert.equal(slideInventory.slides[1].tables, 1);

const pptxLinkResult = await run('pptx-hyperlink-report', pptxFile);
const pptxLinks = JSON.parse(await pptxLinkResult.files[0].blob.text());
assert.deepEqual(pptxLinks.hyperlinks, [{ slide: 1, text: 'First & foremost', target: 'https://slides.example.test/deck', action: '', tooltip: 'Open reference' }]);

const notesResult = await run('pptx-speaker-notes', pptxFile);
const notes = await notesResult.files[0].blob.text();
assert.match(notes, /Slide 1 notes:/);
assert.match(notes, /Explain & discuss/);
assert.doesNotMatch(notes, /999/);

const pptxImagesResult = await run('pptx-extract-images', pptxFile);
const pptxMedia = await JSZip.loadAsync(new Uint8Array(await pptxImagesResult.files[0].blob.arrayBuffer()));
assert.ok(pptxMedia.file('media/001-image1.png'));
assert.deepEqual([...await pptxMedia.file('media/001-image1.png')!.async('uint8array')], [137, 80, 78, 71, 8, 9, 10]);

const noComments = new JSZip();
noComments.file('word/document.xml', '<w:document xmlns:w="urn:word"><w:body/></w:document>');
const emptyCommentResult = await run('docx-comments-report', await archiveFile('empty.docx', noComments));
const emptyComments = JSON.parse(await emptyCommentResult.files[0].blob.text());
assert.equal(emptyComments.commentsFound, 0);
assert.equal(emptyComments.comments.length, 0);

await assert.rejects(() => run('pptx-to-text', docxFile), /PPTX|presentation/i);
console.log('Office archive regression passed: 11 bilingual tools, DOCX outline/links/notes/comments/tables/media, PPTX JSON/inventory/links/text/notes/media and invalid-package handling.');
