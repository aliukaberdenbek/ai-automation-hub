# Development Roadmap

## P0 — Working mobile baseline
- [x] Responsive studio navigation
- [x] Local project persistence and JSON import/export
- [x] Character library CRUD
- [x] Scene CRUD and motion presets
- [x] Canvas preview and sequential timeline playback
- [x] Native speech preview where available
- [x] SRT/VTT export
- [x] Browser-native video recording where supported
- [ ] Verify on physical iPhone and supported codecs

## P1 — Production foundation
- [ ] IndexedDB project/assets storage and autosave recovery
- [ ] Scene reordering, keyframe editor, undo/redo
- [ ] Character sprite/pose asset import and rig model
- [ ] Multi-track audio timeline and subtitle timing
- [ ] Automated browser tests and visual regression
- [ ] API model/version verification and AI storyboard endpoint

## P2 — Advanced animation
- [ ] PixiJS renderer evaluation and migration
- [ ] Skeletal 2D rigging and facial expression system
- [ ] Lip-sync timing and phoneme/viseme mapping
- [ ] Particle systems, parallax and camera tracks
- [ ] Multi-character interaction

## P3 — Render and agent infrastructure
- [ ] Durable cloud project storage and job queue
- [ ] FFmpeg worker for H.264 MP4, 1080p/4K and audio mixing
- [ ] Retryable task orchestration and persistent agent state
- [ ] Render QA, thumbnails, YouTube export presets
- [ ] Authentication, access control and safe secret management

## Cost gates
All local browser features remain free. Any hosted AI credits, paid APIs, GPU or paid storage require explicit approval before use.
