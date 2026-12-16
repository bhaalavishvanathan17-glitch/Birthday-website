# Luxury Emerald & Gold Birthday Surprise Website

An interactive, animated birthday celebration website crafted with a deep forest-black, emerald green, and warm metallic gold theme.

## Project Structure

- `index.html` — Semantic layout for the header, hero celebration stage, bento cards, footer, and interactive modals.
- `styles.css` — Emerald/gold lighting, satin ribbon banners, 3D envelope seal, spinning vinyl record, flickering candle halos, and responsive layouts for desktop, tablet, and mobile.
- `src/config.js` — Single personalization configuration object (`BIRTHDAY_CONFIG`) for recipient name, target countdown date/time, greetings, birthday letter, music path, memories, and surprise wishes.
- `src/countdown.js` — Live per-second countdown timer (`Days`, `Hours`, `Minutes`, `Seconds`).
- `src/audio.js` — Synchronized top-right music button and vinyl music player (`assets/birthday-music.wav`, or replace with `assets/birthday-music.mp3`).
- `src/particles.js` — Ambient floating golden sparkles and confetti canvas.
- `src/fireworks.js` — Live canvas fireworks in the *Let's Celebrate!* card and surprise modal confetti/heart burst.
- `src/modals.js` — Interactive Surprise Reveal modal, Love Letter modal, and Memories Lightbox.
- `src/app.js` — Configuration binding, Polaroid rendering, navigation, and subtle mouse parallax.
- `assets/` — Custom transparent PNG illustrations (`cake.png`, `balloons.png`, `clock.png`, `giftbox.png`, `roses.png`), Polaroid memories (`memory-1.svg`, `memory-2.svg`, `memory-3.jpg`), and `birthday-music.wav`.

## Customization

Open `src/config.js` and edit `BIRTHDAY_CONFIG`:
- Update `birthdayDate` (`YYYY-MM-DDTHH:mm:ss`) to set the live countdown target.
- Edit `mainHeadingLine1`, `mainHeadingLine2`, `subtitle`, `letterParagraphs`, `memories`, and `surpriseModalMessage`.
- Point `musicPath` to your own `.mp3` or `.wav` file inside `assets/`.

## Run Locally

```bash
python3 -m http.server 3000 --bind 127.0.0.1
```

Then open `http://localhost:3000/` in your browser.
