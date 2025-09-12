import express, { Request, Response } from 'express';
import multer from 'multer';
import { whisper } from '../services/openai';
import { encrypt } from '../utils/crypto';

const router = express.Router();
const upload = multer({ limits: { fileSize: 25 * 1024 * 1024 } }); // 25MB

router.post('/', upload.single('audio'), async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Audio file required' });
  }

  const transcription = await whisper(req.file.buffer);
  const encryptedTranscript = encrypt(transcription, process.env.ENCRYPTION_KEY || 'defaultkey');

  res.json({ transcription: encryptedTranscript });
});

export default router;
