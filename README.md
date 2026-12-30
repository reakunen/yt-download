# YouTube to MP3 Converter

A simple Next.js app that downloads YouTube audio as MP3 using yt-dlp.

## Requirements

You must have these installed on the machine running the server:

- **yt-dlp**
- **ffmpeg**

### Install on macOS
```bash
brew install yt-dlp ffmpeg
```

### Install on Ubuntu/Debian
```bash
sudo apt update
sudo apt install ffmpeg
sudo curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp
sudo chmod a+rx /usr/local/bin/yt-dlp
```

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Notes

- This is for **personal use only**.
- Downloading content from YouTube may violate their Terms of Service.
- Works best on a local machine, VPS, Railway, or Render.
- Vercel serverless has limitations (timeouts + IP blocking).

## Project Structure

```
app/
  page.tsx          # Frontend
  layout.tsx
  api/download/
    route.ts        # API that runs yt-dlp
```
# yt-download
