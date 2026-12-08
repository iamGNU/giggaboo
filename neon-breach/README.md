# Neon Breach

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A simple first-person shooter in neon. It's one HTML file: no install, no downloads, no internet, and no 3D library. It uses a classic raycasting renderer on a plain 2D canvas, so it runs smoothly on old laptops.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard and mouse, or a touch screen (a phone or tablet held sideways). Press any button on your controller so the browser detects it. With a mouse, click the game once to capture the mouse for aiming.

## Goal

Each level is a small neon maze. Destroy every enemy to open the **exit portal**, then walk into it.

There are 10 levels. Clearing one unlocks the next, and you can replay any level you've reached from the menu. The levels you've unlocked and your best time for each level are saved for each player (the name picked under "Who's playing?" on the game list).

| # | Level | What's there |
|---|---|---|
| 1 | Warm-up | A few drones while you learn the controls |
| 2 | Crossfire | Sentries cover the corridors |
| 3 | The Yard | An open yard, and the first brutes |
| 4 | The Maze | Winding walls with every kind of enemy |
| 5 | The Core | Boss fight: the Core fires spreads of shots and calls in drones |
| 6 | The Hangar | An open arena full of pillars, where you meet the Splitter |
| 7 | Live Wire | Long straight corridors watched by sentries |
| 8 | Watchtowers | Sentries inside small towers with windows, around a courtyard |
| 9 | The Foundry | Three furnace halls packed with brutes |
| 10 | Prime Core | Get past the guards, then break the Prime Core's shield (final boss) |

If you beat The Core before levels 6 to 10 were added, level 6 is already unlocked for you.

## Controls

| Action | Controller | Keyboard + mouse | Touch |
|---|---|---|---|
| Move / strafe | Left stick | W A S D (↑ ↓ also move) | Put your left thumb anywhere on the left half and drag: a stick appears under it |
| Look / turn | Right stick | Mouse (click to capture), or ← → / Q E | Drag anywhere on the right half |
| Shoot (hold) | RB / R1 | Left click, Space or J | Hold **FIRE** (bottom right); slide the same thumb to aim while firing |
| Sprint | LB / L1 or click the left stick | Shift | Push the stick all the way up |
| Map on/off | Y / △ | Tab or F | **MAP** button, top right |
| Pause | Start / Options or R2 | Esc or P | ‖ button, top right |
| Sound on/off | Back / Create | M | Speaker button, top right |

On a controller or a touch screen, aiming has light assistance: the shot is a little forgiving, and turning slows slightly while your crosshair is on an enemy. You only aim left and right (there's no looking up or down), so the right stick or a sideways drag is all you need. **Look speed** in the menu changes how fast you turn.

The touch controls only appear once you touch the screen, and the menus work by tapping. The black bars beside the game on a wide phone count too, so you can rest your thumbs there.

## Enemies

| Enemy | Looks like | Behaviour |
|---|---|---|
| Drone | Red orb | Rushes you and zaps at close range (3 hits) |
| Sentry | Purple diamond | Keeps its distance and fires pink shots; it glows just before firing (3 hits) |
| Brute | Orange cube | Slow and tough (6 hits), hits hard |
| Splitter | Yellow cracked triangle | Rushes you like a drone (4 hits), then breaks into two drones when destroyed |
| The Core | Big magenta hexagon | Boss of level 5: fires spreads of shots and calls in drones, which shut down when it's destroyed |
| Prime Core | Big blue hexagon | Final boss on level 10 (80 hits). At two thirds and one third of its health it raises a shield and calls in three drones. Shots can't hurt it while the shield is up, and it stops firing. Destroy the drones to break the shield |

## Tips

- Keep strafing sideways to dodge pink shots.
- Green crosses restore 40 health.
- Red arcs around the crosshair show which direction damage came from.
- The minimap (top right) shows the walls, health packs and, once it opens, the exit.

## Options

- Add `?fps` to the URL for a frame counter, or `?low` to use fewer rays on very weak machines.
- Levels are plain text maps in `LEVELS` near the top of the script. `#` `%` `&` `$` are walls in different colours, `P` is the start, `E` is the exit, `D` `S` `B` `X` `C` `Z` are enemies (drone, sentry, brute, splitter, the Core, the Prime Core) and `H` is health. A level can also have a `tip` (shown when it starts) and a `clearNote` (shown when it's cleared). Tuning values are in `CFG` and `ETYPE`.
