import fs from 'fs/promises';
import pdfParse from 'pdf-parse';

export const extractTextFromPdf = async (filePath) => {
  try {
    const dataBuffer = await fs.readFile(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    console.error('[PDF Extract Error]', error);
    throw new Error('Failed to parse PDF document text.');
  }
};

export const encodeImageToBase64 = async (filePath) => {
  try {
    const fileBuffer = await fs.readFile(filePath);
    return fileBuffer.toString('base64');
  } catch (error) {
    console.error('[Image Encode Error]', error);
    throw new Error('Failed to process image file.');
  }
};
