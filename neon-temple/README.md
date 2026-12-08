# Neon Temple

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A calm lantern adventure, seen from above. Walk through glowing temple rooms, turn mirrors to bend sunbeams, push stone blocks onto plates, light braziers and find keys. Light every eye crystal in a room to open the way on, then wake each temple's sleepy stone guardian. There are no enemies and no timer, and undo always works. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops and cheap phones.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. If you use a controller, press any button on it so the browser detects it. On a phone, hold it sideways.

## The temples

Five temples, eight rooms each (40 rooms in all). Solve the eighth room, the guardian's room, to finish a temple and open the next one.

1. **Sunrise Steps:** keys, blocks, plates and your first sunbeams and mirrors.
2. **Mirror Halls:** mirrors you can push, levers, and crystals that keep a gate shut while they glow.
3. **Moon Pools:** dark rooms. Your lantern lights the tiles around you, and lit braziers light more. Bridges rise over the water.
4. **Prism Garden:** prisms split light in two, and coloured glass tints it for coloured eye crystals.
5. **Starlight Summit:** everything together.

Each temple has a map (in the menu): travel back to any room you have reached. Rooms you have solved stay solved, and their way on stays open. Leave the map with its Back button, B or Esc.

To leave a temple, choose Temples in the menu, or walk out of the first room's door: the first push only bumps the door, and a second push goes out.

## In the rooms

- **Sun crystal:** shines a beam of light. Light goes straight until something turns or stops it. You never block it.
- **Mirror:** stand next to it and press Use to turn it. Mirrors with little corner studs can be pushed too.
- **Eye crystal:** opens the way on (or a gate) while light shines on it. A coloured eye needs light of its colour.
- **Prism:** splits light out to both sides. **Coloured glass:** tints light red, blue or green.
- **Block:** push it. Blocks stop light. **Plate:** holds its gate open while you or a block stand on it.
- **Lever:** flips its gates. **Brazier:** light it with your lantern (Use), or with a sunbeam from afar.
- **Key:** opens the door of its colour. **Gem:** a hidden bonus, four in each temple.
- Plates, levers, gates and their lamps share a colour, so you can see what opens what.
- **Guardian:** sleeps until all of its crystals glow at once. Then it yawns, smiles and lets you on.

Finish a room within its par (a few moves more than the shortest way) to earn its star. A restart starts the move count again. The three explorers can be changed on the temple screen or in the menu.

## Controls

| Action | Controller | Keyboard | Mouse | Touch |
|---|---|---|---|---|
| Walk, push | D-pad or left stick (hold to keep walking) | Arrows or W A S D | Click a tile to walk there | Swipe (keep your finger down to keep walking), or tap a tile |
| Use (turn a mirror, pull a lever, light a brazier) | A | Space, E or Enter | Click the thing next to you | Tap the thing next to you |
| Turn a mirror the other way | LB or RB | Q | Click it again | Tap it again |
| Undo | B | Z, U or Backspace | Right click, or the Undo button | Undo button |
| Hint | X | H | Hint button | Hint button |
| Restart the room (asks first) | Y | R | Restart button | Restart button |
| Menu | Start or R2 | Esc or P | ‖ button (top right) | ‖ button (top right) |
| Sound on/off | Back | M | Speaker button | Speaker button |
| Menus | D-pad or stick, A to choose, B to go back, LB/RB to change temple | Arrows, Enter, Esc | Click | Tap |

- **Undo has no limit**, and a restart can be undone too.
- **Hints** show the next step: where to walk, and what to push or use there. If you've wandered off, the hint finds the way back.
- To push a block or mirror with the mouse or a tap, click the tile just past it.

All the menus work with any of these. The How to Play screen and the hints show the controls for whatever you used last. The game pauses when you switch tabs or unplug a controller. It keeps the screen awake while you play.

## Saving

Progress, gems, stars and the explorer you picked are saved in the browser for the player picked on the game list (or Guest).

## Leaderboard

Each room you solve for the first time adds one to your **Rooms solved** on the Giggaboo leaderboard, under the player picked on the game list. Guardian rooms count too. Playing a room again, walking back through it or reloading the page doesn't count again.

## Frame rate

Add `?fps` to the address (for example `index.html?fps`) to show the frame rate.
