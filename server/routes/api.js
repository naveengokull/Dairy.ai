// server/routes/api.js

import express from 'express';
import { ASSEMBLYAIFetch } from '../helpers/assemblyAIFetch.js'; // ✅ Correct file name
import { zoomApp } from '../config.js';
import { handleError, sanitize } from '../helpers/routing.js';

const router = express.Router();

// ✅ Start AssemblyAI Zoom Bot
router.post('/start-recording', async (req, res, next) => {
    try {
        sanitize(req);

        const bot = await ASSEMBLYAIFetch('/v2/realtime/zoom-bot', {
            method: 'POST',
            body: JSON.stringify({
                meeting_url: req.body.meetingUrl,
                real_time_transcription: {
                    destination_url: `${zoomApp.publicUrl}/webhook/transcription?secret=${zoomApp.webhookSecret}`,
                    partial_results: true,
                },
                zoom: {
                    request_recording_permission_on_host_join: true,
                    require_recording_permission: true,
                },
            }),
        });

        res.status(200).json(bot);
    } catch (e) {
        next(handleError(e));
    }
});

// ✅ Stop AssemblyAI Zoom Bot
router.post('/stop-recording', async (req, res, next) => {
    try {
        sanitize(req);
        const { botId } = req.body;

        await ASSEMBLYAIFetch(`/v2/realtime/zoom-bot/${botId}/leave`, {
            method: 'POST',
        });

        res.status(200).json({ success: true });
    } catch (e) {
        next(handleError(e));
    }
});

export default router;
