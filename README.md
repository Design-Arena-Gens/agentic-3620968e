## Agentic Studio – 1-Click AI YouTube Workflow

This web app orchestrates an eight-agent pipeline that transforms a short text concept into a fully planned, monetization-ready, 15-minute animated YouTube episode. It simulates the coordination of strategy, scripting, scene direction, animation prompts, voice casting, sound design, video assembly, and metadata optimization that can be deployed across Auto-GPT, CrewAI, or LangGraph setups.

### Features
- **Controller Dashboard** – Enter a story, niche, and audience, choose tooling overrides, and launch the entire workflow with a single click.
- **Agent Cards** – Inspect each agent’s deliverables (algorithm strategy, screenplay, scene bible, animation prompts, voice plan, audio design, assembly automation, and metadata pack).
- **Timeline + Deliverables** – View the end-to-end execution timeline, expected runtime, and downloadable asset manifest.
- **Tooling Overrides** – Swap between Runway/Pika/Luma for animation, ElevenLabs/PlayHT for voices, Stable Audio/Soundraw/Pixabay for music, and FFmpeg/Runway/Descript for finishing.

### Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 to access the dashboard. Edit files inside `src/`—changes hot-reload automatically.

### Production Build

```bash
npm run build
npm start
```

### Deployment

This project is optimized for Vercel. Once the production build succeeds locally, deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-3620968e
```
