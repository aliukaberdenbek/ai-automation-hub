# Known Limitations

1. Character art is procedural 2D geometry; no generated character sheet or bone rig.
2. Motion presets are simple procedural animation, not motion capture.
3. Project state is stored in browser localStorage. Clearing site data may remove it; export JSON backups.
4. Speech voices depend on the device and language. Mongolian voice availability is not guaranteed.
5. MediaRecorder output depends on native browser codec support; no guaranteed H.264 MP4 or 4K.
6. Browser voice preview is not mixed into the exported animation.
7. AI story API requires a valid server-side GEMINI_API_KEY and supported model. Never expose secrets in frontend code.
8. No cloud job queue, persistent background agent, collaboration or cloud asset store.
9. No real-time lip sync, face rig, particles, parallax editor or keyframe UI.
10. Physical iPhone QA remains outstanding.