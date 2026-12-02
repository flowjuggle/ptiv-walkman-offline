# PTIV Player Y — Screenless Walkman (development branch)

Status: SPEC / not device-tested. Goal: repurpose phones with unusable display or touchscreen as local offline players after authorized initial setup. Preserve existing apps and packages. Prefer native Android media service, native iOS media commands/App Intents when feasible, and existing PWA only for supported capabilities.

## Control routing
One command interface: play/pause, next, previous, volume, shuffle, playlist cycle, track/battery announcement, resume. Device capability detection; user-configurable input map. Example defaults: double back tap play/pause, triple back tap next; headset single play/pause, double next and triple previous where firmware supports. Physical volume-key multi-press and long-press are experimental only where OS explicitly exposes them. Keep power, emergency SOS, accessibility and system volume behaviors intact. Never bypass lock screen, permissions or device security. No always-listening microphone by default.
- iOS: system Back Tap to Shortcuts where supported, App Intents/Siri and MPRemoteCommandCenter for exposed commands. Do not assume arbitrary physical button interception or locked Back Tap availability.
- Android: Media3 MediaSessionService and hardware/media controllers; OEM gestures where supported; test active vs background vs locked state separately. Avoid unnecessary accessibility privileges.
- Fallback: wired/Bluetooth media remote, headset, paired watch and supported voice commands. Optional spoken feedback and tactile confirmation; local voice features only if available.
- Cache/import authorized local audio; persistent queue, last position, battery-conscious playback, audio-focus handling, no network dependency for basic playback. Setup/recovery may require a working screen, external display or supported assistive method; first unlock after reboot may be required.

## Acceptance
Physical tests on current and older iPhone/Android, screen locked/off, foldable closed, headphones, Bluetooth, watch remote, airplane mode, reboot, low battery, call interruptions. Verify every control with screen off and report unsupported combinations explicitly. No claim of full screenless operation before physical evidence. Test older-device fallback without remapping system safety controls.
