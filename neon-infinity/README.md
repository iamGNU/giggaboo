# Neon Infinity

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

An arcade shooter on an endless glowing ∞ track. Your ship rides the figure-eight on its own, around and around, while glitch invaders come at it from every side. You steer along the band and spin your turret to pop them into sparkles. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard and mouse, or a touch screen. A phone works too: hold it sideways. If you use a controller, press any button on it so the browser detects it.

## How it works

- The ship rides the ∞ loop by itself and never stops. Push **along** the track to speed up, or back to slow down (it never stops). Push **across** the track to slide over the band: the ship stays where you leave it.
- The turret turns all the way round. Aim with the mouse, the right stick or your right thumb, or let aim assist pick the nearest glitch.
- New glitches never appear without warning: a marker shows where each one will come in.
- Your ship's hitbox is small. After a hit, the ship turns see-through for a moment and can't be hit again.
- Pops close together build a **combo**. It raises your score multiplier, step by step up to **x8**. A hit ends the combo.
- Bonuses:
  - **Loop Bonus:** a full lap without a hit, and it grows with every clean lap in a row.
  - **No-damage wave:** a whole wave cleared without a hit.
  - **Quick clear:** a wave cleared fast.
- Popping glitches and riding laps fills the **special meter**. When it is full, fire your special.

## Modes

- **Levels:** 50 levels in a 10 × 5 grid.
  - Each level has 3 to 6 waves. Every 5th level is a boss fight, and every 5 levels the world changes.
  - Stars:
    - ★ for a clear
    - ★★ for losing 2 health or less
    - ★★★ for no hits
  - At the start of each level, Mission Control gives a tip about what is coming: **Shubu**, **Tuktuk** or **Aryan**.
- **Infinite:** endless waves that keep growing. The world changes every 5 waves, and every 5th wave is a boss.
- **Boss Mode:**
  - The first three bosses are open from the start. Each one you beat opens the next, and so does reaching it in Levels.
  - **Boss Rush** fights every boss in a row, once every boss fight is open.
- **Time Attack:** two minutes, with the glitches coming faster and faster. Score as much as you can.

## Difficulty

- **Cruise:** 8 health, and the glitches are a little slower. You can't lose: a hit only breaks your combo.
- **Normal:** 5 health. Fair for a casual player.
- **Hard:** 3 health, with quicker, busier glitches that fire more often.

## Controls

| Action | Controller | Keyboard and mouse | Touch (phone sideways) |
|---|---|---|---|
| Steer: speed up or slow down along the track, slide across it | Left stick / D-pad | W A S D or arrow keys | Left thumb: a stick appears where you touch |
| Aim | Right stick | Mouse pointer (aim assist when you use only keys) | Right thumb: drag to aim |
| Shoot | Right stick pushed, or A / ✕ | Hold the left mouse button, or J / Z (aims for you) | Right thumb fires while held, or Auto fire |
| Special | Y / △ or RB / R1 | Space | The big ✦ button, bottom right |
| Pause | Start / Options, or R2 | Esc or P | ‖ button, top right |
| Sound on/off | Back / Create | M | Speaker button, top right |
| Menus | Left stick / D-pad, A to choose, B to go back | Arrows and Enter, Esc to go back | Tap a row |

**Auto fire** in Settings makes the turret fire on its own at whatever it is aiming at. It is on by default on touch screens.

## Glitches

| Glitch | First seen | What it does |
|---|---|---|
| Blip | Level 1 | A small round glitch that drifts toward you |
| Darter | Level 2 | Stops, shows a thin aim line, then dashes straight |
| Weaver | Level 3 | Crosses the screen in a wavy line |
| Orbiter | Level 6 | Circles a loop of the track and spirals inward |
| Splitter | Level 7 | A square that bursts into three Blips |
| Spitter | Level 8 | Keeps its distance, glows, then fires slow orbs |
| Rider | Level 11 | Rides the track at you in one lane: slide aside or pop it |
| Shieldbug | Level 13 | Its front shield turns to face you, and rests now and then. Hit it from the side |
| Swarmlets | Level 17 | A flock of tiny fast glitches |
| Phantom | Level 22 | Fades in and out: pop it while it is solid |
| Bomber | Level 26 | Flies across and drops mines on the track |
| Brute | Level 33 | A big one with armour plates |
| Blinker | Level 42 | Pops onto the track ahead (watch the ring), then charges |

Some glitches are **gold**. A gold glitch always drops a power-up.

## Track hazards

Laser Gates (from level 4), Mines (9), Glitch Blocks (14), Spinners by the crossing (19), Pulse Rings (24), Speed Pads that fling you forward (29), Gravity Wells that bend bolts (34) and Laser Sweeps (39). Gates glow before they close, and Mission Control tells you about each new one.

## Bosses: glitch machines

When you beat a boss, it doesn't explode: it reboots into confetti.

| Boss | Level | How to beat it |
|---|---|---|
| Halo Core | 5 | Pop a satellite in each ring to open the core |
| Loop Serpent | 10 | Rides the track toward you. Slide to another lane, and pop its tail first |
| Prism Warden | 15 | Thin aim lines warn of its beams. Zip across, and shoot the eye while it is open |
| Twin Mirrors | 20 | They copy each other. Pop one and the other speeds up |
| Glitch Titan | 25 | Pop both hands, then the head. Falling blocks show their lines first |
| Halo Core Mk II | 30 | Two rings that spin opposite ways |
| Loop Serpent Mk II | 35 | Splits in two when it gets short |
| Prism Warden Mk II | 40 | Six beams |
| Twin Mirrors Mk II | 45 | They swap loops, and the glow shows where they go |
| Infinity Engine | 50 | Three phases, and the track twists in 3D |

## Power-ups

Shield (takes 2 hits), Speed Boost, Triple Shot, Rapid Fire, Pierce Laser, Magnet (pulls in bits and power-ups), Repair (one more health) and Charge (half a special meter). Some power-ups float on the track ahead, so steer to pick them up.

## Specials

Pick one in the **Hangar**. Each new one unlocks as you clear levels:

| Special | Unlocks | What it does |
|---|---|---|
| Nova Burst | From the start | A ring shockwave pops glitches nearby and clears their orbs |
| Homing Swarm | Level 5 | 12 homing missiles find their own targets |
| Time Warp | Level 10 | Glitches and their orbs move at half speed for 6 seconds |
| Loop Laser | Level 15 | A beam races around the whole track and hits everything near it |
| Orbit Blades | Level 20 | 3 blades circle your ship for 8 seconds |
| Chain Storm | Level 30 | Lightning jumps through up to 15 glitches |

## Ships, badges and daily challenges

- **Ships:** 12 ship skins to unlock by playing (stars, combos, laps, bosses, daily stamps…). Choose one in the Hangar. Skins only change the look.
- **Badges:** 25 achievements, from First Pop to Infinity Master.
- **Daily Challenges:** three small goals every day, the same for everyone on that date. Each one you finish earns a stamp. Nothing is lost if you skip a day.

## Worlds

Neon Grid, Pink Nebula, Circuit City, Crystal Caverns, Solar Storm, Aqua Abyss, Glitch Zone, Hyper Tunnel, Aurora Heights and The Core. The ∞ track breathes, sways, ripples or twists in 3D, depending on the world.

## Saves

- Each player (picked with "Who's playing?" on the game list) has their own:
  - levels and stars
  - bests and boss times
  - ships, specials and badges
  - daily stamps
  - difficulty
- Sound, music, screen shake, Auto fire and Effects are shared by everyone on the device.
- The best Infinite score counts on the family leaderboard, even if you quit the run.

## Options

- **Effects:** Auto, High or Low. Auto switches to lighter drawing on its own when the frame rate drops.
- **Screen shake** can be turned off.
- If the device asks for reduced motion:
  - there is no shake
  - bursts are softer
  - the background moves slower
- Nothing flashes more than 3 times a second.
- Add `?fps` to the URL to show a frame counter, or `?low` for very weak machines.
- Tuning values:
  - **Ship, weapons and combos:** `CFG` at the top of the script.
  - **Difficulty settings:** `DIFF`.
  - **Glitches, hazards, power-ups, specials, bosses, worlds and ships:** `ETYPE`, `OBST`, `PWR`, `SPECIALS`, `BOSSES`, `ENVS` and `SKINS`.
  - **How levels grow:** `makeLevel`.
  - **Bosses' health and attacks:** `BOSS`.

Made for Shubu, Tuktuk and Aryan.
