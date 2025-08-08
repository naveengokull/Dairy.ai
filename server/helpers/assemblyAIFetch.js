import fetch from 'node-fetch';
import { zoomApp } from '../config.js';
import _ from 'lodash';

export async function ASSEMBLYAIFetch(path, options) {
    const res = await fetch(
        `https://api.assemblyai.com${path}`, // ✅ CORRECT: lowercase domain
        _.defaultsDeep(
            {
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: `Bearer ${zoomApp.assemblyAIToken}`, // ✅ match config key
                },
            },
            options
        )
    );

    if (res.status > 299) {
        console.error(
            `AssemblyAI API returned ${res.url}: ${res.status}`,
            await res.text()
        );
        const e = new Error('AssemblyAI API Error');
        e.code = 500;
        throw e;
    }

    return await res.json();
}
