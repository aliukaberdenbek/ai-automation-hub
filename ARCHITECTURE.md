# Architecture

## Current baseline
- Frontend: semantic HTML, CSS, vanilla JavaScript; responsive iPhone/desktop UI.
- Renderer: Canvas 2D with deterministic character shapes and procedural motion presets.
- Timeline: sequential scene scheduler using requestAnimationFrame.
- Persistence: versioned JSON in localStorage, import/export.
- Speech: Web Speech API speechSynthesis, dependent on installed OS voices.
- Video: MediaRecorder + canvas.captureStream; MP4 only if native MIME type exists, otherwise WebM. No narration muxing or server transcoding.
- AI story: optional POST /api/generate; server-side Gemini key only.

## Planned modular architecture
1. Project schema/migrations and IndexedDB asset store
2. Story/shot planning service
3. Character identity, reference sheets and reusable asset library
4. Renderer adapter (Canvas baseline; PixiJS evaluation next)
5. Keyframe/timeline engine
6. Audio tracks, dialogue and subtitle timing
7. FFmpeg H.264 render worker
8. Durable cloud storage and retryable job queue
9. Agent orchestration, project memory and recovery
10. Automated QA and deployment checks

## Engine choice
Canvas 2D is the first baseline: no install, paid dependency or GPU server, and mobile browser support. It is not equivalent to Blender/OpenToonz skeletal animation. Evaluate PixiJS for richer 2D and Godot/Blender for advanced rigging in later stages.