# Neon Bowling

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

Glowing ten-pin bowling for the whole family. Line up behind the ball, aim down the lane, fill the power meter and watch the pins fly, up close. One to four players take turns on one device, with real scoring and a scorecard after every frame. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## Players

Choose **Play**, then set up the game:

- **Players:** 1 to 4, taking turns on one device (pass and play). Each player bowls a whole frame, then passes it on.
- **Names** come from the player list on the game picker (Shubu, Tuktuk and Aryan to start with), plus Guest. Player 1 starts as whoever is picked on the game picker.
- **Ball:** each player picks a colour.
- **Level:** each player picks their own, so a little one can have bumpers while a grown-up doesn't.
- **Game:** a full game of 10 frames, or a **quick game** of 5.

Your choices are remembered for next time.

## Levels

- **Easy** (the default): **bumpers** along the gutters bounce the ball back, so there are no gutter balls. The aim stays still and the power meter is slow.
- **Normal:** no bumpers, and the aim sways a little, so set it at the right moment.
- **Pro:** no bumpers, a swaying aim, a quick power meter and a shorter aim line.

## How it plays

1. **Move:** slide the ball left or right along the foul line.
2. **Aim:** turn the arrow toward the pins. The dotted line shows where the ball will roll.
3. **Power:** the meter fills and empties; set it when it's high. Harder balls carry more pins.
4. **Curve it:** while the ball rolls down the first half of the lane, hold left or right to put a curve on it. The dotted path shows where it will bend.

The camera follows the ball down the lane and watches the pins up close. Pins wobble, topple and scatter off each other and the side walls, then the sweep clears the fallen ones for your second ball.

Aim just beside the head pin (the front pin) for the most strikes; a dead-centre ball at full power often strikes too. Light, glancing hits tend to leave splits.

## Scoring

Real ten-pin scoring, with the marks on the scorecard:

- **Strike (X):** all ten pins with the first ball of a frame. It scores 10 plus your next two balls.
- **Spare (/):** all ten with the two balls of a frame. It scores 10 plus your next ball.
- **Open frame:** the pins you knocked down. A miss is shown as **-**.
- **The last frame:** a strike or spare there earns one or two bonus balls. Twelve strikes in a row is a perfect game: **300**.
- **Splits** (the head pin down and the pins left standing apart, like 7-10) are circled on the scorecard.

Two strikes in a row is a **Double**, three a **Turkey**. Strikes and spares set off a light show.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Move the ball | Left stick or D-pad ◀ ▶ | ← → (or A D) | Move the mouse | Slide the ball sideways |
| Aim | Left stick or D-pad ◀ ▶ | ← → | Point at the lane | The direction of your swipe |
| Set each step | A / ✕ | Space or Enter | Click | (one swipe does it all) |
| Power | A / ✕ when the meter is high | Space when the meter is high | Click when the meter is high | How fast you swipe |
| All in one go | | | Drag back from the ball and let go | Swipe the ball up the lane |
| Curve (while it rolls) | Hold LB / RB (L1 / R1), or the stick | Hold ← or → | Hold the ◀ ▶ curve buttons | Hold the ◀ ▶ curve buttons |
| Back a step | B / ○ | Backspace | Right click | |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |

All the menus work with any of these: on a choice like a name or a level, ← → (or a tap on its left or right side) changes it. The How to Play screen and the hints during play show the controls for whatever you used last (on a touch screen, How to Play lists just the touch controls, in bigger text). The game pauses when you switch tabs or unplug the controller, and it keeps the screen awake while you play.

## Saved on this device

Your sound choice, the number of players, each player's name, ball and level, the game length, and each name's best 10-frame game.

## Leaderboard

Neon Bowling's board keeps each player's **best score**. A finished 10-frame game by one player counts, once, for the player picked on the game picker. Games with 2 to 4 players, quick games, and games left early aren't counted.

## For slower computers

Add `?low` to the address (for example `index.html?low`) to draw at a lower resolution with fewer sparks. Add `?fps` to show the frame rate.
