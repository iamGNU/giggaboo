# Neon Mines

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A calm mine-finding logic puzzle in neon. The mines are friendly spiky orbs, the flags are little pennants, and **every board can be solved by logic alone**, so you never have to guess. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## How it works

- Open tiles one at a time. Each open tile shows how many mines touch it, corners included. A tile with no mines around it opens all its neighbours, so open areas spread out on their own.
- Flag the tiles you know hide a mine. The counter at the top left shows how many mines are left to find.
- Press a number that already has all its flags around it to open the rest of its neighbours in one go.
- Open every tile without a mine to clear the board. A wave of light rolls across it, and a card shows the tiles you cleared and the hints you used.
- **No guessing.** The first tile you open is always safe and always opens an area. Each board is made in your browser by a solver that only uses steps a person can follow (one number at a time, two numbers side by side, and the count of mines left). A board is kept only if that solver can finish it from your first tile.
- **Hint** lights up one tile that logic proves safe (green) or a mine (pink), outlines the number or numbers that prove it, and says why in one line, like "This 1 already has its mine, so this tile is safe." Asking again shows the same hint without counting it twice.
- There's no clock unless you turn on **Timer** on the title screen.
- Your board saves itself, and **Continue** on the title takes you back to it.
- Each player picked on the game list has their own boards cleared, best times and saved board. The first time a player opens the game, anything saved before this change is copied in for them.

## Sizes

| Size | Board | Tiles | Mines |
|---|---|---|---|
| Small (the default) | Shubu's Patch | 9 × 9 | 10 |
| Medium | Tuktuk's Garden | 14 × 10 | 22 |
| Large | Aryan's Meadow | 20 × 12 | 40 |

Every size fits the screen without zooming, on phones too. Large's tiles are small on a phone, so on a touch screen the menu says it's best on a big screen.

## Modes

- **Gentle** (the default): opening a mine doesn't end the game. It fizzles out with a soft sound, stays marked, and you carry on. A small fizzles count shows at the top.
- **Classic:** opening a mine ends the round, and the other mines appear one by one. Then choose **Try this board again** (the same mines, with the first area already open) or **New board**.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Move the cursor | D-pad or left stick (hold to repeat) | Arrows or W A S D | Point at a tile | |
| Open a tile | A / ✕ | Space or Enter | Left click | Tap |
| Flag a tile (or take the flag off) | X / □ or Y / △ | F | Right click | Hold the tile until the ring fills, or turn on **FLAG** mode (bottom right) and tap |
| Open around a number | A / ✕ on the number | Space on the number | Click the number | Tap the number |
| Hint | B / ○ | H | **Hint** button (top right) | **HINT** button (bottom left) |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |

All the menus work with any of these: click or tap an option to choose it. The How to Play screen and the hints during play show the controls for whatever you used last. The game pauses when you switch tabs or unplug the controller, and it keeps the screen awake while you play.

## Leaderboard

The family leaderboard on the game list counts **boards cleared**, in either mode and any size. Clearing the same board again after a retry counts too.

## For slower computers

Add `?low` to the address (for example `index.html?low`) to draw at a lower resolution. Add `?fps` to show the frame rate.
