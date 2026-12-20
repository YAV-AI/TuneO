# Changelog

All notable changes to TuneO are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [0.3.1] - 2026-12-20

### Fixed

- Songs no longer stay stuck on loading when a generation returns its tracks in an alternate result format. A song that finishes without audio keeps checking, then fails after 20 minutes with a clear error.
- The lyric writer plans a story before writing, so lines connect and the song means something, with no stock filler.
- Lyric length, structure and line length now fit the style: short phrases for drum and bass and other dance music, denser bars for rap.
- Bracket tags are used as arrangement controls, and production detail stays out of the sung lines.

### Changed

- The lyric writer uses medium reasoning by default (set `OPENAI_REASONING` to change it), so a write takes about 15 to 40 seconds.

## [0.3.0] - 2026-12-16

### Added

- v6.1 and v6.1-wild models: clearer sound, crisper vocals and closer adherence to detailed prompts.
- Add Vocals: keep a track's music and have new vocals sung over it, with your style and optional lyrics.
- Max Mode in Advanced create and the Cover, Extend, Replace Section, Add Instrumental and Add Vocals dialogs, for steadier vocals and style at double the credits.
- MIDI download, built for free from a song's stems.
- Help answers for Max Mode, Add Vocals and MIDI.

### Changed

- Default host ports are now 7341 (app), 7342 (storage) and 7343 (storage console), so TuneO no longer clashes with other local apps. Open TuneO at http://localhost:7341, or set `WEB_PORT`, `RUSTFS_PORT` and `RUSTFS_CONSOLE_PORT` in `.env` to keep the old ports.
- The model picker lists the newest models first.
- Songs from Add Instrumental are tagged "With Music" (was "Vocal"); existing songs are relabelled on start.
- Dependency updates, including Next.js 16.4.6 and React 19.3.1.

## [0.2.0] - 2026-10-19

### Added

- Audio added on the Create page is saved to the library and can be reused from "Your uploads".
- Audio influence control for Advanced covers.
- Gradient thumbnails for uploaded audio.

### Changed

- Uploads are sent to KIE again automatically once its 24 hour copy has expired.
- Clearer wording on how attached audio is used in Simple mode, Keep my vocal and the Cover dialog.

### Fixed

- The magic wand no longer adds vocals to the prompt when Instrumental is on.

## [0.1.0] - 2026-10-18

First public release.

### Added

- Create songs in Simple and Advanced modes with the v6, v6-wild and v6-mini models.
- AI lyric writer that produces arranged lyrics with section tags, delivery cues and ad-libs, plus title and style suggestions.
- Magic wand that rewrites a short idea into a compact, genre-first prompt.
- Style boost, vocal gender, weirdness, style influence, variety and duration controls.
- Remix tools: cover, extend, replace section, add instrumental and reuse prompt, for generated and uploaded audio.
- Custom voices (record or upload, verification phrase) and voices from a song, with a voice influence control and previews.
- Library with search, filters, sorting, play counts, cover art gallery, history and trash.
- Persistent player with queue, shuffle, repeat and synced karaoke lyrics.
- Downloads: tagged MP3 (title, artist, album, lyrics, cover art), WAV, stems, music video and cover art.
- Credits page with balance, spend per action and an activity log from KIE's charge records.
- Background worker that completes generations without an open browser and archives all media to RustFS.
- Docker Compose setup with web, worker and RustFS services, bound to localhost by default.
- Sidebar notice when a newer TuneO release is available on GitHub.

[0.3.1]: https://github.com/YAV-AI/TuneO/releases/tag/v0.3.1
[0.3.0]: https://github.com/YAV-AI/TuneO/releases/tag/v0.3.0
[0.2.0]: https://github.com/YAV-AI/TuneO/releases/tag/v0.2.0
[0.1.0]: https://github.com/YAV-AI/TuneO/releases/tag/v0.1.0
