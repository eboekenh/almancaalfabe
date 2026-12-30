# DeutschABC

An interactive German alphabet for Turkish speakers, with pronunciation, sound rules and exercises. The interface is available in Turkish and German. The meanings of the words stay in Turkish.

**Live demo:** https://almancaalfabe.netlify.app

## Why

Turkish and German share most letters but not the sounds. DeutschABC explains each German sound through one that Turkish speakers already know.

## Features

- 30 letter cards, including Ä, Ö, Ü and ß, each with an example word and audio
- Rules for letter groups such as EI, IE, SCH, SP and ST
- Four exercises: listening quiz, missing letter, matching and memory
- XP, badges and a list of learned letters
- Dark and light theme, adjustable speech speed

## Limits

- Audio uses the voice of the browser, so it sounds different from device to device. If the device lists voices but no German one, the app shows a message instead of playing an English voice.
- Progress is stored in one browser (`localStorage`).
- There are no automated tests in this repository yet.

## Run it locally

```bash
python3 -m http.server 8000
```

Open http://127.0.0.1:8000. Everything is in `index.html`: HTML, JavaScript and libraries from a CDN.
