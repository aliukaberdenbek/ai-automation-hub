# Known Limitations

1. Character designs are procedural 2D shapes; no AI reference sheet or skeletal bone rig.
2. Motion presets are simple procedural movements, not motion-capture or full-body animation.
3. Project state is stored in localStorage on the current browser/device. Clearing browser data can remove projects; export JSON backups.
4. Browser Speech Synthesis voices differ by operating system and language. Mongolian voices are not guaranteed.
5. Browser MediaRecorder may output WebM or MP4 depending on device and codec support. No guaranteed H.264 MP4 or 4K export.
6. Voice preview is not mixed into exported animation video.
7. AI story endpoint requires a valid server-side GEMINI_API_KEY and a currently supported Gemini model. The key is never exposed to frontend code.
8. No cloud job queue, background agent, multi-user collaboration or cloud asset store.
9. No real-time lip sync, facial rig, particle editor, parallax layer editor or keyframe UI.
10. Physical iPhone QA remains outstanding.
