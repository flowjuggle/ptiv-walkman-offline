# PTIV Player Z — AI Music Studio (development branch)

Status: SPEC / not device-tested. Winamp-inspired modular experience, not a copy of proprietary assets or a claim of binary plugin compatibility. Reuse existing real Web Audio analyser, SkinLab, catalog filters, smart playlists and lyric validation.

## MVP
- Dockable/reorderable modular panels: playback, playlist editor, library, equalizer, spectrum/waveform, visualizer/screensaver, artwork, verified lyrics, AI prompt, theme editor. Responsive phone and desktop layouts; save/export/import versioned layout manifests. Reduce motion and allow performance/battery caps.
- Prompt-to-playlist: use verified catalog and available authorized audio, local user tags and permitted external metadata. Explain selection and unavailable items, editable queue, save/export M3U/JSON where legal; never fabricate tracks, BPM or lyrics.
- Prompt-to-skin/screensaver/plugin: convert natural language into validated declarative manifests and approved visual primitives, preview and undo. Sandbox third-party executable modules with explicit permissions and no arbitrary remote code, secrets or filesystem access; review before enabling. Support modular plugin SDK separately from Winamp binary compatibility.
- Local/offline deterministic filters and playback; optional local or server-side AI with no browser secrets. Never send private audio or lyric files without explicit consent. Playlist and theme prompts should work independently; allow portable playlists across X/Y/Z.

## Acceptance
Test real local audio analyser and equalizer, reorder/restore modules, prompt editing and predictable offline fallback, generated manifest schema and security rejection, invalid imports, missing track handling, keyboard/touch accessibility, reduced motion, performance across desktop/phone/foldables, separate lightweight watch companion. Preserve known-good builds, test side by side, no production merge or deployment without approval.
