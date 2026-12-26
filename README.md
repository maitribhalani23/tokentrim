# TokenTrim
A free LLM cost calculator for engineers and founders who pay for LLM APIs.
**Prices are samples and are not verified.**

## Live Demo
Try the live app here: https://tokentrim-tau-nine.vercel.app/

## Quick start
    npm install
    npm run dev      # http://localhost:3000
    npm test

## Environment (.env.local, copy from env.example)
LLM_URL, LLM_KEY, LLM_MODEL: AI intake (OpenAI-compatible chat URL)
SUPABASE_URL, SUPABASE_KEY: lead storage (run supabase.sql; key stays on the server)
RESEND_KEY, MAIL_FROM, SITE_URL: report email

## Deploy
Import the GitHub repo in Vercel and add the variables above.

## Decisions
1. Cost math is plain code, not AI, so results can be repeated and tested.
2. Report data is kept in the URL, so sharing needs no database, but links are long.
3. Rate limits are in memory: simple, but not shared between server instances.
4. Routing assumes 30% easy requests, which is a guess to test per workload.
5. The committed discount is shown separately, so headline savings do not depend on buying from Meterline.

TODO: 3 screenshots, demo video link.

## Screenshots

### 1. Workload Input Form
![TokenTrim input form](screenshots/01-form.png)

### 2. Yearly Savings & Breakdown
![TokenTrim yearly savings results](screenshots/02-results.png)

### 3. Share or Save Report
![TokenTrim shareable report](screenshots/03-report.png)

## Demo Video
Watch the quick walkthrough here: 
https://drive.google.com/file/d/1SePT5wa6DipvdLJvwywNNpkBsDnQHfZ9/view?usp=sharing