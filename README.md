# ShareMoment

Production-ready mobile-first Next.js app for creating and sharing event invites in under 60 seconds.

## What is production-ready now
- Next.js App Router + TypeScript structure
- Create → Preview Drawer → Share flow
- Open Graph + Twitter metadata for rich social previews
- WhatsApp-first sharing + copy link + QR
- Optional login state (guest/Google mock)
- Reshare + delete-only management for created invites
- Netlify deployment config (`netlify.toml`)
- Persistent storage on Netlify using Netlify Blobs (with local in-memory fallback for development)

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Netlify
1. Push this repo to GitHub.
2. In Netlify, **Add new site** → **Import from Git**.
3. Use these settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Set environment variable:
   - `NEXT_PUBLIC_BASE_URL=https://<your-site>.netlify.app`
5. Deploy. Netlify plugin for Next.js is auto-configured in `netlify.toml`.

## Notes
- Invite data persistence uses Netlify Blobs in production runtime.
- If not running on Netlify, app falls back to in-memory storage.
