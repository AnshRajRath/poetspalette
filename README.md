# PoetsPalette

An AI-assisted creative content workspace for turning source material into polished captions, hashtags, and visual prompts through a modern React interface.

## Overview

PoetsPalette is designed as a creative ideation tool. Users provide source text, the app sends it to a generation endpoint, and the interface presents structured outputs such as captions, hashtags, and image prompts in a dedicated preview workflow.

The project also includes API routes for generation, OCR, and speech-to-text experimentation.

## Features

- AI-assisted caption generation
- Hashtag generation
- Image-prompt generation
- Editor + preview workflow
- OCR endpoint
- Speech-to-text endpoint
- Responsive creative dashboard UI

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Serverless-style API routes

## Repository structure

```text
poetspalette/
├── api/
│   ├── generate.ts
│   ├── ocr.ts
│   └── stt.ts
├── src/
│   ├── components/
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts
```

## Getting started

```bash
git clone https://github.com/AnshRajRath/poetspalette.git
cd poetspalette
npm install
npm run dev
```

## Core flow

```text
Source text / input
      ↓
Generation request
      ↓
Caption + hashtags + image prompt
      ↓
Preview and refinement interface
```

## Author

**Ansh Raj Rath**  
GitHub: [@AnshRajRath](https://github.com/AnshRajRath)
