# Neon Ludo

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

The family race board game, glowing in neon. Roll the die, bring your tokens out, race them clockwise round the cross-shaped board and up your own coloured lane, and be the first to get every token home to the centre. Play against friendly CPUs, or pass one device round for up to four players. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## Players

On the **Players** screen each of the four corners is a **Player**, a **CPU** or **Off** (at least two seats play):

| Seat | Corner | Starts as |
|---|---|---|
| Blue | bottom left | Player |
| Pink | top left | CPU |
| Green | top right | CPU |
| Gold | bottom right | CPU |

- The first player seat takes the name picked on the game list (or "Player 1"); more player seats are "Player 2", "Player 3" and so on.
- The CPUs are **Shubu**, **Tuktuk**, **Aryan** and **Comet**, skipping whichever name is already the player's.
- Turns go clockwise. In pass-and-play, the next player's name flashes up in their colour, and their panel, base and the board's edge glow in it.
- Set every seat to CPU to sit back and watch.

## The rules

- **Getting out:** roll a 6 to bring a token out of its base onto its coloured start square.
- **Moving:** tokens go clockwise round the 52-square track, then turn up the lane of their own colour to the centre: 56 steps in all.
- **Sixes:** a 6 gives another roll. Three 6s in a row ends the turn (the third 6 isn't played).
- **Sending home:** land on another colour's token and it goes back to its base (with a gentle "boing"). Every other-colour token on that square goes home.
- **Safe squares:** nobody can be sent home from a ★ square or a coloured start square, and nobody can reach a token in its lane. Tokens can share squares.
- **The finish:** with **Exact finish** on, a token needs the exact roll to reach the centre.
- **Winning:** the first to bring every token home wins. If someone with a person still racing wins first, you choose: **Play on** for 2nd place (and 3rd), or **End the game here** and place everyone by how far along they are. Once only CPUs are left, the game ends and the result card shows the places, how many tokens each seat sent home and how many 6s they rolled.

Only tokens that can move glow, so an illegal move is impossible. If no token can move, the turn passes after a moment.

## Options (remembered)

| Option | Default | What it does |
|---|---|---|
| Easy start | **On** | A 1 or a 6 brings a token out (instead of only a 6) |
| Exact finish | **Not needed** | Any roll big enough brings a token home; turn it on for the classic exact roll |
| Quick game | Off | Two tokens each instead of four, for a game of a few minutes |
| CPU skill | **Gentle** | Gentle CPUs are friendly and would rather not send you home; **Clever** CPUs plan ahead, play safe and love a capture |
| Auto-move | **On** | When only one move is possible, it goes by itself after a short beat |
| Sound | On | Dice, hops, chimes and boings |

Easy start, Exact finish, CPU skill and Auto-move can be changed in the middle of a game from the pause menu; Quick game starts with the next new game.

Your game saves itself at every roll. Choose **Continue** on the title to carry on later. The saved game and the count of wins against the CPUs belong to whoever is picked in "Who's playing?" on the game list, so each player has their own.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Roll the die | A / ✕ | Space or Enter | Click the die (or anywhere) | Tap the die (or anywhere) |
| Choose a token | D-pad or left stick ← →, or LB / RB | ← → (or ↑ ↓), or 1–4 | Point at it | |
| Move it | A / ✕ | Space or Enter (or its number again) | Click it, or its landing square | Tap it, or its landing square |
| Pause | Start / Options, or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |
| Menus | D-pad or stick, A to choose, B to go back | Arrows, Enter, Esc | Click | Tap |

A sensible move is chosen for you to start with, and its path and landing square are shown, so pressing A or Space straight away is always a fair move. With the keyboard, your tokens show their numbers 1–4. On phones, a tap near a token counts, so the targets are big.

The pause menu has Resume, Restart (choose it twice, so a game isn't lost by accident), Options, How to Play, Main menu (your game is kept for Continue) and All Games. The How to Play screen and the hints show the controls for whatever you used last. The game pauses when you switch tabs or unplug a controller, and it keeps the screen awake while you play.

## Leaderboard

When one player takes on CPUs and gets every token home first, it adds one to **Games won** on the Giggaboo leaderboard, under the player picked on the game list. Games with two or more players on one device, games with only CPUs, and second places aren't counted. Each game counts once.

## For slower computers

Add `?low` to the address (for example `index.html?low`) to draw at a lower resolution with fewer sparks. Add `?fps` to show the frame rate.
