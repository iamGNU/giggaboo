# Neon Golf

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

Mini golf under the stars. Roll a glowing ball round neon walls, bumpers, slopes, sand, water, portals and spinning sails, and into the cup. There's no timer and no way to fail. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## Modes

- **Play a Course:** pick a course and play its 9 holes in a row, from hole 1. At the end there's a scorecard with your strokes on every hole, your total against par, and your best round on that course.
- **Practice:** play any hole you've reached, as often as you like. Finishing a hole (in a course or in Practice) opens the next one.

Best rounds, holes reached, best scores per hole and holes in one are saved for whoever is picked in "Who's playing?" on the game list, so each player has their own. Sound and difficulty are shared.

## The courses

**Glowworm Garden** (par 23), nine gentle holes that bring in one new idea at a time:

1. First Glow: a straight green to start
2. Round the Bend: bank it off the slanted wall
3. Bumper Hello: round bumpers kick the ball away
4. Zig Zag: bank shots round two walls
5. Sandy Toes: sand slows the ball right down
6. Gentle Hill: a slope, shown by moving arrows
7. Shubu's Shortcut: the long way round, or the narrow gap?
8. Pond Hop: go round the pond, or bank past it
9. Goalie Glow: a goalie slides in front of the cup

**Tuktuk's Toybox** (par 24), nine playful holes full of moving parts:

1. Spin Cycle: slip past the turning sails
2. Portal Pair: roll into one portal and out of the other
3. Pinball Party: seven bumpers
4. Slider Gate: a block slides up and down in the gate
5. Aryan's Orbit: the cup sits inside a turning ring; wait for the opening
6. Splash Bridge: stay on the bridge over the water
7. Roller Waves: down, up, then uphill to the cup
8. Twin Spinners: two sets of sails
9. Grand Toybox: a bit of everything

## How it plays

- **Aim, then putt.** The longer you hold (or the further you pull back), the harder the putt.
- **Walls** bounce the ball, so bank shots work. **Bumpers** kick it away. **Arrows** are slopes that push the ball the way they point. **Sand** slows it right down.
- **Water:** *Splash!* The ball comes back to where you putted from, with one extra stroke.
- **Portals** come in pairs: the ball keeps its speed and direction as it comes out of the other one.
- **Moving parts** (sliders, spinners and the turning ring) can bump the ball even while it's resting. That never costs a stroke.
- **The cup** catches a ball that's rolling slowly enough. Too fast, and it rolls over.
- **No fails:** after 10 strokes on a hole, the ball hops into the cup by itself: *Let's try the next one*.
- **Holes in one** get fireworks and a chime, and a gold star on the scorecard and in Practice.

The par and your strokes are shown at the top. Scores below par are a *Birdie* (one under) or an *Eagle* (two under).

## Difficulty

- **Easy** (the default): a dotted line shows where the ball will roll, up to its first bounce and a little after, and the cup pulls in balls that stop close to it.
- **Normal:** no dotted line, and the ball has to be a little slower to drop.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Aim | Left stick (points the way) | ← → (or A D) | Drag back from anywhere | Drag back from anywhere |
| Fine aim | D-pad ← →, LB / RB (L1 / R1) | Shift + ← → | Pull further away | Pull further away |
| Power and putt | Hold A / ✕, let go | Hold Space (or Enter), let go | The pull length, let go | The pull length, let go |
| Cancel a putt | B / ○ | Backspace | Let go near where you started | Let go near where you started |
| Next hole | A / ✕ | Space | Click | Tap |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |

Mouse and touch work like a slingshot: press anywhere, pull back away from where you want the ball to go, and let go. The keyboard and controller power meter fills up and then eases back down while you hold, so you can wait for the power you want.

All the menus work with any of these: click or tap an option to choose it. The How to Play screen and the hints during play show the controls for whatever you used last. The game pauses when you switch tabs or unplug the controller, and it keeps the screen awake while you play.

## Saved on this device

Your difficulty and sound choice, your best round on each course, your best score on every hole, which holes you've aced, and how far you've got in each course.

## Leaderboard

Neon Golf's board counts **holes in one**. Every hole in one counts, in a course or in Practice, for whoever is picked as the player on the game list.

## For slower computers

Add `?low` to the address (for example `index.html?low`) to draw at a lower resolution with fewer stars. Add `?fps` to show the frame rate.
