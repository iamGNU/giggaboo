# Neon Pets

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A gentle virtual-pet game in soft neon. Adopt a glowing little friend, then feed it, bath it, play with it, tuck it in and dress it up. Pets giggle when you rub them, dance for their favourite snack and grow from baby to kid to grown-up. Nothing sad ever happens: pets never get sick, never run away and are always happy to see you. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it.

## How it works

- **Adopt** a pet: Mochi the squishy bunny-blob, Spark the tiny star dragon, Puff the fluffy cloud puppy or Bloop the wobbly jelly pup. Pick one of 8 colours and a name. Use the arrows or Shuffle to pick a name from the list, or type your own (up to 10 letters).
- Your pet has four needs: **Tummy**, **Sparkle**, **Fun** and **Energy**. They go down slowly while you play. Each one takes about 6 to 10 minutes to drop from full to half, and never drops below 15%. While you're away they drift down too, but never below 40%. Your pet runs in to say hello when you come back.
- Fill a need all the way and you earn a **heart** ♥. Hearts also come from petting and from the games.
- **Feed**: a tray of snacks. Give one and watch the munching. Every pet has a favourite snack that makes it dance, and one it finds just "okay".
- **Wash**: scrub with the sponge until it's all bubbles, rinse with the shower, then dry off with the towel.
- **Sleep**: lights off, a music box lullaby and stars in the window. Energy fills while your pet naps. Any button wakes it up early.
- **Play**: three mini-games, 45 seconds each. Nothing bad happens in any of them, and every game fills Fun and earns coins.
  - **Treat Catch**: slide along the grass and catch falling treats. Stars are worth 3.
  - **Hop Hop**: jump over balls and puddles. A bump only makes your pet stumble and giggle.
  - **Bubble Pop**: pop floating bubbles. Golden ones are worth 3.
- **Pet** your pet any time by rubbing it with the hand, the mouse or a finger. It giggles and gets a little love, and a heart at most once a minute.
- **Style**: hats, glasses and neckwear. Choosing one puts it on straight away.
- **Shop**: spend coins on new snacks, outfits, and things for the room: wallpaper, floors, rugs, window views, lamps, beds, plants, pictures and a toy box. Room things go up as soon as you buy them.
- A **gift** arrives every day, from Shubu, Tuktuk and Aryan in turn. Open it from the action bar or the box in the room.
- Love helps your pet **grow**: from baby to kid, then to grown-up (about 45 to 60 minutes of play). There's a little party each time, and grown-ups get a tiny sparkle crown.
- Up to three pets can live together. Adopt more with the **+** tab or from the pause menu, and switch with the tabs at the top.

## Controls

| Action | Controller | Keyboard | Mouse / touch |
|---|---|---|---|
| Move the hand | Left stick | Arrows or W A S D | Point, or drag a finger |
| Pet and tickle | Hold A / ✕ and wiggle on the pet | Hold Space and wiggle | Rub the pet |
| Choose Feed, Wash, Play… | D-pad ← →, then A / ✕ | 1–6 (7 for a gift), or Tab and Enter | Tap or click the buttons |
| Switch pets | LB / RB | Q / E | Tap a name at the top, or the pet in the room |
| Back | B / ○ | Esc or Backspace | ‹ button (top left) |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button (top right) |

In the games, move with the stick, the arrow keys, the mouse or a finger. In Hop Hop, A, Space, ↑, a click or a tap jumps. All the menus work with any of these inputs: tap or click an option to choose it. In the shop, a tap or click chooses an item, and the button buys it. A controller or keyboard buys with A or Enter.

## Saves

Each player (picked with "Who's playing?" on the game list) has their own home: their pets, coins, hearts, outfits, room and best scores. **Continue** picks up exactly where *you* left off. Sound is shared by everyone on the device.

## Leaderboard

The family leaderboard on the game list counts **Hearts earned**. Each heart counts once. Hearts are sent when a need fills up, when a mini-game ends, and when you leave to the menu or the game list.

## Options

- Add `?fps` to the URL for a frame counter, or `?low` for very weak machines.
- Tuning values are in `CFG` at the top of the script: how fast needs go down, the stage-up XP, the nap and game lengths, and the starting coins. Snacks, outfits and room things (with their prices) are in `FOODS`, `WEAR` and `DECOR`.
