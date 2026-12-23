# Jingle Bells, after hours

Traditional 16-bar chorus (public domain), original Toolglass reharmonisation by Pip at Matthew's direction. 136 BPM, straight 4/4, no drums. The original melody stays in place over progressively extended chords and passing diminished/secondary-dominant harmony, then deliberately more atonal final bars. The last measure groups a twelve-note pitch-class row across three piano attacks, then sounds all twelve chromatic pitch classes beneath the original final melody note. Serial-inspired, not a strict twelve-tone composition. Electric keys, finger-pluck bass, and organ. One short recording, not a loop.

Rendered using SIMON Baby Sound at commit `97940851e41d95d380c350f68196e0b6664bdaec` (379 synth events; zero clipped samples; 32 kHz; 29.12 sec PCM). Build SIMON, then use `node editorial/music/jingle-bells-2026.mjs /path/to/simon/dist /tmp/toolglass-jingle-bells.wav`. Encode with FFmpeg: `ffmpeg -i /tmp/toolglass-jingle-bells.wav -af 'volume=-8dB,afade=t=out:st=28.2:d=0.8' -codec:a libmp3lame -b:a 48k public/sound/christmas/jingle-bells-2026.mp3`.

The front-page player is active 24–26 December 2026 UTC only; it attempts playback once per session and offers a clearly labelled manual control when the browser blocks autoplay. Readers can stop or replay the recording; it does not follow them into articles.
