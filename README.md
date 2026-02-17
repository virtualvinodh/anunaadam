# Anunaadam - Tamil Transcription Tool (Modernized)

Anunaadam is a transcription tool for Tamil that produces IPA (International Phonetic Alphabet) output.

## Features

- **Modern UI:** Built with React, Tailwind CSS, and Framer Motion.
- **Real-time Transcription:** Fast, client-side transcription using a dedicated JS library.
- **Narrow & Broad Transcription:** Toggle between detailed and simplified IPA.
- **Rule Tracking:** See exactly which phonetic rules were applied to each word.
- **PWA Support:** Works offline and can be installed on mobile devices.
- **Interactive IPA Chart:** Learn the sounds of Tamil with audio samples.
- **Virtual Keyboard:** Built-in Tamil keyboard for easy input.
- **History & Permalinks:** Save your recent work and share transcriptions via URL.
- **Export Options:** Export as TXT or beautiful PNG cards.

## Project Structure

- `frontend/`: The React application.
- `packages/anunaadam-tamil-to-ipa/`: The core transcription logic as a reusable JS library.
- `public_html/`: Built production assets.

## Development

```bash
# Core logic
cd packages/anunaadam-tamil-to-ipa
npm install
npm test

# Frontend
cd frontend
npm install
npm run dev
```

## Deployment

Deploy to Google App Engine:

```bash
gcloud app deploy
```
