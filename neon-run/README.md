# Neon Run

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

An endless glowing runner. A little light-sprite dashes down a three-lane neon path at night. Switch lanes, jump over hurdles, slide under light gates and collect stars. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## Modes

- **Classic Run:** three hearts. A bump costs a heart, then you blink for a moment and nothing can hurt you. When all three hearts are gone, the run ends. Your best distance is saved for each difficulty.
- **Cruise:** no hearts and no game over. A bump just slows you down for a moment, and the speed stays relaxed. Choose **End run** from the pause menu when you're done.

The run summary shows your distance, your stars and your best.

Bests and the star total are saved for each player (the name picked on the game list), so everyone sharing a device keeps their own. On a player's first visit the game copies this device's earlier bests over. Difficulty and sound are kept for the whole device.

## Difficulty

- **Easy** (the default): a gentle pace and simple patterns, one thing at a time. For the first few hundred metres, the obstacles say what to do (**JUMP**, **SLIDE**, **GO ROUND**).
- **Normal:** quicker, with walls to weave through and hurdles followed by gates.
- **Hard:** fast, with quick lane changes and jump-and-slide runs.

In every mode, the path speeds up gently the further you run. Cruise always keeps a relaxed speed.

## On the path

- **Hurdles** (orange): jump over them.
- **Light gates** (pink): slide under them. They are too tall to jump.
- **Crystal blocks** (cyan): switch lanes to go round them. Some are long walls.
- Some obstacles span two or three lanes, but there is always a way through. Each pattern of obstacles is made by hand. A bot that knows the rules checks every pattern: from every lane, at every speed it can appear at.
- If you switch lanes into a crystal that is beside you, you just bounce back. That costs nothing.
- **Stars:** collect them. Rows of stars often show a good way through, and arcs of stars float over some hurdles.
- **Power-ups**, each with a timer ring at the top of the screen:
  - **Magnet:** pulls nearby stars to you, even from other lanes.
  - **Shield:** takes one bump for you.
  - **Stars ×2:** every star counts twice.
- The path runs through **Shubu's Crystal Canyon**, **Tuktuk's Glow Forest** and **Aryan's Sky Bridge**, then starts over. Each one is 400 m long, with a glowing arch at its start.
- A golden line on the path marks your best distance.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Switch lanes | Left stick or D-pad ← → | ← → or A D | Click the left or right half | Swipe ← →, or tap the left or right side |
| Jump | A, Y or ↑ | ↑, W or Space | Jump button (bottom right), or scroll up | Swipe ↑ |
| Slide | B, X or ↓ | ↓ or S | Slide button (bottom left), or scroll down | Swipe ↓ |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |
| Menus | D-pad or stick, A to choose, B to go back | Arrows, Enter, Esc | Click | Tap |

- **Lane presses count straight away:** tap twice quickly to cross two lanes, even in the middle of a switch.
- **Jump is remembered:** a jump pressed just before you land happens as you land.
- **Slide in mid-air** to drop down fast and slide as you land.
- The first time you play on a touch screen, a short guide shows how to swipe.

All the menus work with any of these. The How to Play screen and the hints show the controls for whatever you used last. The game pauses when you switch tabs or unplug a controller. It keeps the screen awake while you play.

## Leaderboard

When a Classic run ends, your distance in metres goes to the Giggaboo leaderboard as your **Best distance**, under the player picked on the game list. A run ends when your hearts run out, or when you choose Restart or Quit from the pause menu. Each run counts once. Cruise runs aren't counted.

## For slower computers

Add `?low` to the address (for example `index.html?low`). The game then draws less of the path ahead, at a lower resolution, with fewer sparks. Add `?fps` to show the frame rate.
