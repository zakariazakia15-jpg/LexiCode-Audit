const express = require('express');
const { scanRepository } = require('./modules/scanner');
const { legalAnalysis } = require('./modules/legalEngine');
const { generateReport, generatePDFReport } = require('./modules/report');

const router = express.Router();

router.post('/audit', async (req, res) => {
    const { repoUrl, githubToken, geminiApiKey } = req.body;
    if (!repoUrl) {
        return res.status(400).json({ error: 'Repository URL is required' });
    }

    try {
        // Pass tokens if provided (override env)
        const scanResult = await scanRepository(repoUrl, githubToken);
        const legalResult = await legalAnalysis(scanResult, geminiApiKey);
        const finalReport = generateReport(scanResult, legalResult);
        res.json(finalReport);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
});

router.post('/report/pdf', async (req, res) => {
    const reportData = req.body;
    await generatePDFReport(reportData, res);
});

module.exports = router;
