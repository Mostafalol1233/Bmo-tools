import { PDFName, type PDFDocument } from 'pdf-lib';

/** Page-copy operations in pdf-lib do not copy form fields or their values. */
export function hasInteractiveFormFields(document: PDFDocument): boolean {
  // getForm() deletes XFA data in pdf-lib, so inspect the catalog first.
  const form = document.catalog.getAcroForm();
  if (!form) return false;
  if (form.dict.has(PDFName.of('XFA'))) return true;
  return document.getForm().getFields().length > 0;
}
