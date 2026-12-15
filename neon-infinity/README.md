# Neon Infinity

**Game idea:** Aryan · **Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A first-person survival shooter in a neon city under alien invasion. A mothership hangs in the sky, portals and tractor beams keep dropping aliens into the arena, and they never stop coming. Dash past their attacks, pick an upgrade after every wave, face a boss every ten waves and see how long you can hold out. Popped aliens burst into sparkles: no gore, no blood. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard and mouse, or a touch screen. A phone works too: hold it sideways. If you use a controller, press any button on it so the browser detects it.

## How it works

- Aliens arrive all the time. Every portal and tractor beam glows for a second before an alien comes through, and they never appear right next to you.
- A **wave** lasts 30 to 45 seconds. Each wave brings aliens a little faster, tougher and harder-hitting (it levels off later on), and up to 40 can be in the arena at once. New kinds of alien join as the waves go on.
- At the end of every wave, time stops and you **pick one of three upgrade cards**. Rare and epic cards glow.
- Every **10th wave** is a boss. Every wave ending in **5** sends a **champion**: a big, tough alien with a crown.
- From wave 12 (wave 16 on Easy, wave 8 on Hard), some aliens are **elites** with a coloured aura and an icon over their head: **Swift** (faster), **Armoured** (takes half damage), **Shielded** (a bubble to break first), **Splitting** (splits in two) and **Regenerating** (heals itself).
- **Combo:** pop aliens quickly to raise the score multiplier, up to x8. Getting hit knocks it down two steps.
- When your health runs out, the run is over: you see your stats and can **Retry** straight away.
- The **radar** (top left) shows aliens by colour, with a ring round elites. Arrows at the screen edge point to aliens you can't see, and red marks round the crosshair show where a hit came from.
- Radio voices from Command, **Shubu**, **Tuktuk** and **Aryan**, call out every new kind of alien the first time it arrives, with a tip.

## Controls

| | Controller | Keyboard and mouse | Touch (phone sideways) |
|---|---|---|---|
| Move | Left stick | W A S D | Drag on the left half |
| Look | Right stick | Mouse (click to capture it), or ← → / Q E | Drag on the right half |
| Fire | RB | Left click or J | Hold **FIRE** (slide it to aim too), or turn on Auto-fire |
| Dash | LB or A | Space | **DASH** |
| Sprint | Click the left stick (L3) | Hold Shift | Push the stick all the way |
| Swap blaster | Tap Y, or D-pad ← → | 1 – 3 or the mouse wheel | Tap the blaster button |
| Blaster wheel | Hold Y, aim with a stick, let go | | Hold the blaster button, slide, let go |
| Reload | X | R | **RLD** |
| Pause | Start or R2 | Esc or P | ‖ |
| Sound on/off | Back | M | Speaker button |

- **Dash** has 2 charges that recharge in 2.5 seconds each. While dashing you can't be hurt, so you can dash right through a blast or a beam.
- Time slows down while the blaster wheel is open.
- **Aim assist** (on by default) widens the hit area a little (more with a controller or touch), and with a controller or touch it gently slows your aim over an alien.

## Blasters

You carry up to three. Everyone starts with the Pulse Rifle; the others come from upgrade cards, or as a starting weapon once unlocked.

| Blaster | How it works |
|---|---|
| Pulse Rifle | Never runs out, but it heats up: let go before it overheats |
| Scatter Gun | A wide blast of pellets. Best up close |
| Ripper | A fast blaster that sprays bolts |
| Rail Lance | Hold to charge, then a beam through every alien in line |
| Nova Launcher | Orbs that burst over a wide ring |
| Arc Caster | Lightning that leaps from alien to alien |

## Upgrade cards

Common: Power Cells (+15% damage), Quick Trigger (+12% fire rate), Armour Plating (+20 max health), Jet Boots (+8% speed), Dash Coils (faster dash recharge), Sharp Eye (crits), Big Magazines, Tractor Field (pick-ups fly to you from further away) and Med Pack (heal 45).
Rare: Nano Repair, Extra Dash, Barrier Shield, Repair on Pop, Long Charge (power-ups last longer), Pierce Rounds, and the Scatter Gun and Ripper.
Epic: Ricochet, Explosive Rounds, Chain Spark, and the Rail Lance, Nova Launcher and Arc Caster.

## Pick-ups

Popped aliens sometimes drop **health**, **ammo** or a **power-up**:

| Power-up | What it does |
|---|---|
| Overdrive | Double damage for 10 seconds |
| Rapid | Faster fire and no heat for 10 seconds |
| Shield Bubble | Soaks up hits for 12 seconds |
| Time Slow | Aliens slow right down for 6 seconds |
| Magnet | Pulls in every pick-up for 12 seconds |
| Nova | Pops everything near you at once |

## Aliens

| Alien | Arrives from | Tip |
|---|---|---|
| Skitterling | wave 1 | Small and quick: pop it before it reaches you |
| Zorb | wave 1 | Glows before it throws a plasma blob: step aside |
| Leapling | wave 3 | Zig-zag hops: aim where it lands |
| Buzzer | wave 5 | Screeches, then dives: dash out of the way |
| Shellback | wave 7 | Its shell blocks shots: circle round it, or hit it when it opens |
| Seer | wave 9 | Its aim beam charges, then it fires: break line of sight or dash |
| Gloop | wave 11 | Splits into three Skitterlings when popped |
| Puffer | wave 13 | Puffs up, then pops. Pop it at range: the blast hurts aliens too |
| Mender | wave 15 | Heals other aliens with a beam: pop it first |
| Phaser | wave 17 | Teleports: the shimmer shows where it appears next |
| Spitter | wave 19 | Lobs goo at the rings on the floor: step out of them |
| Brood Pod | wave 22 | Hatches mini Buzzers until you pop it |
| Shade | wave 25 | A cloaked shimmer, solid only when it strikes |

Every attack from a distance is shown before it comes: a glow, a charging beam, a ring on the floor or a screech.

## Bosses

A warning banner and an alarm come first, then the boss arrives by tractor beam with its own music and a health bar at the top. They take turns, and each comes back stronger the next time round.

- **Stomper** (wave 10): stomps send rings of shockwave across the floor, and it fires volleys of spore rockets you can shoot down.
- **The Overseer** (wave 20): a giant eye behind armour plates that grow back. It sweeps a beam across the arena.
- **The Brood Queen** (wave 30): hatches mini Buzzers and lobs goo. Her body shrugs off half of every hit, so pop the glowing sacs on her: each one takes a big chunk of her health (they grow back).
- **The Twin Seers** (wave 40): two Seers that share the fight and cross their beams. When one pops, the other gets angry.
- **Mothership Overlord** (wave 50): fires rings of bolts, beams down troops and sends decoy copies of itself.

## Arenas

| Arena | | Unlocks |
|---|---|---|
| Grid Plaza | Wide open, with pillars to circle round | Open from the start |
| Neon Alley | Long lanes between tall buildings and holo-signs | Reach wave 10 in Grid Plaza |
| Reactor Core | A ring of corridors round a glowing core | Reach wave 10 in Neon Alley |
| Sky Deck | A rooftop right under the mothership, with low walls all round | Reach wave 10 in Reactor Core |
| Hive Labs | Tight, twisty labs grown over with crystals | Reach wave 10 in Sky Deck |

Every arena is one connected loop with no dead ends.

## Modes and difficulty

- **Endless:** pick an arena and a difficulty, and hold out as long as you can.
- **Daily Run:** today's arena and upgrade offers are the same all day on this device, on Normal, and change tomorrow. Play it as often as you like.
- **Easy:** 150 health, the waves climb more slowly, aliens move at about 80% speed and hit softer, and bosses have less health.
- **Normal:** properly challenging.
- **Hard:** the waves climb faster, aliens move a little faster and hit harder, elites come sooner and more often, and bosses have more health.

## Progress and saves

Progress is kept per player, on this device. The player is the name chosen on the Giggaboo game list. Each player has their own best wave and score for every arena and difficulty, total aliens popped, unlocked arenas, starting weapons (Scatter Gun at wave 15, Ripper at wave 25, chosen under **Loadout**), 21 achievements with progress bars, and their best Daily Run for today. Sound, music and effects settings are for the whole device.

The best score goes to the Giggaboo leaderboard when a run ends, including when you quit from the pause menu.

## Settings

Difficulty, Look speed, Aim assist, Auto-fire on touch, Music, Sound effects, Screen shake and Effects quality (Auto, High or Low; Auto switches to Low by itself if the game runs slowly). If the device asks for less motion, there's no screen shake or view bob, and flashes are softer.

## Tuning notes

- Add `?fps` to the URL for a frame counter, or `?low` for fewer rays and lighter effects on very weak machines.
- The values to tune are near the top of the script: `CFG` (player, dash, touch), `DIFF` (the three difficulties), `ATYPES` (aliens), `AFFIX`, `BTYPES` (bosses), `WEAPONS`, `UPGRADES` and `POWERS`. How the waves climb is in `setWaveScaling()`: health, damage and speed rise with each wave and level off later, and the spawn rate and the number of aliens at once rise up to a cap of 40.
- Arenas are plain text maps in `MAPS`. The legend is in the comment above them.

Made for Shubu, Tuktuk and Aryan.
