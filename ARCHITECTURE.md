# Architecture

## Release 0.1
- Frontend: semantic HTML, CSS and vanilla JavaScript; responsive layout for iPhone/tablet/desktop.
- Animation renderer: HTML Canvas 2D scene renderer with deterministic motion presets and reusable character records.
- Timeline: sequential scene scheduler driven by requestAnimationFrame.
- Persistence: versioned project JSON in browser localStorage; import/export JSON.
- Audio preview: Web Speech API speechSynthesis, depending on voices installed on the device.
- Video export: MediaRecorder + canvas.captureStream, selecting an MP4 MIME type only if supported, otherwise WebM. This does not provide server-side transcoding or muxed narration.
- AI story: optional POST /api/generate; Gemini key is server-side only.

## Planned modular architecture
1. Project schema and migration layer
2. Story/shot planning service
3. Character identity and asset library
4. 2D renderer adapter (Canvas now; PixiJS/OpenToonz evaluation later)
5. Timeline and keyframe engine
6. Audio tracks and subtitle timing
7. FFmpeg render worker (separate infrastructure required)
8. Job queue, task state and durable cloud storage
9. Agent orchestration and recovery
10. Test and deployment pipeline

## Engine decision
Canvas 2D is selected for the first mobile-friendly baseline because it has no install, GPU server or paid dependency and works directly in modern browsers. It is not a replacement for Blender/OpenToonz skeletal animation. Evaluate PixiJS for richer 2D rendering and Godot/Blender for advanced rigged animation as separate stages.
