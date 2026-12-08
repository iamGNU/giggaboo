# Neon Chess

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

Calm chess on a glowing neon board. Play the computer and choose how strong it is by its rating, play a friend on one device, or learn chess from the very start in **Kids: Learn Chess**. There's no clock anywhere. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways: the board fills the height of the screen.

## Three ways to play

- **Play the Computer:** pick your colour (White, Black or Random) and the computer's rating. Your game saves itself after every move; choose **Continue** on the title to carry on later. There's one saved game for each player picked on the game list (Play the Computer or Two Players). Starting a new game while one is saved asks you to press **Start** again first, so a saved game isn't replaced by accident. The first time a player opens the game, a game saved before this change is copied in for them.
- **Two Players:** pass one device between you. **Turn the board each move** (off at first) turns the board to whoever's move it is, which is handy on a phone or tablet lying flat between you.
- **Kids: Learn Chess:** short, friendly lessons, from the board and each piece to checkmate and the special moves, then two mini games. See below.

## The rules

Everything in real chess: castling (never out of, through or into check), en passant, and promotion to a queen, rook, bishop or knight (you choose). A game ends in **checkmate**, or a draw by **stalemate**, the **same position three times**, **50 moves** with no capture or pawn move, or **not enough pieces** to checkmate. Against the computer you can also offer a draw or resign from the pause menu.

## The computer and its rating

Choose a preset or any rating in steps of 50:

| Preset | Rating | What to expect |
|---|---|---|
| Beginner | ≈400 | Knows the moves, often leaves pieces hanging |
| Casual | ≈800 | Takes free pieces, but misses many threats |
| Club | ≈1200 | Plays sensible moves, misses some tactics |
| Strong | ≈1600 | Punishes loose pieces and plans ahead |
| Expert | ≈2000 | Sharp tactics, careful defence |
| Master | ≈2200 | The strongest it plays: very hard to beat |

The computer is written from scratch for this game: alpha-beta search with iterative deepening, a quiet-down search for captures, a transposition table, good move ordering, a tapered evaluation (material, piece-square tables, mobility, king safety, pawn structure and passed pawns) and a small book of well-known openings. It thinks in a background worker, so the board, the animations and the controls never freeze. Strength is set by **how many positions it looks at**, not by time, so a slow phone plays as well as a fast laptop (a safety cap stops any move at about 3 seconds). Weaker levels choose more loosely among good and weaker moves, sometimes look at a move only on the surface (not seeing the reply, so they can leave pieces hanging) and sometimes don't notice a capture. Stronger levels search deeper with less of that. Every level always plays legal moves and always takes a queen that is left free.

### How the ratings were measured (approximate, so they show as ≈)

1. **Matches between the levels.** Thousands of computer-against-computer games, each pair of levels swapping colours. First two ladders: a depth-1 search with less and less noise, then a clean search one ply deeper at each step. Their results place every setting on one line, from the weakest to the strongest.
2. **Two anchors.**
   - The bottom: **≈400** wins 99% of its games against a random mover and 72% against a "grab the biggest piece" player (which itself barely beats random). That's a first-week beginner.
   - The top: the full engine looks at 400,000 positions a move, about 8–9 plies deep in the middlegame. A long-standing rule of thumb from Ken Thompson's Belle experiments is roughly 200 rating points per extra ply in the middle depths, with full-width programs needing about 8 plies to reach master strength (≈2200). The range stops at **≈2200** for that reason, although the engine beats the ≈2000 level 86% of the time.
3. **Tactics puzzles.** Mate in 1 and simple material wins are found at every level; mate in 2 reliably from ≈1600, and mate in 3 from ≈1800. That matches what people at those ratings usually see.

Self-play stretches rating gaps: an engine is ruthless against a slightly weaker copy of itself in a way people aren't. Measured purely by self-play, the range from the beginner level to the full engine is about 3,000 points, which would mean labelling the top level ≈3400. That isn't honest for play against people. So the levels keep their measured order and spacing, and the scale is fitted between the two anchors. As a result, each level wins about **83–92%** of its games against the level 200 below it (Elo's formula says 76%).

| Match (200 games, 140 above ≈1600) | Score |
|---|---|
| ≈600 vs ≈400 | 83% |
| ≈800 vs ≈600 | 83% |
| ≈1000 vs ≈800 | 85% |
| ≈1200 vs ≈1000 | 89% |
| ≈1400 vs ≈1200 | 90% |
| ≈1600 vs ≈1400 | 89% |
| ≈1800 vs ≈1600 | 92% |
| ≈2000 vs ≈1800 | 90% |
| ≈2200 vs ≈2000 | 86% |

Treat the numbers as a friendly guide (about ±200), not an official rating.

**Your rating:** every finished game against the computer updates an estimate of your own rating (starting at 800, saved for each player picked on the game list), and the setup screen suggests a computer rating to match.

## Helpers (all optional, remembered)

| Helper | Default | What it does |
|---|---|---|
| Show legal moves | On | Dots show where a picked-up piece can go |
| Hints | On | An arrow shows a good move when you ask |
| Take back | On | Undo your last move (and the computer's reply) |
| Warn me first | Below ≈1000 | A gentle "that piece can be taken" before you leave a piece to be taken |
| Evaluation bar | Off | A bar beside the board shows who is better |
| Friendly pieces | Off | Pieces with little smiling faces (on in Kids mode) |

## Kids: Learn Chess

Three friendly coaches teach with short lines, big pictures, arrows and highlights. **Read aloud** (off at first) reads the coach's words when the device has a voice; it's hidden when it doesn't. Each lesson has a few tiny challenges that earn one to three stars, by the moves used (or the tries). There's no failing: undo or try again any time.

1. **Meet the board:** find the kings, queens and knights; White moves first.
2. **The Rook:** straight lines; collect the stars.
3. **The Bishop:** diagonals.
4. **The Queen:** both.
5. **The King:** one step at a time, and only to safe squares.
6. **The Knight:** the L-jump, over other pieces too.
7. **The Pawn:** forward, two steps the first time, taking on the diagonal, and a race to promote.
8. **Taking pieces:** clear the board.
9. **Check:** give check; get out of check by moving, blocking or taking.
10. **Checkmate:** four mate-in-one puzzles.
11. **Special moves:** castling both ways, then en passant.

Then two mini games: **Pawn Battle** (pawns only, first to the far side wins, against a gentle opponent) and **First Game** (a real game against a very gentle coach that always shows the legal moves, warns before a piece can be taken, allows take-backs and cheers good moves).

Finishing a lesson opens the next. Stars and progress are saved for each player picked on the game list. **Open all lessons** on the lesson map is a setting for grown-ups.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Move the cursor | D-pad or left stick (repeats when held) | Arrows or W A S D | | |
| Pick up / put down | A / ✕ | Enter or Space | Click a piece, then a square, or drag and drop | Tap, tap, or drag |
| Cancel | B / ○ | Esc | Right click | Tap off the board |
| Hint | X / □ | H | Hint button | Hint button |
| Take back | Y / △ | U or Backspace | Undo button | Undo button |
| Turn the board | LT / L2 | F | Flip button | Flip button |
| Step through the moves | LB / RB | , and . | ◀ ▶ by the move list | ◀ ▶ by the move list |
| Menu | Start, or R2 | Esc (when nothing is picked up) or P | ‖ button, or Menu | ‖ button (top right), or Menu |
| Sound on/off | Back / Create | M | Speaker button | Speaker button |

Promotion opens a small chooser with the queen picked first: ◀ ▶ and A, arrows and Enter (or Q, R, B, N), or a click or tap. R2 is always the menu and back button, as in every Giggaboo game. The How to Play screen and the hints show the controls for whatever you used last. The game pauses when you switch tabs or unplug a controller, and it keeps the screen awake while you play.

## Leaderboard

When you **beat the computer**, the computer's rating goes on the Giggaboo leaderboard as **Best win (CPU rating)**, under the player picked on the game list (or Guest). It keeps your highest. Each finished game counts once, even if you continued it later or used take-backs. Losses, draws, two-player games and Kids mode don't count.

## For slower computers

Add `?low` to the address (for example `index.html?low`) to draw at a lower resolution. Add `?fps` to show the frame rate, or `?noworker` to think on the page itself (a slice each frame) instead of in a background worker.
