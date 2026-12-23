import assert from 'node:assert/strict';
import { PDFDocument, PDFName, PDFString } from 'pdf-lib';
import { hasInteractiveFormFields } from '../client/src/lib/pdf-safety';

const plain = await PDFDocument.create();
plain.addPage();
assert.equal(hasInteractiveFormFields(plain), false, 'ordinary PDFs should remain eligible for page-copy operations');

const formDocument = await PDFDocument.create();
formDocument.addPage();
const field = formDocument.getForm().createTextField('customer_name');
field.setText('Alice');
assert.equal(hasInteractiveFormFields(formDocument), true, 'interactive form fields must be detected before copying pages');

const xfaDocument = await PDFDocument.create();
xfaDocument.addPage();
const xfaForm = xfaDocument.catalog.getOrCreateAcroForm();
xfaForm.dict.set(PDFName.of('XFA'), PDFString.of('form data'));
assert.equal(hasInteractiveFormFields(xfaDocument), true, 'XFA data must be detected even without ordinary AcroForm fields');
assert.equal(xfaForm.dict.has(PDFName.of('XFA')), true, 'form detection must not remove XFA data');

console.log('4/4 PDF form-preservation regression checks passed');
