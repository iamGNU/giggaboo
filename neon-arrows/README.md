# Neon Arrows

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A calm untangling puzzle in neon. The board is packed with glowing arrows, and your job is to send every one of them flying off the edge. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops. There's no timer, no undo to worry about and no way to lose, so it's good for winding down at any age.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it.

## How it works

- Each arrow is a neon ribbon from 1 to 12 cells long. Its **head** shows the way it points, and its body trails behind.
- Pick an arrow. If the straight line from its head to the edge of the board is empty, the arrow glides along its own path and flies out past the edge with a soft rising note.
- If something is in the way, the arrow slides up to it, bumps with a little wobble and slides back. That counts as one **bump**. Nothing else changes, so you can never get stuck: there is always an arrow that can go.
- **Aim lines** (an option on the menu, on by default) show a faint dotted line ahead of the arrow you're pointing at, so you can see where it would go.
- **Hint** lights up one arrow that is free to fly, with its way out, for a couple of seconds. With a controller or keyboard the cursor jumps to it. Hints are free.
- **Restart** puts the whole board back. Once you've freed some arrows it asks for a second press, so a stray tap can't undo your work.
- From level 12, **stones** appear. They never move, and nothing flies through them.
- Clear the board and it ripples with a soft chord, then shows your stars with Next level, Replay and Levels.

## Levels and stars

- Boards are generated and endless. They start at 4×4 with short straight arrows, add bends from level 4, grow to 8×8–10×8 with stones by level 11–30, and reach 13×9 with arrows up to 12 cells long from level 31 onward.
- Each level number always gives the same board, and every board is built so it can be solved.
- Stars: ★★★ for no bumps, ★★ for 1 or 2 bumps, ★ for any clear. Replay a level any time to raise its stars.
- **Levels** shows every level you've reached with its stars, 30 to a page. Pick any of them to play it again.
- Each player (picked with "Who's playing?" on the game list) has their own level, best, stars and half-cleared board, so **Continue** picks up exactly where *you* left off, bumps and all. **Restart from level 1** needs two presses and keeps your stars and best level. Aim lines and sound are shared by everyone on the device.

## Controls

| Action | Controller | Keyboard | Mouse / touch |
|---|---|---|---|
| Pick an arrow | D-pad / left stick | Arrows or W A S D | Point at it. On touch, hold a finger on it to see its path, and slide off to cancel |
| Send it flying | A / ✕ | Space or Enter | Click or tap it |
| Hint | Y / △ | H | Hint button |
| Restart the board | X / □ | R | Restart button |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button (top right) |
| Turn pages on Levels | LB / RB | Q / E, Page Up / Page Down, or arrows at the edge | The arrow buttons at the sides |

All the menus work with any of these inputs: click or tap an option to choose it. B / ○ (or R2) goes back.

## Options

- Add `?fps` to the URL for a frame counter, or `?low` for very weak machines.
- Tuning values are in `CFG` at the top of the script: how long a hint glows, the clear ripple time and the colours. Board sizes, arrow lengths and stones per level are in `levelSpec`.
