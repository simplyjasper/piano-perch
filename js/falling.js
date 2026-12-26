// Piano Perch: Falling notes. Songs drop down the strings to the keyboard.
// © 2027 Jasper Ang. All rights reserved.
{
const $ = i => document.getElementById('s-' + i) || document.getElementById(i), store = kidStore('songs');
/* ---------- songs: all traditional or long out of copyright ---------- */
const jb = 'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 ';
const ode = 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 ', odeEnd = ode + 'D4:1.5 C4:.5 C4:2 ';
const sn = 'G4:1.5 A4:.5 G4 E4:3 ', sn2 = 'A4:2 A4 C5:1.5 B4:.5 A4 ' + sn;
const el = 'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4 r:.5 C4:.5 E4:.5 A4:.5 B4 r:.5 E4:.5 ', elA = el + 'G#4:.5 B4:.5 C5 r:.5 E4:.5 ';
const mi = 'D5 G4:.5 A4:.5 B4:.5 C5:.5 D5 G4 G4 E5 C5:.5 D5:.5 E5:.5 F#5:.5 G5 G4 G4 C5 D5:.5 C5:.5 B4:.5 A4:.5 B4 C5:.5 B4:.5 A4:.5 G4:.5 ';
const auP = 'C4 C4 C4 D4 E4:2 D4:2 C4 E4 D4 D4 C4:4 ';
const BUILT = [
  { g: 'Start here', id: 'three', name: 'Three little notes', pic: 'hand', bpm: 80, bar: 4, txt: 'C4 C4 D4 D4 E4:2 E4:2 D4 D4 C4 C4 D4:4 C4 D4 E4 D4 C4:2 E4:2 D4 D4 C4:2 C4:4' },
  { id: 'rain', name: 'Rain, Rain, Go Away', pic: 'rain', bpm: 90, bar: 4, txt: 'G4:2 E4:2 G4 G4 E4:2 G4 G4 E4 A4 G4 G4 E4:2 G4:2 E4:2 G4 G4 E4:2 G4 G4 E4 A4 G4 G4 E4:2' },
  { id: 'buns', name: 'Hot Cross Buns', pic: 'bun', bpm: 90, bar: 4, txt: 'E4 D4 C4:2 E4 D4 C4:2 C4:.5 C4:.5 C4:.5 C4:.5 D4:.5 D4:.5 D4:.5 D4:.5 E4 D4 C4:2' },
  { id: 'mary', name: 'Mary Had a Little Lamb', pic: 'lamb', bpm: 100, bar: 4, txt: 'E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4' },
  { id: 'pets', name: 'Mary’s Lamb, two hands', pic: 'lamb', bpm: 100, bar: 4, say: 'Left hand first, then right hand. Fingers 2, 3 and 4.', hands: { R: 59, L: 53 }, txt: 'E3 D3 C3 D3 E3 E3 E3:2 D3 D3 D3:2 E3 E3 E3:2 E4 D4 C4 D4 E4 E4 E4:2 D4 D4 E4 D4 C4:2 C4:2 E3 D3 C3 D3 E3 E3 E3:2 D3 D3 D3:2 E3 E3 E3:2 E4 D4 C4 D4 E4 E4 E4:2 D4 D4 E4 D4 C4:2 C4:2' },
  { id: 'march', name: 'Marching Feet', pic: 'shoe', bpm: 100, bar: 4, say: 'Left hand first, then right hand. Five fingers, C to G.', txt: 'C3 E3 G3 E3 F3 D3 G3:2 C3 E3 G3 E3 D3 F3 E3:2 G4 E4 C4 E4 F4 F4 D4:2 G4 E4 C4 E4 D4 G4 C4:2' },
  { id: 'echo', name: 'Echo Mountain', pic: 'hill', bpm: 90, bar: 4, say: 'Right hand calls, left hand echoes. Five fingers, C to G.', txt: 'E4 G4 E4:2 E3 G3 E3:2 D4 F4 D4:2 D3 F3 D3:2 C4 E4 G4 F4 C3 E3 G3 F3 E4 D4 C4:2 E3 D3 C3:2' },
  { id: 'rhody', name: 'Go Tell Aunt Rhody', pic: 'goose', bpm: 120, bar: 4, txt: 'E4:2 E4 D4 C4:2 C4:2 D4:2 D4:2 F4:2 E4 D4 G4:2 G4 F4 E4:2 E4:2 D4 C4 D4 E4 C4:4' },
  { id: 'five', name: 'Five-finger walk', pic: 'shoe', bpm: 80, bar: 4, txt: 'C4 D4 E4 F4 G4 F4 E4 D4 C4 E4 G4 E4 C4:4 C4 E4 D4 F4 E4 G4 F4 D4 C4 E4 G4 E4 C4:4' },
  { id: 'drill', name: 'Surprise notes', pic: 'gift', bpm: 70, bar: 4, txt: '' },
  { g: 'Next', id: 'lightly', name: 'Lightly Row', pic: 'boat', bpm: 104, bar: 4, txt: 'G4 E4 E4:2 F4 D4 D4:2 C4 D4 E4 F4 G4 G4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4 D4 D4 D4 D4 D4 E4 F4:2 E4 E4 E4 E4 E4 F4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4' },
  { id: 'clair', name: 'Au clair de la lune', pic: 'moon', bpm: 100, bar: 4, txt: auP + auP + 'D4 D4 D4 D4 A3:2 A3:2 D4 C4 B3 A3 G3:4 ' + auP },
  { id: 'canon', name: 'Canon, easy', pic: 'leaf', bpm: 100, bar: 4, say: 'By Pachelbel. Right hand starts, left hand takes over. All white keys.', txt: 'E4:2 D4:2 C4:2 B3:2 A3:2 G3:2 A3:2 B3:2 C4:2 B3:2 A3:2 G3:2 F3:2 E3:2 F3:2 G3:2 C4 E4 G4 F4 E4 C4 E4 D4 C4 A3 C4 G4 F4 A4 G4 F4 E4 C4 D4 B3 C4 A3 B3 G3 A3 F3 G3 E3 F3 A3 G3 B3 E4:2 D4:2 C4:2 B3:2 A3:2 G3:2 A3:2 B3:2 C4:4' },
  { id: 'mac', name: 'Old MacDonald', pic: 'barn', bpm: 112, bar: 4, txt: 'F4 F4 F4 C4 D4 D4 C4:2 A4 A4 G4 G4 F4:3 C4 F4 F4 F4 C4 D4 D4 C4:2 A4 A4 G4 G4 F4:3 C4:.5 C4:.5 F4 F4 F4 C4:.5 C4:.5 F4 F4 F4:2 F4:.5 F4:.5 F4 F4:.5 F4:.5 F4 F4:.5 F4:.5 F4:.5 F4:.5 F4 F4 F4 F4 F4 C4 D4 D4 C4:2 A4 A4 G4 G4 F4:4' },
  { id: 'oldman', name: 'This Old Man', pic: 'dog', bpm: 104, bar: 4, txt: 'G4 E4 G4:2 G4 E4 G4:2 A4 G4 F4 E4 D4 E4 F4 E4:.5 F4:.5 G4 C4 C4:.5 C4:.5 C4 C4:.5 D4:.5 E4:.5 F4:.5 G4:2 G4 D4 D4 F4 E4 D4 C4:2' },
  { id: 'twinkle', name: 'Twinkle, Twinkle', pic: 'star', bpm: 96, bar: 4, txt: 'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2' },
  { id: 'london', name: 'London Bridge', pic: 'bridge', bpm: 108, bar: 4, txt: 'G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4 E4 F4:2 E4 F4 G4:2 G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4:2 G4:2 E4 C4:3' },
  { id: 'jacques', name: 'Frère Jacques', pic: 'bell', bpm: 100, bar: 4, txt: 'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2' },
  { id: 'row', name: 'Row Your Boat', pic: 'boat', bpm: 160, bar: 3, txt: 'C4:3 C4:3 C4:2 D4 E4:3 E4:2 D4 E4:2 F4 G4:6 C5 C5 C5 G4 G4 G4 E4 E4 E4 C4 C4 C4 G4:2 F4 E4:2 D4 C4:6' },
  { id: 'ode', name: 'Ode to Joy', pic: 'sun', bpm: 108, bar: 4, txt: ode + 'E4:1.5 D4:.5 D4:2 ' + odeEnd + 'D4 D4 E4 C4 D4 E4:.5 F4:.5 E4 C4 D4 E4:.5 F4:.5 E4 D4 C4 D4 G3:2 ' + odeEnd },
  { id: 'bday', name: 'Happy Birthday', pic: 'cake', bpm: 96, bar: 3, pick: 1, txt: 'C4:.5 C4:.5 D4 C4 F4 E4:2 C4:.5 C4:.5 D4 C4 G4 F4:2 C4:.5 C4:.5 C5 A4 F4 E4 D4 Bb4:.5 Bb4:.5 A4 F4 G4 F4:2' },
  { g: 'Christmas', id: 'nick', name: 'Jolly Old Saint Nicholas', pic: 'hat', bpm: 112, bar: 4, txt: 'E4 E4 E4 E4 D4 D4 D4:2 C4 C4 C4 C4 E4:4 A3 A3 A3 A3 G3 G3 C4:2 D4 C4 D4 E4 D4:4 E4 E4 E4 E4 D4 D4 D4:2 C4 C4 C4 C4 E4:4 A3 A3 A3 A3 G3 G3 C4:2 D4 C4 D4 E4 C4:4' },
  { id: 'jingle', name: 'Jingle Bells', pic: 'bell', bpm: 120, bar: 4, txt: 'G3 E4 D4 C4 G3:3 G3:.5 G3:.5 G3 E4 D4 C4 A3:4 A3 F4 E4 D4 B3:4 G4 G4 F4 D4 E4:4 G3 E4 D4 C4 G3:4 G3 E4 D4 C4 A3:3 A3 A3 F4 E4 D4 G4 G4 G4 G4 A4 G4 F4 D4 C4:2 G4:2 ' + jb + 'E4 D4 D4 E4 D4:2 G4:2 ' + jb + 'G4 G4 F4 D4 C4:4' },
  { id: 'wen', name: 'Good King Wenceslas', pic: 'crown', bpm: 116, bar: 4, txt: 'C4 C4 C4 D4 C4 C4 G3:2 A3 G3 A3 B3 C4:2 C4:2 C4 C4 C4 D4 C4 C4 G3:2 A3 G3 A3 B3 C4:2 C4:2 G4 F4 E4 D4 E4 D4 C4:2 A3 G3 A3 B3 C4:2 C4:2 G3 G3 A3 B3 C4 C4 D4:2 G4 F4 E4 D4 C4:2 F4:2 C4:4' },
  { id: 'wish', name: 'We Wish You a Merry Christmas', pic: 'tree', bpm: 116, bar: 3, pick: 1, txt: 'C4 F4 F4:.5 G4:.5 F4:.5 E4:.5 D4 D4 D4 G4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 A4 A4:.5 Bb4:.5 A4:.5 G4:.5 F4 D4 C4:.5 C4:.5 D4 G4 E4 F4:2 C4 F4 F4 F4 E4:2 E4 F4 E4 D4 C4:2 G4 A4 G4 F4 C5 C4 C4:.5 C4:.5 D4 G4 E4 F4:2 C4 F4 F4:.5 G4:.5 F4:.5 E4:.5 D4 D4 D4 G4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 A4 A4:.5 Bb4:.5 A4:.5 G4:.5 F4 D4 C4:.5 C4:.5 D4 G4 E4 F4:2' },
  { id: 'silent', name: 'Silent Night', pic: 'moon', bpm: 84, bar: 3, txt: sn + sn + 'D5:2 D5 B4:3 C5:2 C5 G4:3 ' + sn2 + sn2 + 'D5:2 D5 F5:1.5 D5:.5 B4 C5:3 E5:3 C5 G4 E4 G4:1.5 F4:.5 D4 C4:3' },
  { id: 'joy', name: 'Joy to the World', pic: 'bell', bpm: 116, bar: 4, txt: 'C5:2 B4:1.5 A4:.5 G4:3 F4 E4:2 D4:2 C4:3 G4 A4:3 A4 B4:3 B4 C5:3 C5 C5 B4 A4 G4 G4:1.5 F4:.5 E4 C5 C5 B4 A4 G4 G4:1.5 F4:.5 E4 E4 E4 E4 E4 E4:.5 F4:.5 G4:3 F4:.5 E4:.5 D4 D4 D4 D4:.5 E4:.5 F4:3 E4:.5 D4:.5 C4 C5:2 A4 G4:1.5 F4:.5 E4 F4 E4:2 D4:2 C4:4' },
  { id: 'deck', name: 'Deck the Halls', pic: 'holly', bpm: 116, bar: 4, txt: 'G4:1.5 F4:.5 E4 D4 C4 D4 E4 C4 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4 B3 C4:2 G4:1.5 F4:.5 E4 D4 C4 D4 E4 C4 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4 B3 C4:2 D4:1.5 E4:.5 F4 D4 E4:1.5 F4:.5 G4 D4 E4:.5 F#4:.5 G4 A4:.5 B4:.5 C5 B4 A4 G4:2 G4:1.5 F4:.5 E4 D4 C4 D4 E4 C4 A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4 D4 C4:2' },
  { id: 'manger', name: 'Away in a Manger', pic: 'star', bpm: 92, bar: 3, pick: 1, txt: 'C5 C5 Bb4 A4 A4:1.5 G4:.5 F4 F4 E4 D4 C4:2 C4 C4 D4 C4 C4 G4 E4 D4 C4 F4 A4:2 C5 C5 Bb4 A4 A4:1.5 G4:.5 F4 F4 E4 D4 C4:2 C4 Bb4:1.5 A4:.5 G4 A4 G4 F4 G4 D4 E4 F4:2' },
  { id: 'xtree', name: 'O Christmas Tree', pic: 'tree', bpm: 92, bar: 3, pick: 1, txt: 'C4 F4:.5 F4:.5 F4 G4 A4:.5 A4:.5 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4 E4 G4 F4 C4 F4:.5 F4:.5 F4 G4 A4:.5 A4:.5 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4 E4 G4 F4 C5:.5 C5:.5 A4 D5:1.5 C5:.5 C5:.5 Bb4:.5 Bb4 Bb4:.5 Bb4:.5 G4 C5:1.5 Bb4:.5 Bb4:.5 A4:.5 A4 C4 F4:.5 F4:.5 F4 G4 A4:.5 A4:.5 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4 E4 G4 F4' },
  { id: 'noel', name: 'The First Noel', pic: 'star', bpm: 96, bar: 3, pick: 1, txt: 'E4:.5 D4:.5 C4:1.5 D4:.5 E4:.5 F4:.5 G4:2 A4:.5 B4:.5 C5 B4 A4 G4:2 A4:.5 B4:.5 C5 B4 A4 G4 A4 B4 C5 G4 F4 E4:2 E4:.5 D4:.5 C4:1.5 D4:.5 E4:.5 F4:.5 G4:2 A4:.5 B4:.5 C5 B4 A4 G4:2 A4:.5 B4:.5 C5 B4 A4 G4 A4 B4 C5 G4 F4 E4:2 E4:.5 D4:.5 C4:1.5 D4:.5 E4:.5 F4:.5 G4:2 C5:.5 B4:.5 A4:2 A4 G4:3 C5 B4 A4 G4 A4 B4 C5 G4 F4 E4:2' },
  { id: 'faithful', name: 'O Come, All Ye Faithful', pic: 'candle', bpm: 104, bar: 4, pick: 1, txt: 'F4 F4:2 C4 F4 G4:2 C4:2 A4 G4 A4 Bb4 A4:2 G4 F4 F4:2 E4 D4 E4 F4 G4 A4 E4:2 D4:1.5 C4:.5 C4:4 C5:2 Bb4 A4 Bb4:2 A4:2 G4 A4 F4 G4 E4:1.5 D4:.5 C4 F4 F4 E4 F4 G4 F4:2 C4 A4 A4 G4 A4 Bb4 A4:2 G4 A4 Bb4 A4 G4 F4 E4:2 F4 Bb4 A4:2 G4:1.5 F4:.5 F4:3' },
  { id: 'hark', name: 'Hark! The Herald Angels Sing', pic: 'note', bpm: 108, bar: 4, txt: 'C4 F4 F4:1.5 E4:.5 F4 A4 A4 G4 C5 C5 C5:1.5 Bb4:.5 A4 G4 A4:2 C4 F4 F4:1.5 E4:.5 F4 A4 A4 G4 C5 G4 G4:1.5 E4:.5 E4 D4 C4:2 C5 C5 C5 F4 Bb4 A4 A4 G4 C5 C5 C5 F4 Bb4 A4 A4 G4 D5 D5 D5 C5 Bb4 A4 Bb4:2 G4 A4:.5 Bb4:.5 C5:1.5 F4:.5 F4 G4 A4:2 D5:1.5 D5:.5 D5 C5 Bb4 A4 Bb4:2 G4 A4:.5 Bb4:.5 C5:1.5 F4:.5 F4 G4 F4:2' },
  { id: 'angels', name: 'Angels We Have Heard on High', pic: 'bell', bpm: 108, bar: 4, txt: 'A4 A4 A4 C5 C5:1.5 Bb4:.5 A4:2 A4 G4 A4 C5 A4:1.5 G4:.5 F4:2 A4 A4 A4 C5 C5:1.5 Bb4:.5 A4:2 A4 G4 A4 C5 A4:1.5 G4:.5 F4:2 C5:2 D5:.5 C5:.5 Bb4:.5 A4:.5 Bb4:2 C5:.5 Bb4:.5 A4:.5 G4:.5 A4:2 Bb4:.5 A4:.5 G4:.5 F4:.5 G4:1.5 C4:.5 C4:2 F4 G4 A4 Bb4 A4:2 G4:2 C5:2 D5:.5 C5:.5 Bb4:.5 A4:.5 Bb4:2 C5:.5 Bb4:.5 A4:.5 G4:.5 A4:2 Bb4:.5 A4:.5 G4:.5 F4:.5 G4:1.5 C4:.5 C4:2 F4 G4 A4 Bb4 A4:2 G4:2 F4:4' },
  { id: 'godrest', name: 'God Rest Ye Merry, Gentlemen', pic: 'candle', bpm: 116, bar: 4, pick: 1, txt: 'E4 E4 B4 B4 A4 G4 F#4 E4 D4 E4 F#4 G4 A4 B4:3 E4 E4 B4 B4 A4 G4 F#4 E4 D4 E4 F#4 G4 A4 B4:3 B4 C5 A4 B4 C5 D5 E5 B4 A4 G4 E4 F#4 G4 A4:2 G4 A4 B4:2 C5 B4 B4 A4 G4 F#4 E4:2 G4:.5 F#4:.5 E4 A4:2 G4 A4 B4 C5 D5 E5 B4 A4 G4 F#4 E4:3' },
  { id: 'kings', name: 'We Three Kings', pic: 'crown', bpm: 138, bar: 3, txt: 'B4:2 A4 G4:2 E4 F#4 G4 F#4 E4:3 B4:2 A4 G4:2 E4 F#4 G4 F#4 E4:3 G4:2 G4 A4:2 A4 B4:2 B4 D5 C5 B4 A4 B4 A4 G4:2 F#4 E4:3 F#4:2 A4 G4:2 G4 G4:2 D4 G4:2 E4 G4:3 G4:2 G4 G4:2 D4 G4:2 E4 G4:3 G4:2 G4 A4:2 B4 C5:2 B4 A4:2 B4 G4:2 G4 G4:2 D4 G4:2 E4 G4:3' },
  { g: 'Chinese New Year', id: 'lantern', name: 'Lantern Walk', pic: 'lantern', bpm: 88, bar: 4, say: 'Slow and gentle, like carrying a lantern. Right hand only.', txt: 'C4:2 E4:2 G4:2 A4:2 G4 E4 D4 C4 D4:4 C4:2 E4:2 G4:2 A4:2 G4 E4 D4 E4 C4:4 A4:2 G4:2 E4 G4 E4:2 D4 E4 G4 E4 D4:4 C4:2 E4:2 G4:2 A4:2 G4 E4 D4 E4 C4:4' },
  { id: 'packet', name: 'Red Packets', pic: 'packet', bpm: 96, bar: 4, say: 'All for the left hand. Five fingers, C to G.', hands: { L: 55 }, txt: 'E3 E3 G3:2 D3 D3 E3:2 C3 D3 E3 G3 D3:4 E3 E3 G3:2 D3 D3 E3:2 C3 E3 D3 D3 C3:4 G3 G3 E3:2 G3 G3 E3:2 D3 D3 E3 G3 D3:4 E3 E3 G3:2 D3 D3 E3:2 C3 E3 D3 D3 C3:4' },
  { id: 'lion', name: 'Lion Dance', pic: 'lion', bpm: 108, bar: 4, say: 'The left hand is the drum. The right hand is the lion.', hands: { R: 60, L: 55 }, txt: 'C3 C3 G3:2 G4 E4 G4:2 C3 C3 G3:2 D4 E4 D4:2 C3 C3 G3:2 G4 E4 G4:2 D3 D3 E3 D3 C3:4 C3 D3 E3 G3 C4 D4 E4 G4 G3 E3 D3 C3 G4 E4 D4 C4 C3 C3 G3:2 G4 E4 G4:2 D4 D4 E4 D4 C4:2 C4:2' },
  { id: 'xinnian', name: 'Xin Nian Hao 新年好', pic: 'sun', bpm: 104, bar: 3, say: 'Happy New Year! The tune is an old folk song, Clementine.', txt: 'C4:.5 C4:.5 C4 G3 E4:.5 E4:.5 E4 C4 C4:.5 E4:.5 G4 G4 F4:.5 E4:.5 D4:2 D4:.5 E4:.5 F4 F4 E4:.5 D4:.5 E4 C4 C4:.5 E4:.5 D4 G3 B3:.5 D4:.5 C4:2 C4:.5 C4:.5 C4 G3 E4:.5 E4:.5 E4 C4 C4:.5 E4:.5 G4 G4 F4:.5 E4:.5 D4:2 D4:.5 E4:.5 F4 F4 E4:.5 D4:.5 E4 C4 C4:.5 E4:.5 D4 G3 B3:.5 D4:.5 C4:2' },
  { id: 'fengyang', name: 'Fengyang Flower Drum 凤阳花鼓', pic: 'drum', bpm: 100, bar: 4, say: 'A folk song from Anhui about a gong and a drum.', txt: 'G4 E4:.5 D4:.5 E4:.5 G4:1.5 E4:.5 G4:.5 A4:.5 C5:.5 G4:2 G4 G4:.5 C5 A4:.5 G4:.5 E4:.5 D4:.5 G4:.5 E4:.5 D4:.5 C4:2 C4 C4 A3:.5 G4 E4:.5 D4:.5 D4:.5 D4:.5 E4:.5 G4:2 G4 G4:.5 C5 A4:.5 G4:.5 E4:.5 D4:.5 G4:.5 E4:.5 D4:.5 C4:2 G4 E4:.5 D4:.5 C4:.5 D4:.5 E4:.5 G4:.5 D4:.5 C4:.5 A3:.5 D4:.5 C4:2 G4 E4:.5 D4:.5 C4:.5 A3:.5 C4 G4 E4:.5 D4:.5 C4:.5 A3:.5 C4 G4 E4:.5 r:.5 G4 E4:.5 r:.5 G4:.5 C4:.5 G4:.5 C4:.5 C4:.5 A3:.5 C4 C4:.5 C4:.5 C4:.5 A3:.5 C4:2' },
  { id: 'molihua', name: 'Jasmine Flower 茉莉花', pic: 'flower', bpm: 84, bar: 4, say: 'A folk song from the south of China.', txt: 'E4 E4:.5 G4:.5 A4:.5 C5:.5 C5:.5 A4:.5 G4 G4:.5 A4:.5 G4:2 E4 E4:.5 G4:.5 A4:.5 C5:.5 C5:.5 A4:.5 G4 G4:.5 A4:.5 G4:2 G4 G4 G4 E4:.5 G4:.5 A4 A4 G4:2 E4 D4:.5 E4:.5 G4 E4:.5 D4:.5 C4 C4:.5 D4:.5 C4:2 E4:.5 D4:.5 C4:.5 E4:.5 D4:1.5 E4:.5 G4 A4:.5 C5:.5 G4:2 D4 E4:.5 G4:.5 D4:.5 E4:.5 C4:.5 A3:.5 G3:2 A3 C4 D4:1.5 E4:.5 C4:.5 D4:.5 C4:.5 A3:.5 G3:4' },
  { g: 'For when you’re bigger', id: 'canond', name: 'Canon in D', pic: 'leaf', bpm: 100, bar: 4, say: 'By Pachelbel, in its own key. Starts on a black key, F♯.', txt: 'F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2 D5:2 C#5:2 B4:2 A4:2 G4:2 F#4:2 G4:2 E4:2 D5 F#5 A5 G5 F#5 D5 F#5 E5 D5 B4 D5 A5 G5 B5 A5 G5 F#5 D5 E5 C#5 D5 F#5 A5 A4 B4 G4 A4 F#4 D4 D5 D5 C#5 A5 F#5:.5 G5:.5 A5 F#5:.5 G5:.5 A5:.5 A4:.5 B4:.5 C#5:.5 D5:.5 E5:.5 F#5:.5 G5:.5 F#5 D5:.5 E5:.5 F#5 F#4:.5 G4:.5 A4:.5 B4:.5 A4:.5 G4:.5 A4:.5 F#4:.5 G4:.5 A4:.5 G4 B4:.5 A4:.5 G4 F#4:.5 E4:.5 F#4:.5 E4:.5 D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 B4:.5 G4 B4:.5 A4:.5 B4 C#5:.5 D5:.5 A4:.5 B4:.5 C#5:.5 D5:.5 E5:.5 F#5:.5 G5:.5 A5:.5 F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2 D5:4' },
  { id: 'minuet', free: 1, name: 'Minuet in G', pic: 'note', bpm: 104, bar: 3, txt: mi + 'F#4 G4:.5 A4:.5 B4:.5 G4:.5 A4:3 ' + mi + 'A4 B4:.5 A4:.5 G4:.5 F#4:.5 G4:3 B5 G5:.5 A5:.5 B5:.5 G5:.5 A5 D5:.5 E5:.5 F#5:.5 D5:.5 G5 E5:.5 F#5:.5 G5:.5 D5:.5 C#5 B4:.5 C#5:.5 A4 A4:.5 B4:.5 C#5:.5 D5:.5 E5:.5 F#5:.5 G5 F#5 E5 F#5 A4 C#5 D5:3 D5 G4:.5 F#4:.5 G4 E5 G4:.5 F#4:.5 G4 D5 C5 B4 A4:.5 G4:.5 F#4:.5 G4:.5 A4 D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 B4:.5 C5 B4 A4 B4:.5 D5:.5 G4 F#4 G4:3' },
  { id: 'elise', free: 1, name: 'Für Elise', pic: 'note', bpm: 112, bar: 3, pick: 1, txt: elA + el + 'C5:.5 B4:.5 A4 r:.5 B4:.5 C5:.5 D5:.5 E5:1.5 G4:.5 F5:.5 E5:.5 D5:1.5 F4:.5 E5:.5 D5:.5 C5:1.5 E4:.5 D5:.5 C5:.5 B4 r:.5 E4:.5 ' + elA + el + 'C5:.5 B4:.5 A4:3' }
];
function drill() { let i = 2, s = []; for (let k = 0; k < 16; k++) { let j; do j = clamp(i + Math.floor(Math.random() * 5) - 2, 0, 4); while (j === i); i = j; s.push('CDEFG'[i] + '4') } return s.join(' ') }
function parse(txt) {
  const L = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, notes = []; let b = 0;
  for (const tok of txt.replace(/[|,]/g, ' ').trim().split(/\s+/).filter(Boolean)) {
    const q = /^(?:(r)|([A-Ga-g])([#♯b♭]?)(\d))(?::(\d*\.?\d+))?$/.exec(tok); if (!q) throw Error('Can’t read “' + tok.slice(0, 12) + '”. Try a form like C4 or F#4:2.');
    const d = q[5] ? +q[5] : 1; if (!(d >= .125 && d <= 16)) throw Error('“' + tok.slice(0, 12) + '” needs a length from .125 to 16 beats.');
    if (!q[1]) { const m = 12 * (+q[4] + 1) + L[q[2].toUpperCase()] + (/[#♯]/.test(q[3]) ? 1 : q[3] ? -1 : 0); if (m < 40 || m > 96) throw Error('“' + tok + '” is outside the range E2 to C7.'); notes.push({ m, b, d }) }
    b += d;
  }
  if (!notes.length) throw Error('Write at least one note.');
  if (notes.length > 1500) throw Error('Keep the song under 1,500 notes.');
  return { notes, beats: b };
}


SONGS.push(...BUILT); parseSong = parse;

/* ---------- saved choices ---------- */
let mine = disk.get('mine', []).filter(s => { try { parse(s.txt); return true } catch { return false } });
let best = store.get('best', {});
const START = { song: 'three', mode: 'wait', speed: .5 }, opt = Object.assign({}, START, store.get('opt', {}));
const save = () => { saveMe(); store.set('opt', opt) }, all = () => [...BUILT, ...mine];
const cur = () => all().find(s => s.id === opt.song) || BUILT[0];
const starsFor = acc => acc >= .85 ? 3 : acc >= .55 ? 2 : 1;            // finishing always earns a star

/* ---------- game ---------- */
const S = { notes: [], lo: 60, hi: 72, len: 1, K: null };
const G = { state: 'idle', mode: 'watch', T: 0, i: 0, wrong: 0, paged: false, errs: [], word: null, flash: {}, ring: {}, sparks: [], beat: -99, happy: 0 };
function load(fresh) {
  const s = cur(); if (s.id === 'drill' && (fresh || !s.txt)) s.txt = drill();
  const p = parse(s.txt), spb = 60 / (s.bpm * opt.speed);
  flats = S.flats = /[A-G][b♭]\d/.test(s.txt); S.spb = spb; S.bar = s.bar; S.pick = s.pick || 0; S.len = p.beats * spb;
  S.notes = p.notes.map(n => ({ m: n.m, b: n.b, t: n.b * spb, d: n.d * spb, r: 0 })); if (!s.free) giveFingers(S.notes, s.hands); S.used = new Set(p.notes.map(n => n.m));
  S.lo = Math.min(...S.used); S.hi = Math.max(...S.used); layout(); range();
}
const REACH = .36, WORDS = { perfect: ['Wow!', 100], great: ['Great!', 85], good: ['Yes!', 65], miss: ['', 0] };
function reset() { load(true); let n = S.bar; while (n * S.spb < 2.4) n += S.bar; Object.assign(G, { T: -n * S.spb, i: 0, wrong: 0, paged: false, errs: [], word: null, sparks: [], beat: -99 }) }
function range() { if (mic.ear) { const open = $('set').open; mic.ear.lo = open ? 40 : Math.max(36, S.lo - 10); mic.ear.hi = open ? 96 : Math.min(98, S.hi + 10) } }
const keysUi = () => { $('keys').textContent = me.piano === 'real' ? 'Show keys' : 'Hide keys'; earUi($('ear'), $('earT'), G.mode === 'watch') };
async function begin(quiet) {   // quiet: keys hidden and no mic, so she taps the page after each note
  const tap = me.piano === 'screen' || quiet === true;
  $('micNote').hidden = true; audio(); G.byMic = opt.mode !== 'watch' && !tap;
  if (G.byMic && !mic.on) {
    $('play').disabled = true; $('play').textContent = 'Turning on ears…';
    try { await startMic() } catch (e) { $('micWhy').textContent = micFail(e); $('micNote').hidden = false; $('pagePlay').hidden = me.piano !== 'real'; mic.bad = true; $('micNote').scrollIntoView({ block: 'nearest' }); return } finally { $('play').disabled = false; $('play').textContent = 'Play' }
  }
  if (tap && mic.on) stopMic(); G.mode = opt.mode; reset(); if (G.mode === 'watch') return go(); Hands.show(cur().name, S.notes, () => carryOn(true));
}
// Leaving the page turns the mic off, so turn it back on before carrying on.
async function carryOn(over) { audio(); if (G.byMic && !mic.on) try { await startMic() } catch (e) { home(); $('micWhy').textContent = micFail(e); $('micNote').hidden = false; $('pagePlay').hidden = me.piano !== 'real'; mic.bad = true; $('micNote').scrollIntoView({ block: 'nearest' }); return } if (over) reset(); range(); go() }
function go() { G.state = 'run'; $('app').classList.add('playing'); $('plaque').hidden = true; $('hud').hidden = false; keysUi(); size(); awake(true) }
function show(w) { for (const k of ['pick', 'paused', 'done']) $(k).hidden = k !== w; $('plaque').hidden = false; $('hud').hidden = true; awake(false) }
function pause() { if (G.state !== 'run') return; G.state = 'pause'; show('paused') }
function home() { G.state = 'idle'; $('app').classList.remove('playing'); show('pick'); reset(); G.T = 0; list(); pickUi(); size() }
const same = (a, b) => me.anyOct ? a % 12 === b % 12 : a === b;
function strike(m, at, from, n) {
  G.flash[m] = { t: performance.now(), ok: null };
  if (from === 'demo') pluck(m, n.d);
  const when = from === 'mic' ? n.at : performance.now();
  if (G.state !== 'run' || (G.mode === 'watch') !== (from === 'demo') || twin(m, from, when)) return;
  let hit = null;
  if (G.mode === 'wait') { const q = S.notes[G.i]; if (!q || G.T < -.45) return; if (same(q.m, m)) { hit = q; G.T = Math.max(G.T, q.t) } /* playing ahead is fine: the song catches up */ else { if (from === 'mic' && !n.sure || q.t - G.T > .45) return; q.bad = true; G.wrong++; G.flash[m].ok = false; say(q.m > m ? 'Higher ▶' : '◀ Lower', true); return } }
  else {
    let near = null;
    for (const q of S.notes) { if (q.r || Math.abs(q.t - at) > REACH) continue; near = q; if (same(q.m, m) && (!hit || Math.abs(q.t - at) < Math.abs(hit.t - at))) hit = q }
    if (!hit) { if (near && (from !== 'mic' || n.sure)) { G.wrong++; G.flash[m].ok = false } return }
  }
  if (from === 'mic') learn(n, .08);
  counted(m, from, when); const now = performance.now(), e = at - hit.t; G.flash[m].ok = true; hit.ok = now; G.happy = now;
  if (G.mode === 'wait') { hit.r = hit.bad ? 'good' : 'perfect'; G.i++; say((me.fingers && moveCue(S.notes, G.i)) || (hit.bad ? 'You got it!' : ['Yes!', 'Great!', 'Lovely!', 'Wow!'][G.i % 4])) }
  else { const a = Math.abs(e); hit.r = from === 'demo' || a < .13 ? 'perfect' : a < .23 ? 'great' : 'good'; if (from !== 'demo') { if (from === 'mic') G.errs.push(e * 1000); say(WORDS[hit.r][0]) } }
  G.ring[hit.m] = now; if (!calm) for (let k = 0; k < 9; k++) G.sparks.push({ m: hit.m, t: now, a: Math.PI * (1.08 + .84 * k / 8), v: 90 + Math.random() * 90 });
}
function pageTap() { // the next note, or with the beat the nearest one
  const q = G.mode === 'wait' ? S.notes[G.i] : S.notes.filter(q => !q.r && Math.abs(q.t - G.T) <= REACH).sort((a, b) => Math.abs(a.t - G.T) - Math.abs(b.t - G.T))[0];
  if (q) { G.paged = true; strike(q.m, G.T, 'touch') }
}
const heardNote = n => strike(n.midi, G.T - (performance.now() - n.at) / 1000 - (G.mode === 'wait' ? 0 : me.lag / 1000), 'mic', n);
function say(w, bad) { G.word = { w, bad, t: performance.now() } }
let lagTo = 0;
function finish() {
  if (G.mode === 'watch') return home();
  G.state = 'done'; const n = S.notes.length, wait = G.mode === 'wait', got = S.notes.filter(q => q.r !== 'miss').length;
  const acc = S.notes.reduce((a, q) => a + WORDS[q.r][1], 0) / n / 100, st = starsFor(acc), s = cur();
  if (s.id !== 'drill' && !G.paged && !(best[s.id]?.acc >= acc)) { best[s.id] = { acc }; store.set('best', best) }
  $('stars').hidden = G.paged; $('stars').innerHTML = stars(st, 84); $('stars').setAttribute('aria-label', st + ' of 3 stars');
  $('yay').textContent = ['Good playing', 'Well done', 'Brilliant'][G.paged ? 1 : st - 1] + (me.who ? ', ' + me.who + '!' : '!');
  $('sum').textContent = G.paged ? 'You played along. Stars are saved when the app can hear the piano or the keys are shown.' : got === n ? 'You played all ' + n + ' notes.' : 'You played ' + got + ' notes.';
  const t = {}; for (const q of S.notes) if (q.r === 'miss' || q.bad) t[q.m] = (t[q.m] || 0) + 1;
  const hard = Object.entries(t).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => nameOf(+x[0]));
  $('more').textContent = (wait ? S.notes.filter(q => !q.bad).length + ' of ' + n + ' notes were right first time. ' : Math.round(acc * 100) + '% for notes and timing, with ' + G.wrong + ' other notes heard. ') + (hard.length ? 'Notes to practise: ' + hard.join(', ') + '.' : 'No tricky notes this time.');
  const e = [...G.errs].sort((a, b) => a - b), med = e[e.length >> 1] || 0; lagTo = clamp(Math.round((me.lag + med) / 5) * 5, 0, 250);
  $('fixLag').hidden = !(e.length >= 8 && Math.abs(med) > 30 && lagTo !== me.lag); $('fixLag').textContent = 'Usually ' + Math.abs(Math.round(med)) + ' ms ' + (med > 0 ? 'late' : 'early') + '. Set mic delay to ' + lagTo + ' ms';
  save(); show('done'); cheer();
}

/* ---------- drawing ---------- */
const cv = $('cv'), g = cv.getContext('2d'), BRASS = '#e9b44c'; let W = 0, H = 0, hitY = 0;
function size() { const r = $('stage').getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); layout() }
function layout() { if (!W) return; S.K = keyboard(S.lo, S.hi, W, H, me.mm); if (me.piano === 'real') S.K.h = 0; hitY = H - (S.K.h ? S.K.h + 34 : 80); bird.x = null }
const col = b => { const f = ((b % 1) + 1) % 1; return f < .02 || f > .98 ? IVORY : Math.abs(f - .5) < .02 ? '#ffcb3d' : '#6fe0d2' };
function tile(x, y, w, h, c) { const r = Math.min(9, w * .2), t = h * .36; g.beginPath(); g.moveTo(x - w / 2 + r, y - h); g.lineTo(x + w / 2 - r, y - h); g.quadraticCurveTo(x + w / 2, y - h, x + w / 2, y - h + r); g.lineTo(x + w / 2, y - t); g.lineTo(x, y); g.lineTo(x - w / 2, y - t); g.lineTo(x - w / 2, y - h + r); g.quadraticCurveTo(x - w / 2, y - h, x - w / 2 + r, y - h); g.closePath(); if (c) { g.fillStyle = c; g.fill() } }
const F = (px, big) => g.font = (big ? '600 ' : '800 ') + px + 'px ' + (big ? 'Fredoka,Nunito,sans-serif' : 'Nunito,system-ui,sans-serif');
function draw(now) {
  const K = S.K, T = G.T, pps = hitY / Math.max(2.7, S.spb * 3.2), kid = now - G.happy < 500; g.fillStyle = '#a01735'; g.fillRect(0, 0, W, H); if (!K) return;
  for (const k of K.keys) if (k.k) { g.fillStyle = '#8f1230'; g.fillRect(k.x - k.w / 2, 0, k.w, hitY) }
  for (let b = Math.floor(T / S.spb), e = Math.ceil((T + 5) / S.spb); b <= e; b++) { const y = hitY - (b * S.spb - T) * pps, bar = (((b - S.pick) % S.bar) + S.bar) % S.bar === 0; g.fillStyle = bar ? '#fff5e04d' : '#fff5e01a'; g.fillRect(0, y - 1, W, bar ? 3 : 1) }
  // strings: they shake when their note is hit
  for (const k of K.keys) { const a = G.ring[k.m] ? Math.max(0, 1 - (now - G.ring[k.m]) / 900) : 0; g.strokeStyle = a ? '#ffe3a0' : '#e9b44c70'; g.lineWidth = a ? 3 : 1.5; g.beginPath(); g.moveTo(k.x, 0); if (a && !calm) for (let y = 0; y <= hitY; y += 12) g.lineTo(k.x + Math.sin(y / hitY * Math.PI) * Math.sin(now / 14) * a * a * 9, y); else g.lineTo(k.x, hitY); g.stroke() }
  g.fillStyle = BRASS; g.fillRect(0, hitY + 6, W, 10); g.fillStyle = '#6d0b22'; g.fillRect(0, hitY + 16, W, S.K.h ? 18 : 80);
  if (!K.h && me.names) { g.fillStyle = IVORY; g.textAlign = 'center'; g.textBaseline = 'middle'; F(clamp(K.ww * .3, 14, 28)); for (const k of K.keys) if (S.used.has(k.m)) g.fillText(letter(k.m), k.x, hitY + 36) } // no keyboard on screen: name the lanes instead
  const next = S.notes.find(n => !n.r), th = Math.min(76, hitY * .17), tw = k => k.k ? Math.min(k.w * 1.1, 80) : Math.min(k.w * .8, 100);
  for (const k of K.keys) if (S.used.has(k.m)) { tile(k.x, hitY + 4, tw(k), th); g.strokeStyle = '#fff5e0a6'; g.lineWidth = 2; g.stroke() }
  g.textAlign = 'center'; g.textBaseline = 'middle'; let perch = null;
  for (let i = S.notes.length - 1; i >= 0; i--) {
    const n = S.notes[i], y = hitY + 4 - (n.t - T) * pps, k = K.at[n.m]; if (!k || y < -120 || (n.r && n.r !== 'miss')) continue;
    const L = Math.max(0, n.d * pps - th - 8); if (y - th - L > hitY + 60) continue; const w = tw(k), c = col(n.b); g.globalAlpha = n.r === 'miss' ? .3 : 1;
    if (L > 10) { g.fillStyle = c; g.globalAlpha *= .45; g.fillRect(k.x - w * .14, y - th - L + 2, w * .28, L); g.globalAlpha = n.r === 'miss' ? .3 : 1 }
    const p = G.mode === 'wait' && G.state === 'run' && n === next && T >= n.t - .02 && !calm ? 1 + .05 * Math.sin(now / 160) : 1;
    tile(k.x, y, w * p, th * p, c); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); g.fillStyle = INK; F(Math.min(36, w * .42)); g.fillText(letter(n.m), k.x, y - th * .6); if (me.fingers && n.f) fingerBadge(g, k.x + w * .5, y - th * .86, clamp(w * .17, 10, 17), n.f, n.side); g.globalAlpha = 1;
    if (n === next) perch = [k.x, y - th + 3];
  }
  G.sparks = G.sparks.filter(s => now - s.t < 420); g.strokeStyle = '#ffe9b0'; g.lineWidth = 5; g.lineCap = 'round';
  for (const s of G.sparks) { const q = (now - s.t) / 420, k = K.at[s.m]; if (!k) continue; const r = 34 + s.v * q, e = r + 22 * (1 - q); g.globalAlpha = 1 - q; g.beginPath(); g.moveTo(k.x + Math.cos(s.a) * r, hitY - 20 + Math.sin(s.a) * r); g.lineTo(k.x + Math.cos(s.a) * e, hitY - 20 + Math.sin(s.a) * e); g.stroke() } g.globalAlpha = 1;
  if (!perch || perch[1] < 150) bird.x = null; else drawBird(g, perch[0], perch[1], clamp(H * .12, 60, 98), now, kid);
  drawKeys(g, K, W, H, now, G.flash, next && next.t - T < 1.3 && G.state === 'run' ? next.m : null, me.names, me.fingers && fingersAt(S.notes, next ? S.notes.indexOf(next) : S.notes.length - 1));
  const w = G.word, big = (s, y, px, c) => { F(px, 1); g.lineWidth = 9; g.lineJoin = 'round'; g.strokeStyle = INK; g.fillStyle = c; g.strokeText(s, W / 2, y); g.fillText(s, W / 2, y) };
  if (w && w.w && now - w.t < (w.bad ? 1300 : 700) && G.state === 'run') { const q = (now - w.t) / (w.bad ? 1300 : 700); g.globalAlpha = q > .7 ? (1 - q) / .3 : 1; big(w.w, hitY * .32, clamp(W * .07, 34, 68), w.bad ? '#ffd9a8' : IVORY); g.globalAlpha = 1 }
  if (G.state === 'run' && T < 0) { const c = Math.ceil(-T / S.spb); if (c <= S.bar) big(c, hitY * .42, clamp(W * .16, 80, 150), IVORY) }
}
let last = 0;
function frame(now) { // called by the page while this half is open
  flats = S.flats;
  const dt = Math.min(.25, (now - last) / 1000 || 0); last = now;
  if (G.state === 'run') {
    G.T += dt; const b = Math.floor(G.T / S.spb + 1e-6); if (b !== G.beat) { G.beat = b; if (b < 0) tick(((-b) % S.bar) === 0) }
    if (G.mode === 'wait') { const q = S.notes[G.i]; if (q && G.T > q.t) G.T = q.t }
    else if (G.mode === 'watch') { for (const q of S.notes) if (!q.r && q.t <= G.T) strike(q.m, q.t, 'demo', q) }
    else for (const q of S.notes) if (!q.r && G.T - me.lag / 1000 > q.t + REACH + .17) q.r = 'miss';
    if (mic.ear) { const e = S.notes.filter(q => !q.r).reduce((a, q) => !a || Math.abs(q.t - G.T + .1) < Math.abs(a.t - G.T + .1) ? q : a, null); mic.ear.expected = me.anyOct ? null : e?.m ?? null }
    $('bar').style.transform = `scaleX(${clamp(G.T / S.len, 0, 1)})`;
    if (S.notes.every(q => q.r) && (G.T > S.len + .3 || G.mode === 'wait' && G.T > S.notes.at(-1).t + 1)) finish();
  } else if (G.state === 'idle' && !calm) { G.T += dt * .5; if (G.T > S.len) G.T = -2.7 }
  if (mic.ear) { if (G.state !== 'run') mic.ear.expected = null; $('lvl').firstChild.style.transform = `scaleX(${clamp(Math.sqrt(mic.ear.level) * 2.2, 0, 1)})` }
  draw(now);
}
function tick(hi) { const c = audio(), t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.value = hi ? 1900 : 1400; g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .06); o.connect(g).connect(c.destination); o.start(t); o.stop(t + .07) }

/* ---------- controls ---------- */
const setOf = (() => { const o = {}; let g = ''; for (const s of BUILT) o[s.id] = g = { 'Start here': 'start', Next: 'next', Christmas: 'xmas', 'Chinese New Year': 'cny', 'For when you’re bigger': 'big' }[s.g] || g; return s => o[s.id] || 'mine' })();
const lib = makeLibrary({ part: 'songs', root: $('app'), side: $('side'), pane: $('list'), all: 'All songs',
  sets: [['start', 'Start here', svg(PIC.hand), '#ffe0c7'], ['next', 'Next', svg(PIC.star), '#fff0b8'], ['xmas', 'Christmas', svg(PIC.tree), '#d8f0dc'], ['cny', 'Chinese New Year', svg(PIC.lantern), '#ffd9c9'], ['big', 'For when you’re bigger', svg(PIC.note), '#e6defa'], ['mine', 'My songs', svg(PIC.gift), '#ffdbe3']],
  items: () => all().map(s => ({ id: s.id, name: s.name, pic: svg(PIC[s.pic] || PIC.note), set: setOf(s), hands: songHands(s), stars: best[s.id] ? starsFor(best[s.id].acc) : 0 })),
  now: () => { const s = cur(); return { id: s.id, name: s.name, pic: svg(PIC[s.pic] || PIC.note) } },
  extra: set => !set || set === 'mine' ? `<button class="btn ghost addSong" data-add>${LICON.plus}Add a song</button>` : '' });
$('list').addEventListener('click', e => { if (e.target.closest('[data-add]')) openEd() });
const shelf = () => $('app').classList.contains('shelf'), list = () => { if (shelf()) lib.render() };
function pickUi() {
  $('hnd').innerHTML = handLine(songHands(cur())); $('change').hidden = !cur().mine;
  $('ttl').textContent = cur().name; $('where').textContent = cur().say || 'It starts on ' + (S.notes[0].m === 60 ? 'middle C.' : letter(S.notes[0].m) + '.');
  for (const k of ['mode', 'speed']) for (const b of $(k).children) b.setAttribute('aria-pressed', b.dataset.v == opt[k]); $('play').textContent = opt.mode === 'watch' ? 'Show me' : 'Play'; for (const b of $('piano').children) b.setAttribute('aria-pressed', b.dataset.v === me.piano); save();
}
$('back').onclick = $('quit1').onclick = $('quit2').onclick = () => goTo('songs'); $('change').onclick = () => openEd(cur());
$('mode').onclick = e => { const v = e.target.dataset.v; if (v) { opt.mode = v; $('micNote').hidden = true; layout(); pickUi() } };
$('piano').onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v) { me.piano = v; $('micNote').hidden = true; if (v === 'screen' && mic.on) stopMic(); saveMe(); layout(); pickUi() } };
$('pagePlay').onclick = () => begin(true);
$('keys').onclick = async () => { // hide or show the keys without leaving the song
  liftAll(); me.piano = me.piano === 'real' ? mic.on ? 'both' : 'screen' : 'real'; saveMe(); keysUi(); layout();
  if (me.piano === 'real' && !mic.on && !mic.bad && G.mode !== 'watch') try { await startMic(); G.byMic = true; range(); keysUi() } catch { mic.bad = true } else G.byMic = mic.on;
};
cv.addEventListener('pointerdown', () => { if (G.state === 'run' && byPage() && G.mode !== 'watch') pageTap() });
$('tapPlay').onclick = () => { me.piano = 'screen'; saveMe(); layout(); pickUi(); begin() };
$('speed').onclick = e => { const v = e.target.dataset.v; if (v) { opt.speed = +v; reset(); G.T = 0; pickUi() } };
$('play').onclick = () => begin(); $('pause').onclick = pause; $('resume').onclick = () => carryOn();
$('again1').onclick = $('again2').onclick = () => carryOn(true);
$('fixLag').onclick = () => { me.lag = lagTo; save(); $('fixLag').hidden = true };

let editing = null;
function openEd(s) { editing = s || null; const d = s || disk.get('draft', {}); $('edH').textContent = s ? 'Change song' : 'Add a song'; $('edName').value = d.name || ''; $('edBpm').value = d.bpm || 90; $('edBar').value = d.bar || 4; $('edTxt').value = d.txt || ''; $('edErr').textContent = ''; $('edDel').hidden = !s; $('ed').showModal() }
const form = () => ({ name: $('edName').value.trim(), bpm: +$('edBpm').value, bar: +$('edBar').value, txt: $('edTxt').value });
$('ed').addEventListener('input', () => { if (!editing) disk.set('draft', form()) });
$('edSave').onclick = () => {
  const f = form(); try { if (!f.name) throw Error('Give the song a name.'); if (!(f.bpm >= 30 && f.bpm <= 240)) throw Error('Beats per minute must be from 30 to 240.'); parse(f.txt) } catch (e) { $('edErr').textContent = e.message; return }
  if (editing) { Object.assign(editing, f); delete best[editing.id] } else { f.id = 'my' + Date.now(); f.mine = true; mine.push(f); disk.set('draft', {}) }
  disk.set('mine', mine); opt.song = editing ? editing.id : f.id; $('ed').close(); home(); goTo('songs/' + opt.song);
};
$('edDel').onclick = () => { const b = $('edDel'), t = 'Tap again to delete'; if (b.textContent !== t) { b.textContent = t; setTimeout(() => b.textContent = 'Delete song', 3000); return } b.textContent = 'Delete song'; mine = mine.filter(s => s !== editing); disk.set('mine', mine); opt.song = 'three'; $('ed').close(); home(); goTo('songs') };
const stageRO = new ResizeObserver(size); stageRO.observe($('stage')); home();
playable(cv, (x, y) => S.K && keyAt(S.K, H, x, y), m => strike(m, G.T, 'touch'));
APPS.songs = { root: $('app'), note: heardNote, pause, frame, range, leave() { if (G.state !== 'idle') home() }, enter() { flats = S.flats; pickUi(); size() }, refresh() { layout(); list() }, shelf() { $('app').classList.add('shelf'); home(); lib.show() },
  pick(id) { if (!all().some(s => s.id === id)) return false; if (!shelf() && opt.song === id) return true; opt.song = id; $('app').classList.remove('shelf'); home(); return true },
  reload() { lib.reload(); $('micNote').hidden = true; Object.assign(opt, START, store.get('opt', {})); best = store.get('best', {}); home() }, score() { const b = all().filter(s => best[s.id]); return { done: b.length, of: all().length, stars: b.reduce((a, s) => a + starsFor(best[s.id].acc), 0) } } };
}
