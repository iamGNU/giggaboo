# Neon Link

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A calm dot-joining puzzle in neon. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones. There's no timer, no move limit and no way to lose, so it's good for winding down at any age.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## How it works

- The board has pairs of glowing dots. Draw a path between the two dots of each colour.
- Paths can't cross or overlap, and they move one square at a time (up, down, left, right).
- A puzzle is solved when **every pair is linked and every square is filled**. If every pair is linked but squares are still empty, the empty squares glow softly to show what's missing.
- Each pair that links plays a soft note that rises as more pairs join. When the board is complete it lights up in a gentle wave from corner to corner.
- **Drawing over a path cuts it back.** If you back off again during the same drag, the cut path comes back whole.
- Press a dot to start a fresh path from it, or press anywhere on a path to pick it up there and carry on (the rest of it after that square goes).
- **Undo** takes back one drag (or a hint, or a restart). **Restart** clears the board, and Undo brings it back.
- **Hint** lays the correct path for one pair. It starts with a pair you drew the wrong way, otherwise it picks the longest pair left. A hint's path stays put (it shows a dashed light core). Hints are unlimited; solve a puzzle without one for a gold star.
- **Symbols** (on by default, on the title and pause menus) put a small shape on every dot, so colours that look alike are still easy to tell apart.
- Your board saves itself, and **Continue** on the title takes you back to it. The last 10 puzzles you worked on each keep their board, so you can hop to another puzzle and come back to find your paths still there.
- Each player picked on the game list has their own solved puzzles, stars and boards. The first time a player opens the game, any progress saved before this change is copied in for them.

## Puzzles

There are 200 puzzles: 40 in each of five board sizes. All sizes are open from the start, and the smallest is the default.

| Size | Name | Pairs |
|---|---|---|
| 5 × 5 | Shubu's Garden | 5 → 4 |
| 6 × 6 | Tuktuk's Pond | 6 → 5 |
| 7 × 7 | Aryan's Orchard | 8 → 6 |
| 8 × 8 | Firefly Park | 9 → 7 |
| 9 × 9 | Starlight Field | 11 → 8 |

Later puzzles in a size have fewer pairs, so their paths are longer and twistier.

- In each size, the first three puzzles are open, and every puzzle you solve opens another. **Choose a Puzzle** shows them all, with a tick for solved and a gold star for solved without a hint, and picks the next open one for you.
- **How puzzles are made:** each puzzle is made in your browser from its own seed, so "Puzzle 12 of 7 × 7" is always the same board on every device. The maker fills the grid with random paths, then keeps only their two ends as dots, so every puzzle can be solved with the whole board filled. A small solver then checks that there's only **one** way to solve it; a board with more than one answer is dropped and another is made. Big boards take a moment; a little ring of dots shows while that happens.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Move the cursor | D-pad or left stick | Arrows or W A S D | | |
| Draw a path | Hold A / ✕ on a dot or a path, steer with the D-pad, let go to stop | Hold Space (or Enter) on a dot or a path, steer with the arrows | Press on a dot or a path and drag | Press on a dot or a path and drag |
| Undo | B / ○ | Z, U or Backspace | Undo button | Undo button |
| Hint | Y / △ | H | Hint button | Hint button |
| Restart the board | X / □ | R | Restart button | Restart button |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |
| Board size (puzzle list) | LB / RB (or up to the tabs) | Q / E | Click a size | Tap a size |

All the menus work with any of these: click or tap an option to choose it. The How to Play screen and the tips during play show the controls for whatever you used last. The game pauses when you switch tabs or unplug the controller, and it keeps the screen awake while you play.

## Leaderboard

The family leaderboard (on the game picker) shows **Puzzles solved**. Each puzzle counts once for each player, the first time they solve it. Replaying a solved puzzle doesn't count again.

## Options

- Add `?fps` to the URL for a frame counter, or `?low` for very weak machines.
- Tuning values are at the top of the script: `SIZES` (names and pairs), `LEVELS`, `OPEN_AHEAD`, `CFG` (how hard the maker tries, the light-up timing) and `PALETTE` (the colours and their symbols).
