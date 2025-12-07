// src/app/utils/pdf-fonts.ts
import pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';

export function registerPdfFonts() {
  pdfMake.vfs = pdfFonts.pdfMake.vfs;
}
