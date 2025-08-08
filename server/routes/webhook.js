import express from 'express';
import crypto from 'crypto';
import { handleError, sanitize } from '../helpers/routing.js';
import { zoomApp } from '../config.js';
import db from '../helpers/database.js';

const router = express.Router();

/*
 * Receives real-time transcription data from the client (forwarded from ASSEMBLYAI stream)
 */
router.post('/transcription', async (req, res, next) => {
  try {
    sanitize(req);

    if (
      req.query.secret &&
      !crypto.timingSafeEqual(
        Buffer.from(req.query.secret, 'utf8'),
        Buffer.from(zoomApp.webhookSecret, 'utf8')
      )
    ) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { id, text, timestamp } = req.body;

    if (!id || !text) {
      return res.status(400).json({ error: 'Invalid payload' });
    }

    if (!db.transcripts[id]) {
      db.transcripts[id] = [];
    }

    db.transcripts[id].push({ text, timestamp });

    res.status(200).json({ success: true });
  } catch (e) {
    next(handleError(e));
  }
});

export default router;
