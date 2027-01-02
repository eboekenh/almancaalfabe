# DeutschABC

An interactive German alphabet for Turkish speakers, with pronunciation, sound rules and exercises. The interface is available in Turkish and German. The meanings of the words stay in Turkish.

**Live demo:** https://almancaalfabe.netlify.app

## Why

Turkish and German share most letters but not the sounds. DeutschABC explains each German sound through one that Turkish speakers already know.

## Features

- 30 letter cards, including Ä, Ö, Ü and ß, each with an example word and a built-in German voice
- Rules for letter groups such as EI, IE, SCH, SP and ST
- Four exercises: listening quiz, missing letter, matching and memory
- XP, badges and a list of learned letters
- Dark and light theme, adjustable speech speed

## Limits

- Progress is stored in one browser (`localStorage`).

## Feedback and fix

- **Feedback:** On another person's device the German words were read with an English voice. On mine they sounded German.
- **Cause:** The app had no voice of its own. It asked the device to speak, so the result depended on the voices installed there. Without a German voice the device uses its default voice.
- **Fix:** First the app showed a message instead of using an English voice. The German voice is now part of the app as audio files, so all letters and words sound the same on every device. Nobody has to install anything.

## Voice

The files in `audio/` were generated with [Piper](https://github.com/OHF-Voice/piper1-gpl) and the German voice [Thorsten](https://github.com/thorstenMueller/Thorsten-Voice) (CC0). `audio/list.js` connects each text to its file.

## Tests

```bash
node --test tests/*.test.js
```

## Run it locally

```bash
python3 -m http.server 8000
```

Open http://127.0.0.1:8000. The app is in `index.html`, the voice in `german-voice.js` and `audio/`.
