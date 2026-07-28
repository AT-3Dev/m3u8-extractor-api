# VidCore API 🚀

VidCore is a production-ready Node.js/Express API designed to scrape M3U8 video streams, subtitles, and quality variants from 18 major streaming platforms (International, Arabic, and Anime) using TMDB IDs.

## 🔥 Key Features
- **Parallel Extraction**: Queries all 18 sources simultaneously and returns the first successful result.
- **TMDB Integration**: Directly uses TMDB IDs as the primary key — no manual mapping required.
- **Smart Caching**: 14-day TTL with background validation to ensure working links.
- **Anti-Detection**: Built-in User-Agent rotation, Playwright Stealth, and Cloudflare bypass.
- **Zero Configuration**: Deploy and use immediately on Render, Railway, or Vercel.

## 🛠 API Specification

### 1. Extract Video Stream
`GET /extract`

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `tmdb_id` | int | Yes | The TMDB ID of the movie or TV show. |
| `type` | string | Yes | `movie` or `tv`. |
| `season` | int | No | Season number (Required for TV shows). |
| `episode` | int | No | Episode number (Required for TV shows). |

**Example Request:**
`GET /extract?tmdb_id=27205&type=movie`

### 2. Health Check
`GET /health` - Check if the service is alive.

## 🚀 Deployment

### Deploy to Render (Recommended)
1. Create a **New Web Service**.
2. Connect this GitHub repository.
3. Select **Docker** as the runtime.
4. Set `PORT=3000` in Environment Variables.
5. Deploy!

### Deploy to Railway
1. New Project -> Deploy from GitHub.
2. Railway auto-detects the Dockerfile.
3. Add `PORT=3000`.
4. Deploy!

## 💻 Local Setup
```bash
git clone https://github.com/AT-3Dev/m3u8-extractor-api.git VidCore
cd VidCore
npm install
npm run dev
```

## ⚖️ License
MIT License. For educational purposes only.
