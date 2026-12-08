# Neon Bricks

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A neon brick breaker. Bounce a glowing ball off your paddle and smash pictures made of bricks: a heart, a smiley, a rocket, a castle, a rainbow and more. Catch the power-ups that fall out. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## Modes

- **Classic:** three lives, a score and combos. Lose the ball past your paddle and you lose a life. When the lives run out, your score goes on the leaderboard.
- **Relax:** a glowing floor sends every missed ball back up. There are no lives and no score, just bricks to smash, level after level. The next level starts on its own after a few seconds.

Both modes start with a list of levels. Pick any level you've reached. Clearing a level in either mode opens the next one.

## Levels

There are 15 handmade levels, then **Endless**: a new level each time, harder as you go.

| # | Level | # | Level | # | Level |
|---|---|---|---|---|---|
| 1 | Hello Bricks | 6 | Checkers | 11 | Flower |
| 2 | Heart | 7 | Kitty | 12 | Fish |
| 3 | Smiley | 8 | Aryan's Castle | 13 | Sailboat |
| 4 | Waves | 9 | Diamond | 14 | Pillars |
| 5 | Tuktuk's Rocket | 10 | Shubu's Rainbow | 15 | Crown |

## Bricks

- Most bricks break in one hit. Bricks with a ring inside take two hits, and two rings mean three. A hit brick cracks and dims.
- Grey striped **steel** bricks never break. Bounce the ball off them.
- Clear every breakable brick to finish the level.

## The ball

- Where the ball meets your paddle sets its angle: the middle sends it straight up, and the ends send it out wide.
- The ball speeds up slowly during a level. It slows down again when you lose a ball or start a new level.
- The ball never gets stuck. If it hasn't hit a brick for a while, it gets a small nudge. When only a few bricks are left, it leans toward them a little.

## Power-ups

Capsules fall out of broken bricks. Catch them with your paddle.

| Capsule | What it does |
|---|---|
| Wide paddle (↔, blue) | A longer paddle for 18 seconds |
| Multi-ball (three dots, pink) | Two more balls |
| Slow ball (snail, green) | A slower ball for 12 seconds |
| Sticky paddle (magnet, yellow) | The ball sticks to the paddle. Move to aim, then launch it. It launches on its own after a moment |
| Lasers (two arrows, orange) | Your paddle fires lasers for 10 seconds |
| +1 life (heart, red) | One more life (Classic only, up to 6) |
| Shrink (grey striped) | A shorter paddle for 10 seconds. Let it fall! |
| Rush (grey striped) | A faster ball for 8 seconds. Let it fall! |

The grey striped capsules only fall on Normal and Hard, and never in Relax. The icons along the top show which power-ups are on, with a bar for the time left.

## Scoring (Classic)

- A brick is worth 10 points for each hit it took (10, 20 or 30). A hit that only cracks a brick is worth 5.
- **Combo:** each brick a ball hits before it comes back to your paddle adds to its combo. Every 4 in a row raises the multiplier (×2, ×3, up to ×5). The sound rises with the combo.
- Catching a helpful power-up is worth 50. Clearing a level adds a bonus of 250 plus 50 for each level number.

## Difficulty

- **Easy** (the default): a gentle ball and a wide paddle. Only helpful power-ups.
- **Normal:** a quicker ball and a shorter paddle. The odd grey striped capsule.
- **Hard:** a fast ball and a short paddle.

Your best Classic score is kept for each difficulty.

The levels you've reached and your bests are saved for each player (the name picked on the game list), so everyone sharing a device keeps their own. On a player's first visit the game copies this device's earlier progress over. Sound and difficulty are kept for the whole device.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Move the paddle | Left stick (push further to go faster) or D-pad | ← → or A D | Move the mouse: the paddle follows it | Drag anywhere: the paddle follows your finger |
| Move faster | Push the stick all the way | Hold Shift | | |
| Launch the ball | A / ✕ (X or RB too) | Space (or ↑, W, Enter) | Click | Tap |
| Fire lasers | Hold A / ✕ | Hold Space | Hold the button | Keep a finger down |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |

On a touch screen the paddle sits above your finger, so your finger doesn't hide it. A faint rail along the bottom shows where your finger is.

All the menus work with any of these: click or tap an option to choose it. On the Level Cleared and Game Over cards, B / ○, Esc or R2 goes back to the main menu. The How to Play screen and the hints during play show the controls for whatever you used last. The game pauses when you switch tabs or unplug the controller, and it keeps the screen awake while you play.

## Leaderboard

The leaderboard on the game picker shows each player's **best score** in Classic. A score is saved once when a run ends: when the lives run out, or when you choose Start again or Quit from the pause menu, or Main menu (or Back) after clearing a level. Relax never adds to the leaderboard.

## For slower computers

Add `?low` to the address (for example `index.html?low`) to draw at a lower resolution with fewer sparks. Add `?fps` to show the frame rate.
