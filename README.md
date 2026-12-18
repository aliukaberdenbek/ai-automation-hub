# AnimationMania Studio

Mobile-first, free-first browser animation workspace.

## Current release
- Local project save/reopen through browser localStorage
- Character profiles with reusable colors and descriptions
- Multi-scene editor with editable duration, background and motion preset
- Canvas-based 2D character motion (idle, walk, run, jump, wave)
- Timeline playback and browser-side video recording where supported
- Device-native speech synthesis preview
- SRT/VTT subtitle export and JSON project import/export
- Optional AI story endpoint at /api/generate (requires GEMINI_API_KEY on the server)

## Run
Deploy as a static Vercel project. No build step or package install is required. Open index.html.

## Known limitations
This is a functional 2D motion prototype, not a full professional rigging suite. Skeletal rigs, facial rigging, lip sync, AI image/video generation, multi-track audio mixing, server-side FFmpeg MP4 rendering, cloud project sync and background agents are not implemented. Native browser video codecs vary by device. Project data stays in the current browser unless exported.

## Privacy and cost
No paid API or credits are called by the browser animation engine. AI story generation uses the existing server API only when configured with a valid server-side Gemini key. Never put secrets in frontend code.
