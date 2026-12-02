# PTIV Player X — Universal Embed (development branch)

Status: SPEC / not device-tested. Preserve the production player and existing IndexedDB, service worker and watch package IDs. Reuse shared playback and canonical PTIV catalog adapters from this repository and the sibling Walkman project, subject to review.

## MVP
- Responsive iframe player with compact, album, playlist and full display modes; optional host JS bridge with explicit origin allowlist, schema-validated postMessage commands and events.
- Local file playback when permitted; public audio/YouTube sources only when authorized and embeddable. Never expose private source audio, credentials or lyric archives. No autoplay guarantee; explicit start and error/recovery state.
- Play/pause, previous/next, seek, queue, volume (where supported), track metadata, optional verified lyrics, theme configuration. Enforce one audible source per player integration; coordinate host audio focus.
- Embed snippet generator, versioned configuration and standalone preview; host sites remain unchanged until approved.

## Acceptance
Test Safari iPhone, Android Chrome/Samsung Internet, desktop Edge/Chrome/Firefox, foldable layouts and compatible smart TV browsers. Verify allowed and disallowed origins, sandbox behavior, user-gesture playback, unavailable media recovery, responsive layout, keyboard access, isolation from existing offline data, no secrets in browser. Separate kiosk mode from ordinary public embed. Document exact commit, preview URL and physical test results.
