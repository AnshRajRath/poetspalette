// api/ocr.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Add logic to handle file upload and call a REAL OCR API (like OCR.space)
  const mockText = "Text extracted from image via the backend API.";
  res.status(200).json({ text: mockText });
}