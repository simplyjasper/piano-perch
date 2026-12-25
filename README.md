# Piano Perch

**Play the note, land the bird.** A piano game for young beginners, aged about 5 to 8. It listens while a child plays a real piano, and waits for every right note.

![Three little birds perched on music notes above piano keys](img/share.png)

- **Falling notes:** 29 songs and warm-ups drop towards the keys, from three-note tunes to carols. The song can wait for each note, keep a steady beat, or play itself first
- **Read music:** 8 levels and 42 songs in treble and bass clef, from crotchets, minims and semibreves up to quavers, dotted notes, sharps and flats
- **Your piano or the screen's:** play a real piano, heard through the microphone, with the screen keys hidden. Or use the keys on the screen, or both
- **Hands ready:** before each song it shows which finger goes on which key, and the child tries each one. Finger numbers stay on the notes
- **Life-size keys** that can be matched to your own piano
- **One hand or two:** every song shows which hands it needs, and the library can show only one-hand or two-hand songs
- **Made for each child:** their name, their own colour of bird and a starting level. Siblings keep separate stars on one device
- **Add your own songs** by typing the notes
- No sign-up, no ads, no tracking. Sound is checked on the device and never recorded or sent

## Use it

Open the site, type your child's name, choose a bird and press **Play**. Allow the microphone when asked.
On an iPad, stand it on the music stand and use Safari. Tap **Share**, then **Add to Home Screen**, to open it like an app.

To match the keys to your piano, open settings (top right) and move **Key size** until the sample is as wide as a real white key.

## Host it on GitHub Pages

1. In this repository go to **Settings → Pages**.
2. Under *Build and deployment*, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
3. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

No build step is needed. The microphone only works on a secure (`https://`) address, which GitHub Pages provides.

## Good to know

- It follows one note at a time, so not chords or two hands together yet.
- It checks which key is played, not how long it is held.
- Loud singing on the right note can count as playing it.
- Names, stars and songs are kept in the browser on that device. They don't move between devices, and clearing the browser's website data removes them.

## Project layout

| Path | What it is |
| --- | --- |
| `index.html` | Home page, the two games and the dialogs |
| `css/app.css` | All styles |
| `js/listener.js` | Turns microphone sound into piano notes |
| `js/core.js` | Players, saving, sound, microphone, keyboard and the bird |
| `js/hands.js` | Finger numbers, and the step that shows where hands go |
| `js/falling.js` | Falling notes, and its songs |
| `js/library.js` | The song library: sets, cards, and the one-hand or two-hands filter |
| `js/reading.js` | Read music, and its levels and tunes |
| `js/app.js` | Home page, navigation, player and settings dialogs |
| `fonts/` | Fredoka and Nunito, with the licences for these and for Bravura |
| `img/` | Icons and pictures |

## Copyright

© 2027 Jasper Ang. All rights reserved.
The code, artwork and levels are original works. Please don't copy, redistribute or sell them without permission.
The hand picture was made with Canva's image generator.
The songs are traditional or out of copyright. The typefaces Fredoka and Nunito, and the music symbols from Bravura, are used under the SIL Open Font License 1.1 (see `fonts/`).
