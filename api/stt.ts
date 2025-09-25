// api/stt.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Add logic to handle audio upload and call a REAL Speech-to-Text API (like Whisper)
  const mockText = "Text transcribed from audio via the backend API.";
  res.status(200).json({ text: mockText });
}