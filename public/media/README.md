# Media Assets Folder

Place your personal photos, videos, and optional background music tracks inside this folder (or subfolders such as `photos/`, `videos/`, `audio/`).

Then reference them from `src/config/story.ts` using root-relative paths, for example:
- Photo: `/media/photos/coffee-walk-2025.webp`
- Video: `/media/videos/birthday-clip-2025.mp4`
- Audio: `/media/audio/season-2025.mp3`

Recommended formats for fast loading on mobile and desktop:
- Images: `.webp` or `.avif` (max width 1600px)
- Video: `.mp4` (H.264, muted preview recommended)
- Audio: `.mp3` or `.ogg` (128kbps is plenty for ambient music)

Missing or empty asset paths never break the interface — clean placeholders are rendered automatically.
