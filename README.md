# AnimationMania Studio

Mobile-first, free-first browser animation workspace.

## Release 0.1
- Character profile create/delete and reuse across scenes
- Scene editor with background, duration and motion presets
- Canvas 2D character motion: idle, walk, run, jump, wave
- Sequential timeline preview
- Local project persistence via localStorage
- JSON project export/import
- Device-native speech preview
- SRT/VTT subtitle export
- Browser MediaRecorder video export when a supported MP4/WebM codec exists
- Optional AI story endpoint at /api/generate (server-side GEMINI_API_KEY required)

## Run
Static Vercel deployment. No build step or npm dependencies required. Open index.html.

## Limits
This is a working 2D procedural animation baseline, not a full professional rigging suite. Skeletal rigs, facial animation, lip sync, AI image/video generation, multi-track audio, server-side FFmpeg/H.264 render, cloud sync, and durable background agents are not implemented. Browser codec support varies. Project data is stored in the current browser; export JSON backups.

No paid APIs, GPU rental or billing are enabled by this release.