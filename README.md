# Omori Personal Service Report Maker

## Run
- Install Node.js 20+
- Run `npm install`
- Set `OPENAI_API_KEY` as a server environment variable (do not put it in frontend code)
- Run `npm start`
- Open http://localhost:3000

## Deploy
Deploy this folder to a Node.js hosting provider with HTTPS and server-side environment variables. Set `OPENAI_API_KEY` in the host's secret/environment settings.

## Current limitations
This is a starter project, not a live deployed website. The draft is saved in the current browser's local storage only; cross-device cloud history/login is not implemented. The report layout reproduces the main form fields but does not include the official logo or guarantee exact pixel alignment. AI rewrite needs a valid API-enabled OpenAI project/key and API billing; review all generated technical details before sending a report.


## iPhone Home Screen installation
1. Deploy this app to a hosting service that provides an HTTPS website. The app cannot be installed from a ZIP file directly.
2. On your iPhone, open the deployed HTTPS website in **Safari**.
3. Tap **Share** → **Add to Home Screen** → **Add**.
4. Open the new Omori Reports icon from your Home Screen.

The app shell can open offline after it has been loaded once, but AI rewriting requires an internet connection and a correctly configured server-side OpenAI API key. Drafts are stored in that browser on that device; cloud sync is not included. Never put your API key in the website's HTML or share it in chat.
