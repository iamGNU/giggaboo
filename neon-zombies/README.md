# Neon Zombies

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A first-person adventure for all ages. The Gloom has made the whole town sleepy, and spooky glowing zombies shamble through the dark streets. Your glow blasters don't hurt anyone: they cure zombies back into happy townsfolk, who thank you and drop coins. It's spooky but never gory: no blood, no jump scares, and base camp is always a safe, friendly place.

It's one HTML file: no install, no downloads, no internet, and no 3D library. It uses a raycasting renderer on a plain 2D canvas, so it runs smoothly on old laptops.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard and mouse, or a touch screen (a phone or tablet held sideways). Press any button on your controller so the browser detects it. With a mouse, click the game once to capture the mouse for aiming.

## Base camp and the Glow Shop

Between areas you're at **base camp**. The town map shows every area: cleared ones glow, the next one says NEW, and the rest are still gloomy. Pick an area and choose **Go**. Everyone you rescue comes back to camp and cheers.

The **Glow Shop** is an ice-cream van. Spend coins on:

- **Blasters** (you keep them forever): Fizz Blaster 150, Splash Shotgun 300, Bubble Bomber 500, Frost Fan 650, Rainbow Beam 900, Star Rail 1,200, Confetti Cannon 1,600.
- **Upgrades** for each blaster: Power, Clip and Reload, three levels each.
- **Gear**: Glow Shield (+25 shield a level), Sneakers (+8% speed a level) and Magnet (pulls coins from further away).
- **Glow refill**: fills every blaster for 15 coins. Camp always tops each blaster up to half, and ammo crates in the areas add more.

The Glow Pistol never runs out, and every area can be cleared with it.

Change tabs with LB / RB, Q / E or left / right. On **Upgrades**, left / right first pick which blaster to upgrade, then move on to the next tab.

## Areas

Clear an area's goals to open its **exit gate**, then walk through it. Zombies start in new places every visit, and the ones that come later appear from random hidden spots, so no two runs play the same. Each clear opens the next area, and you can replay any area for more coins and its three secret stars. On the **Area clear** screen, B / Esc goes back to base camp (after the last area, you see the whole town first).

| # | Area | Goals |
|---|---|---|
| 1 | Maple Lane | Cure 4 zombies, then rescue the survivor in the shop |
| 2 | Bumblebee Park | Rescue 3 survivors among the hedges and ponds |
| 3 | Page-Turner Library | Find the gate key in the reading room, then open the archive |
| 4 | Marshmallow Mall | Turn on 2 power switches, then cure Baker Bigbun (boss) |
| 5 | Lantern Harbour | Cure the zombies on the pier, then rescue 2 sailors |
| 6 | Twinkle Funfair | Switch on the carousel and stay close to it through 5 waves |
| 7 | Fizzpop Factory | Find the gate key, then turn on 3 power switches |
| 8 | Gloom Tower | Light 2 glow beacons, then cure the Gloom King (final boss) |

Coins come from cured zombies, rescues and stars. Clearing an area adds a clear bonus, plus a bonus for not being hugged and one for being quick. Coins left on the ground are swept up for you.

### Rescuing survivors

Survivors are stuck asleep in a Gloom bubble, and waking them takes work:

1. Walk up and press **Use** to start the wake-up. A ring fills above them while you stay close.
2. The Gloom sends sleepy zombies from hidden spots, two or three waves of them. Step too far away and the ring stops filling.
3. A zombie that reaches the survivor knocks the ring back, so glow them before they get there.
4. When the ring is full and the Gloom's zombies are cured, the bubble pops and the survivor heads to base camp.

## Controls

| Action | Controller | Keyboard + mouse | Touch |
|---|---|---|---|
| Move | Left stick | W A S D | Put your left thumb anywhere on the left half and drag |
| Look | Right stick | Mouse (click to capture), or ← → / Q E | Drag anywhere on the right half |
| Glow (hold) | RB / R1 | Left click, Space or J | Hold **FIRE**; slide the same thumb to aim |
| Use / rescue | A / ✕ | E (or Enter) | **USE** (shows up when something is in reach) |
| Reload | X / □ | R | **RELOAD** |
| Sprint | LB / L1 or click the left stick | Shift | Push the stick all the way up |
| Next blaster | Tap Y / △, or D-pad ← → | 1 to 8, C / Z, or the mouse wheel | Tap the blaster button |
| Blaster wheel | Hold Y / △ and point the right stick | | Hold the blaster button and slide |
| Map | D-pad ↑ | Tab or F | **MAP** button |
| Pause | Start / Options, or R2 | Esc or P | ‖ button |
| Sound on/off | Back / Create | M | Speaker button |

Time slows while the blaster wheel is open. On a controller or a touch screen, aiming has light help. **Look speed** in the menu changes how fast you turn.

## Zombies

Every zombie has its own trick, and every trick has a warning first (a pose, a sound and a pulsing ring), so you can see it coming. The first time you meet a new kind, a banner tells you how to beat it. **How to Play** shows them all.

| Zombie | Where it starts | What it does |
|---|---|---|
| Shuffler | Maple Lane | Slow. Its hug grabs you, and you're slowed for a moment |
| Jogger | Bumblebee Park | Shrieks, then dashes at you |
| Spitter | Page-Turner Library | Keeps its distance and lobs purple goo. It puffs up first, so you can dodge or zap the goo. Goo that misses leaves a sticky puddle that slows you |
| Chonk | Lantern Harbour | Big and takes a lot of glow. Up close it raises its fists, then stomps: a shockwave rolls along the ground, so back away |
| Gloomling | Gloom Tower | Tiny, comes in packs and zig-zags |
| Bloater | Maple Lane | Slow and round. Up close it swells, then puffs a cloud of sleepy gas that slows you. It lets its gas out when cured too, so cure it from far away |
| Leaper | Bumblebee Park | Crouches, then pounces to where you're standing. Step aside, then glow it while it's dizzy |
| Lurker | Page-Turner Library | Nearly invisible in the dark: only its glowing eyes show. A hit, lightning or getting close shows it |
| Bin-Lid | Marshmallow Mall | Holds up a dustbin lid that soaks up 7 glow, then clangs off. Bubbles and confetti break it fast |
| Howler | Lantern Harbour | Hangs back, then howls: every zombie near it wakes up in a frenzy (quicker, with red eyes). Cure it first |
| Blinker | Twinkle Funfair | Flickers out, then pops up right beside you. Keep turning |
| Baker Bigbun | Marshmallow Mall | Boss. Throws dough and calls sleepy friends |
| The Gloom King | Gloom Tower | Final boss. At two thirds and one third it raises a Gloom Shield and calls Gloomlings: cure them to pop the shield |

**Gloom-touched** zombies show up from the library on, more often the deeper you go. They have red eyes and trail dark smoke, are a bit tougher and quicker, and drop double coins.

Zombies sent after you in waves claw their way up out of the ground.

A hug, a splat of goo, sleepy gas or a stomp drains your **Glow Shield**, which refills after a few seconds. If it runs out you get **too sleepy** and wake up at the last lit lantern (checkpoint). You keep your coins and cured zombies. On **Calm** the shield never drains and slowdowns are gentler, and on **Brave** zombies are quicker.

## Atmosphere

The town is dark and misty under a pale moon. Storm clouds roll past, lightning flashes now and then (thunder follows a moment later), and some street lamps flicker or have gone out. Indoors, the lights buzz and blink. Wind, distant howls and creaks play in the background over a creepy music box, and your heart beats faster when a zombie gets close. Far-off zombies are dark shapes with glowing eyes until they come near. Turn on **Reduce motion** in your system settings to turn off the flashes.

## Leaderboard

The game picker's leaderboard counts **Zombies cured** for each player, added up over every game. Cures are recorded at each checkpoint lantern, when an area is cleared, when you leave an area from the menu, and when you switch to another tab or close the game. Nothing is counted twice. Each player has their own save.

## Options

- Add `?fps` to the URL for a frame counter, or `?low` to use fewer rays on very weak machines.
- Areas are plain text maps in `AREAS` near the top of the script. The legend is in the comment above it. Tuning values are in `CFG`, `ZTYPE` and `WEAPONS`.
