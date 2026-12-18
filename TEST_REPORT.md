# Test Report — 0.1.0

## Automated checks
- [x] Source files created as static HTML/CSS/JS; no package installation required.
- [x] Existing API endpoint retained unchanged.
- [ ] Browser automation suite not yet connected.
- [ ] Physical iPhone Safari test not yet performed.

## Implemented, not yet independently browser-verified
- [x] Project save/reopen (localStorage)
- [x] Character create/delete
- [x] Scene create and scene selection
- [x] Canvas motion preview and timeline sequence
- [x] Speech synthesis preview when browser supports it
- [x] JSON import/export
- [x] SRT/VTT generation
- [x] MediaRecorder export when a supported codec exists

## Partially implemented
- Story generation: AI endpoint used if configured; local outline fallback otherwise.
- Video rendering: canvas recording, no FFmpeg transcoding or audio muxing.
- Voice: system voice preview, no generated downloadable narration track.

## Not implemented
- Cloud sync, persistent background agent, skeletal rigging, lip sync, multi-track sound design, AI image/video generation, server-side H.264 MP4 rendering, 4K validation.

## Release verification
Deployment and live HTTP/UI verification must be recorded after Vercel reports READY. A successful build alone is not proof that every browser workflow works.
