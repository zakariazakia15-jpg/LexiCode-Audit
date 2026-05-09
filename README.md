# ⚖️ Cyber-Juris AI - Autonomous Legal-Technical Auditor

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)

**Cyber-Juris AI** is a revolutionary platform that bridges code security and international law. It scans any GitHub repository for technical vulnerabilities (secrets, vulnerable dependencies) and translates them into a legal compliance assessment, including applicable laws (GDPR, CCPA, HIPAA), estimated fines, and remediation steps.

## 🚀 Why Cyber-Juris AI?
- **For Enterprises**: Avoid multi-million dollar fines by catching compliance issues before they become legal liabilities.
- **For Developers**: Understand the legal impact of your code.
- **For Legal Teams**: Get technical evidence translated into legal language.

## ✨ Features
- 🔐 Deep code scan for secrets (API keys, tokens, passwords)
- 📦 Vulnerable dependency detection (CVE integration)
- ⚖️ AI-powered legal analysis (using Google Gemini 2.5 Flash)
- 🌍 Multi-language support (English, French, Spanish)
- 📄 Professional PDF reports with risk scores
- 🔧 Simple UI – no need to install dependencies (just run Node.js)
- 🎨 Modern Glassmorphism Premium UI

## 🛠️ Tech Stack
- Backend: Node.js, Express
- Security: Octokit (GitHub API), custom regex engine
- AI: Google Gemini API
- Frontend: HTML5, CSS3 (Premium Design), Vanilla JavaScript
- Reporting: PDFKit

## 📦 Installation

```bash
git clone https://github.com/yourusername/cyber-juris-ai.git
cd cyber-juris-ai
npm install
cp .env.example .env   # Edit with your tokens (optional)
npm start
```

Then open `http://localhost:3000`

## 🔑 API Keys
- **GitHub Token** (optional): Increases API rate limit. Get it from GitHub Settings > Developer settings.
- **Gemini API Key** (required): Get it from [Google AI Studio](https://aistudio.google.com/).

You can enter them in the web UI or set them in `.env`.

## 🌐 Language Support
- English (default)
- French
- Spanish

## 🤝 Contributing
Contributions are welcome! Please open an issue first.

## 📜 License
MIT

## ⚠️ Disclaimer
This tool provides automated compliance suggestions but does not constitute official legal advice. Always consult with a qualified attorney.
