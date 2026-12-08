# Neon Blaster

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A first-person blaster ride in neon. You sit on a hover-sled that glides along a glowing rail through a 3D world by itself. You never steer and you can't get lost: you just aim and zap. It's one HTML file: no install, no downloads, no internet, and no 3D library. A tiny 3D camera draws everything on a plain 2D canvas, so it runs on old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen (a phone or tablet held sideways). If you use a controller, press any button on it so the browser detects it.

## How it works

- The sled rides on its own. It glides past buildings, towers, arches and bridges, and banks gently on the curves.
- Now and then it slows down and stops. Glitch bots come out from behind cover, drop from above or swoop in.
- Zap every bot and the ride goes on (a short **GO →** marks the restart).
- Before a bot throws, a **ring closes in around it**. When the ring meets the bot, it throws a slow glowing orb at you. Zap the orb to pop it. If it reaches you, you lose one shield pip.
- **Pals** float by now and then: friendly green balloon-bots with a big smile. Don't zap them! Zapping a Pal only resets your combo (oops!), and the result screen counts the Pals you saved.
- Some stops and the open stretches have pickups to zap: **gold stars** (points), **hearts** (one shield pip back) and **Mega sparks** (charge the Mega Blast).
- **Mega Blast:** zaps in a row and Mega sparks fill the Mega bar. When it's full, the Mega Blast pops every bot and orb on screen at once (never a Pal). Against a boss, it breaks most of a weak point.

## Zones

There are six zones. Clearing one opens the next, and you can replay any zone you've reached. The zones you've opened, and your best score and stars for each zone, are saved for each player (the name picked under "Who's playing?" on the game list).

| # | Zone | What's there |
|---|---|---|
| 1 | Aryan Avenue | City streets at sunset. The warm-up: a few slow bots and short hints |
| 2 | Tuktuk Tunnel | Glowing tubes under the hills, with halls for the stops. Clam Bots arrive |
| 3 | Shubu Skyway | Floating platforms high in the sky. Twin Bots, swoopers on the ride, and the boss **Big Blimpo** |
| 4 | Glimmer Woods | Crystal trees under a big moon. Bigger stops, two waves of bots |
| 5 | Lantern Harbour | Boats, cranes and bridges of light over the water |
| 6 | Starlight Station | A space station among the stars, and the final boss **King Glitch** |

## The glitch bots

| Bot | Looks like | What it does |
|---|---|---|
| Popper | Pink, one big eye | Peeks out from behind cover, then ducks back |
| Swooper | Blue, with a propeller | Swoops in on a curve and weaves about. Some fly along with the sled on the open stretches |
| Big Bot | Orange, with a visor | Takes three zaps |
| Clam Bot | Purple, inside two shells | Its shells only open while its ring closes. Zap it while it's open |
| Twin Bot | Yellow, with two eyes | Pops into two little Minis |

**Bosses.** Big Blimpo (a friendly blimp) and King Glitch (a round king with a crown) light up their weak points one at a time. Zap the lit one before it goes dark. Between turns they throw fans, streams, showers or circles of orbs, or call in helpers. At half health they speed up, and King Glitch puts up three shields that circle round it.

## Scoring

- Each bot is worth points (Popper 100, Swooper 150, Twin Bot 150, Clam Bot 200, Big Bot 300). An orb is 25, and a gold star is 100.
- **Combo:** every five zaps in a row raise your multiplier, up to **x5**. Getting hit or zapping a Pal resets it. Missed zaps don't.
- At the end of a zone you get an **accuracy bonus** (30 points for each percent) and a **Pals bonus** (200 for each Pal saved).
- Clearing a zone earns one star. A high score earns two or three; the result screen shows what the next star needs.

## Difficulty

Choose it on the title screen. It's remembered.

- **Calm:** for little ones. Orbs just bounce off you, there's no game over and no shield to watch.
- **Easy** (the default): slow rings and orbs, and five shield pips.
- **Normal:** quicker rings and orbs, more bots out at once, four shield pips.
- **Hard:** fast rings and orbs, lots of bots at once, three shield pips.

The zones get gently harder as you go. If your shield runs out, a "Try again" screen shows your score so far.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Aim | Left or right stick, or D-pad | W A S D or arrows | Move the mouse | Touch where you want to zap |
| Zap (hold to keep zapping) | A / ✕ | Space or J | Left button | Tap, or hold and drag to sweep |
| Mega Blast | X, Y, LB or RB | E, K or Shift | Right button | **MEGA** button (bottom right, when charged) |
| Pause | Start / Options, or R2 | Esc or P | ‖ button | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button (top right) |
| Menus | D-pad or stick, A to choose, B to go back | Arrows, Enter, Esc | Click | Tap |

With a controller or the keys, the crosshair speeds up while you hold a direction, slows down over a target and is gently pulled toward it. It never pulls toward a Pal. Zaps are forgiving: a near miss still counts.

The How to Play screen and the hints show the controls for whatever you used last. The game pauses when you switch tabs or unplug a controller, and it keeps the screen awake while you play.

## Leaderboard

Each zone run's score goes to the Giggaboo leaderboard as your **Best score**, under the player picked on the game list. A run counts once: when you clear the zone, when your shield runs out, or when you choose Restart or Quit from the pause menu after scoring. Calm runs count too. The ride behind the menus never does.

## For slower computers

Add `?low` to the address (for example `index.html?low`). The game then draws less of the world ahead, at a lower resolution. Add `?fps` to show the frame rate.
