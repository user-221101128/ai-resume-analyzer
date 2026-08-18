# AI Resume Analyzer

Full-stack app that scores a resume for ATS-friendliness, scans keywords against
a target job description, flags skill gaps, and generates concrete rewrite
suggestions — powered by the OpenAI API.

**Stack:** React (Vite + Tailwind) frontend · Node/Express backend · OpenAI API
for the analysis · `pdf-parse` / `mammoth` for resume text extraction.

## Project structure

```
ai-resume-analyzer/
├── backend/          Express API — parses resumes, calls OpenAI, returns JSON
│   ├── routes/analyze.js
│   ├── services/openaiService.js
│   ├── services/resumeParser.js
│   └── server.js
└── frontend/         React app — upload UI + results report
    └── src/
```

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and add your key:

```
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
PORT=5000
```

Get a key at [https://platform.openai.com/api-keys](https://console.groq.com/keys) — you'll need billing enabled
on the OpenAI account for API usage (this is separate from a ChatGPT
subscription).

Run it:

```bash
npm run dev
```

You should see `AI Resume Analyzer API running on http://localhost:5000`.
Check `http://localhost:5000/api/health` in a browser to confirm.

## 2. Frontend setup

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the printed URL (usually `http://localhost:5173`). The Vite dev server
proxies `/api/*` requests to the backend on port 5000, so no extra config is
needed.

## 3. Use it

1. Drop in a PDF, DOCX, or TXT resume.
2. (Optional) paste the job description you're targeting — this drives the
   keyword and skill-gap matching. Without it, the model evaluates against
   general best practices for the resume's apparent target role.
3. Click **Analyze my resume** and read the report: ATS score, strengths,
   matched/missing keywords, skill-gap breakdown, and margin-note style
   suggestions per section.

## How the analysis works

`backend/services/openaiService.js` sends the extracted resume text (plus the
job description, if provided) to OpenAI's chat completions endpoint with
`response_format: { type: "json_object" }`, so the model is constrained to
return a single JSON object matching a fixed schema — no parsing tricks
needed on the frontend. See that file to tune the prompt, swap the model, or
add fields to the schema (e.g. a "tone" or "seniority match" score).

## Notes / next steps

- Files are processed in memory and never written to disk or stored.
- `multer` caps uploads at 5MB — adjust in `backend/routes/analyze.js` if
  needed.
- For production: put the backend behind HTTPS, add rate limiting on
  `/api/analyze` (LLM calls cost money per request), and consider caching
  identical resume+JD pairs.
- To deploy: host the backend anywhere that runs Node (Render, Railway,
  Fly.io) and the frontend as a static build (`npm run build` in
  `frontend/`) on Vercel/Netlify, pointing `vite.config.js`'s proxy target
  (or an env var) at your deployed backend URL.
