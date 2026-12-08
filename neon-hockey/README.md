# Neon Hockey

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

Glowing air hockey for one or two players. Swing your mallet through the puck, bank it off the rails and score in the glowing goal. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## Modes

- **Play vs CPU:** you defend the goal on the left and score in the one on the right. Choose your opponent: **Shubu** (an all-rounder), **Tuktuk** (loves to attack), **Aryan** (loves bank shots) or **Comet** (guards the goal). Your wins and losses are saved for whoever is picked in "Who's playing?" on the game list.
- **2 Players:** two people on one device, each mallet in its own half. Any mix of controllers, keyboard, mouse and touch works (see below).
- **Match length:** first to 5, 7 (the default) or 10 goals, or **Free play** with no score limit. In free play, choose End match from the pause menu when you're done.

## How it plays

- Each mallet stays in its own half of the table.
- A moving mallet hits harder: swing right through the puck to send it flying. A still mallet just blocks.
- The puck bounces off the rails, and the rails light up where it hits. Bank shots off the rails are a great way to get past a defender.
- After a goal there's a short celebration, then the puck is served, still, to the player who let the goal in.
- If the puck crawls to a stop on one side for a few seconds, it drifts gently to the middle, within reach of both players.
- The result card shows the score, everyone's fastest shot (in km/h, just for fun), saves, hits and the longest rally. Choose **Rematch** to play again.

## Difficulty (vs CPU)

- **Easy** (the default): a slower puck and a friendly opponent who reacts late, often goes the wrong way and misses the target.
- **Normal:** a quicker puck, and an opponent who hits back and saves more.
- **Hard:** a lightning puck, sharp blocks, bank shots and smart aiming.

In 2 players, **Puck speed** (Calm, Normal or Fast) sets how fast the puck can go.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Move your mallet | Left stick (analog) or D-pad | W A S D or the arrow keys | Move the mouse: the mallet follows it | Drag your finger: the mallet follows it, a little ahead so you can see it |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |
| Menus | D-pad or stick, A to choose, B to go back | Arrows, Enter, Esc | Click | Tap |

### Two players on one device

| | Player 1 (left) | Player 2 (right) |
|---|---|---|
| Keyboard | W A S D | Arrow keys |
| Controllers | Controller 1 | Controller 2 |
| Mouse | Yes (you can switch it to the right) | |
| Touch | Drag in the left half | Drag in the right half (both at once is fine) |

With only one controller, it plays the right side, so a controller player can face someone on the keyboard, mouse or touch screen. You can switch the single controller and the mouse to the other side on the 2 Players screen.

All the menus work with any of these. The How to Play screen and the hints show the controls for whatever you used last. The game pauses when you switch tabs or unplug a controller, and it keeps the screen awake while you play.

## Leaderboard

Every match you win against the CPU (first to 5, 7 or 10, at any difficulty) adds one to your **Wins** on the Giggaboo leaderboard, under the player picked on the game list. 2-player matches and free play aren't counted.

## For slower computers

Add `?low` to the address (for example `index.html?low`) to draw at a lower resolution with fewer sparks. Add `?fps` to show the frame rate.
