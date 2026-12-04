# AI Study Buddy

AI Study Buddy is an original full-stack learning assistant. Students can ask for a simple explanation of a topic or request a structured revision plan.

## Features
- Responsive frontend that works on phones and computers.
- Two tools: explain a topic and create a study plan.
- Express.js backend with input validation and error handling.
- Optional Google Gemini API integration.
- Demo mode works without an API key, so the interface can be tested immediately.

## Tech stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js and Express
- AI integration: Google Gemini API (optional)

## Run locally
1. Install Node.js (version 18 or newer).
2. Download or clone this repository.
3. In the project folder, install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env`.
5. To enable live AI, add your Gemini API key to `.env`:
   ```env
   GEMINI_API_KEY=your_key_here
   PORT=3000
   ```
   Keep `.env` private. Never upload your API key to GitHub.
6. Start the app:
   ```bash
   npm start
   ```
7. Open `http://localhost:3000` in your browser.

Without a Gemini API key, the app runs in demo mode and explains how to enable live AI.

## API
- `GET /api/health` — checks whether the backend is running.
- `POST /api/ask` — accepts JSON with `question` and `mode` (`explain` or `plan`).

Example request:
```json
{
  "question": "Explain the functions of management",
  "mode": "explain"
}
```

## Project structure
```text
ai-study-buddy/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Project note
This project is created as a learning aid. AI-generated explanations should be checked against class notes and trusted course materials.
