# Test Report — 0.1.0

## Source/build checks
- [x] Static HTML/CSS/JS source written; no package installation/build step required.
- [ ] Browser automation not connected.
- [ ] Physical iPhone Safari test not performed.

## Implemented, not independently browser-verified
- [x] Project save/reopen in localStorage
- [x] Character create/delete
- [x] Scene create/select
- [x] Canvas motion preview and sequential timeline
- [x] Speech preview if browser supports it
- [x] JSON import/export
- [x] SRT/VTT export
- [x] MediaRecorder export if a compatible codec exists

## Partial
- Story generation: AI endpoint if configured; local outline fallback if not.
- Video: canvas recording only; no FFmpeg transcoding or narration mix.
- Voice: browser preview, no standalone generated audio file.

## Not implemented
Cloud sync, background agent, skeletal rigging, lip sync, multi-track audio, AI image/video generation, server-side H.264/4K render, physical iPhone QA.