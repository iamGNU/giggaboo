# Neon Bumpers

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

Glowing bumper cars for 1 to 4 players on one screen. Steer your little car, boost into the others and knock them off the arena before they knock you off. Every controller is its own player, two people can share one keyboard, and CPU drivers fill any empty seats. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with controllers, a keyboard or a touch screen (the mouse works in the menus). If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

- **Play:** opens **Who's playing?** Four seats: each player presses **A** on their own controller, **Space** (the W A S D player) or **Enter** (the arrow-keys player), or taps **Join** on a phone. Left and right pick your car's colour. Press the same button again when you're ready (or Start, or Next). Empty seats get a CPU driver. Then choose the match on **Match setup**.
- **Quick match vs CPUs:** straight into a match, you against three CPU drivers, with your last setup.

Player 1 shows the name picked in "Who's playing?" on the game list; the others are Player 2, 3 and 4. The CPU drivers are **Shubu** (an all-rounder), **Tuktuk** (loves to boost), **Aryan** (loves power-ups) and **Comet** (guards the middle). If a player uses one of those names, that CPU sits out and the next one drives.

## Modes

- **Bump Out** (the default): knock a car off the arena and whoever bumped it last (within 3 seconds) gets a point. Falling off on your own costs nothing. Cars come back on a glowing drop pad, see-through for 2 seconds. In the last 30 seconds the edge glows and closes in a little. Most points when time runs out (1, 2 or 3 minutes) wins; a tie plays 20 seconds of **Sudden bump**.
- **Last One Rolling:** no coming back in a round. The last car on the arena wins it, and after 20 seconds the arena slowly shrinks. First to 2, 3 or 5 round wins takes the match. Out of a round? Steer a sparkly cheer spot and press boost to pop confetti.
- **Coin Rush:** coins pop up all over the arena. Drive over them to grab them. A hard bump makes a car spill a few, and falling off spills half. Most coins when time runs out wins.

## Arenas

**Disc** (round and classic), **Donut** (mind the hole), **Islands** (three islands joined by narrow bridges), **Pinball** (four bumpers that kick cars away, rails on two sides), **Spinner** (a turning bar in the middle pushes cars about), **Ice Rink** (slippery!) or **Random** (a new one every match, and every round in Last One Rolling).

## How it plays

- Point the stick where you want to go and the car drives that way. Boost for a short dash; the ring round your car fills up again in about a second and a half.
- The faster car hits harder: boost into someone to send them flying.
- **Power-ups** (on by default) pop up now and then: **Big** (bigger and heavier), **Zoom** (faster, with a stronger boost) and **Bubble** (the next car to hit you bounces away).
- **CPU drivers:** **Easy** (the default) react late, wander about and rarely boost. **Normal** chase, push and sometimes boost. **Hard** aim well, time their boosts and are careful at the edge.

## Controls

| Action | Controller | Keyboard | Touch |
|---|---|---|---|
| Join | A | Space (W A S D player) · Enter (arrows player) | Tap Join on a seat |
| Drive | Left stick or D-pad | W A S D · arrow keys | Drag on the left half (a stick appears under your thumb) |
| Boost | A or RB | Space · Right Shift or / | Tap the right half (BOOST) |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button |
| Menus | D-pad or stick, A to choose, B to go back | Arrows, Enter, Esc | Tap |

The **mouse** works in all the menus (click), and on the pause and sound buttons. A single keyboard player can use either W A S D or the arrows. One touch player per screen; others can join on controllers or the keyboard.

Anyone's Start pauses the match. If a controller is unplugged mid-match, the game waits: plug it back in and press A, press A on another free controller to take that car, or let a CPU drive it. A free controller's A also takes a car back from a CPU later. The game pauses when you switch tabs, and keeps the screen awake while you play.

## Saves

For the player picked on the game list: matches played and won, knock-outs, best Coin Rush score, Player 1's car colour and the last match setup. The sound setting is shared by everyone on the device.

## Leaderboard

Every match **Player 1** wins (any mode, any CPU level, including a shared win) adds one to **Matches won** on the Giggaboo leaderboard, under the player picked on the game list.

## For slower computers

Add `?low` to the address (for example `index.html?low`) to draw at a lower resolution with fewer sparks. Add `?fps` to show the frame rate.
