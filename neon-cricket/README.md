# Neon Cricket

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

Arcade cricket under the lights. Bat from behind the stumps, watch your shots fly across the ground from above, then bowl to a CPU team. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

Your team is **Team Giggaboo**: Shubu, Tuktuk and Aryan bat, and take an over each when you bowl.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## Modes

- **Match:** Team Giggaboo against a CPU team (the Comets, Fireflies, Moonbeams or Sparklers). Pick 1, 2 or 3 overs and whether to bat or bowl first. Each side has 3 wickets. After the first innings there's a short scorecard, then the other team chases. On that scorecard, B, Esc or R2 first picks *Quit to menu* and a second press quits, so nobody loses a match by accident. Your wins and losses are saved.
- **Super Over:** if a match is tied, each side gets one more over (6 balls, 2 wickets). The side that batted second bats first. If the Super Over is tied too, there's another one, up to three. After that the match is a tie.
- **Cup:** the Neon Cup is a knockout against three of the CPU teams: a quarter-final, a semi-final and the final. Win to go through to the next round. If you lose, you replay that round, so you never have to start again. Win the final to lift the cup, with fireworks. *New cup* (press it twice) draws a fresh set of rivals.
- **Chase:** ten batting challenges, from 8 runs off 6 balls up to 36 off 12 with a single wicket. Clear a level to unlock the next one. You can replay any level you've unlocked.
- **Nets:** relaxed batting practice with no outs. Misses don't matter. Your runs, sixes and longest hit (in metres) are tracked, and your best ones are saved.
- **Clubhouse:** choose Team Giggaboo's shirt colour and the stripe across it, see your trophy cabinet, and look at your career stats: runs, fours, sixes, wickets, best innings, best bowling, highest total, longest hit, Super Overs won, hat-tricks and cups.

Wins, cleared Chase levels, Nets bests, cup progress, career stats and your kit are saved for whoever is picked in "Who's playing?" on the game list, so each player has their own. Sound, difficulty and match settings are shared. Career stats count Match, Cup and Chase. Only the longest hit counts Nets as well.

## Celebrations

- A batter who reaches 25 or 50 raises the bat, and the next ball waits a moment for the cheers.
- After a wicket the fielders jump and throw their arms up.
- Two wickets in two balls by the same bowler puts them *on a hat-trick*. A third in a row is a **hat-trick**, with fireworks.
- Every now and then the crowd does a wave around the stands. (Turned off if your device asks for reduced motion.)

## Batting

- The bowler runs in and the ball bounces once on the pitch. Its shadow shows how high it is.
- **Timing decides the shot.** Swing early and you pull it to the leg side (left). Swing late and you cut it to the off side (right). Perfect timing hits it straight back past the bowler, as hard as you can. The game tells you: *Early*, *Perfect!* or *Late*.
- Hold left or right as you swing to steer the shot a little.
- **Along the ground** is safe: it can't be caught. **In the air (lofted)** can clear the rope for six, but a mistimed one can be caught.
- On **Easy**, a ring shows where and when the ball will reach you: swing as the ball fills the ring. If you swing far too early, you get another go.

## Scoring

- Over the rope without bouncing: **SIX**.
- Along the ground (or after a bounce) to the rope: **FOUR**.
- Otherwise 0 to 3 runs, depending on how long the fielders take to get the ball back.
- Out **bowled**: you miss and the ball hits the stumps.
- Out **caught**: a fielder catches a ball in the air, or the keeper catches an edge.
- There are no LBWs, run-outs, wides or no-balls.

After a hit the view switches to the whole ground from above, with the ball's path, where it will land, and the fielders chasing it. Press A, B, X or Y (or tap) to skip ahead.

## Bowling

- Move the marker on the pitch to choose where the ball bounces (the line and the length). The pitch shows full, good length and short.
- Choose **pace** (fast, with a little movement) or **spin** (slower, and turns after the bounce).
- The CPU batter scores most off full tosses, short balls and wide ones. A good length on the stumps is hardest to score off. Bowling the same ball again and again makes it easier to hit, so mix it up.
- Fielding is automatic.

## Difficulty

- **Easy** (the default): slower balls, a wide timing window, the guide ring, a second swing after a miss, kind fielders and gentler CPU batters. Outs are rare.
- **Normal:** quicker balls and sharper fielders, no guide ring.
- **Hard:** fast bowling, a tight timing window, safe hands in the field and clever CPU batters.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Hit along the ground | A / ✕ | Space (or Enter, J) | Left click | Tap |
| Hit in the air (lofted) | B / ○ or Y / △ | Shift or K | Right click | **LOFT** button (bottom right) |
| Steer the shot | Hold the stick left or right | Hold ← → (or A D) | Click left or right of the middle | Tap a side of the screen, or rest a thumb on a side while the bowler runs in |
| Aim (bowling) | Left stick or D-pad | Arrow keys or W A S D | Point at the pitch | Drag anywhere |
| Pace or spin | X / □ | Q | Click the PACE / SPIN chip | Tap the PACE / SPIN chip |
| Bowl | A / ✕ | Space | Click | **BOWL** button (bottom right) |
| Skip ahead after a shot | A, B, X or Y | Space | Click | Tap |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |

All the menus work with any of these: click or tap an option to choose it. The How to Play screen and the hints during play show the controls for whatever you used last. The game pauses when you switch tabs or unplug the controller, and it keeps the screen awake while you play.

## For slower computers

Add `?low` to the address (for example `index.html?low`) to draw at a lower resolution with fewer crowd lights. Add `?fps` to show the frame rate.
