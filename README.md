# M3U8 Stream Extractor API

A production-ready Node.js/Express API that scrapes M3U8 video streams from 18 specific websites using TMDB IDs.

## Features
- **Parallel Scraping**: Queries 18 sites simultaneously.
- **Intelligent Caching**: 14-day TTL with URL validation.
- **Anti-Detection**: User-Agent rotation, Playwright stealth, and retry logic.
- **Zero Config**: Works out of the box.

## API Usage

### Extract Video
`GET /extract?tmdb_id={id}&type={movie|tv}&season={s}&episode={e}`

**Example:**
`GET /extract?tmdb_id=27205&type=movie`

## Deployment on Render

1. **Create a new Web Service** on Render.
2. **Connect your GitHub repository**.
3. **Environment Settings**:
   - **Runtime**: `Docker`
   - **Plan**: `Free` or `Starter`
4. **Environment Variables**:
   - `PORT`: `3000`
   - `TMDB_API_KEY`: (Optional) Your TMDB API Key.
5. **Click Deploy**.

Render will automatically detect the `Dockerfile`, install the necessary Linux dependencies for Playwright, and start the service.

## Deployment on Railway

1. **New Project** -> **Deploy from GitHub repo**.
2. Railway will automatically detect the `Dockerfile`.
3. **Variables**: Add `PORT=3000`.
4. **Deploy**.

## Local Development
```bash
npm install
npm run dev
```
