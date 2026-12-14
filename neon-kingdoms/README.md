# Neon Kingdoms

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A real-time castle strategy game in neon. Glowing castles stand across a night-time map. Your castles make little knights, and you send them out to win over the rest: grey castles nobody holds yet, and the castles of the other kingdoms. Win over every castle on the map to win. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. A phone works too: hold it sideways. If you use a controller, press any button on it so the browser detects it.

## How it works

- You are **Blue** (circle emblem). The other kingdoms are **Pink** (triangle), **Gold** (square) and **Green** (diamond). Grey castles belong to nobody.
- Every building shows how many knights are inside it, in a little pill underneath, with a thin bar showing how full it is.
- **Select** one or more of your buildings, then pick a **target**. Each selected building sends half its knights, or all of them with **Send: All**. They march out in a short column, straight to the target.
- Knights reaching one of your own buildings join it. Knights reaching anyone else's building take away one defender each, and when no defenders are left, the next knight wins the building over: its flag changes to your colour with a little burst and a fanfare.
- Knights of two kingdoms that meet on the way **pop** each other into sparkles, one for one.
- You win when no other kingdom has any buildings or knights left. You lose if you have none.
- The bar at the top shows how strong each kingdom is (all its knights, inside buildings and on the march). Under it is the clock, and in the campaign the par time.

## Buildings

| Building | Makes knights | Holds | Special |
|---|---|---|---|
| Castle | Level 1: one a second. Level 2: faster. Level 3: fastest | 20 / 40 / 70 | The heart of every kingdom |
| Tower (campaign level 6 on) | Half as fast as a castle | 20 / 35 / 50 | Zaps knights of other kingdoms that pass close by. Its range shows as a dotted ring when it's selected or under the cursor |
| Shrine (campaign level 12 on) | None | 20 | While you hold a shrine, all your knights march faster |

- Grey buildings start with 5 to 30 knights and never make more, so win them early.
- A building that is full stops making knights. One with more than it can hold slowly loses the extra.
- **Upgrade** (campaign level 3 on): a castle or tower can grow to level 2 for 10 of its own knights, then to level 3 for 20. Building takes 1.5 seconds, and the building makes no knights meanwhile. Shrines can't be upgraded.
- A building that changes hands drops one level (never below 1).

## Modes

- **Campaign:** levels with fair, mirrored starts. The same level always gives the same map. One rival kingdom at first, two from level 8 and three from level 18. Maps grow, towers arrive at level 6 and shrines at level 12. At the start of some levels, one of three advisors gives a tip, with a pulsing hint on the map: **Shubu the Scout**, **Tuktuk the Builder** and **Aryan the Knight**.
  - Stars: ★ for a win, ★★ for a win within the par time shown, ★★★ for that and never losing a building you held. **Levels** shows every level you've reached with its stars, to replay any of them.
- **Skirmish:** a brand-new map every time. Pick the map size (Small, Medium or Large) and 1 to 3 rival kingdoms.
- **Two Players:** Blue against Pink on one screen, with none, one or two computer kingdoms. Controller 1 (or the keyboard) plays Blue, controller 2 plays Pink, each with their own cursor. On a touch screen or with a mouse, a drag from a building sends as whoever owns it.

## Difficulty

- **Calm:** the computer kingdoms fight each other but never attack you, so you can't lose.
- **Normal:** fair play that a casual player can win. Only one computer kingdom comes after you at a time, and they don't pick on you when you are down. Early campaign levels are gentle, and they get a little smarter as you go.
- **Hard:** quicker and cleverer computer kingdoms that pool their knights, allow for towers on the way and gang up on whoever is ahead.

## Controls

| Action | Controller | Keyboard | Mouse / touch |
|---|---|---|---|
| Move the cursor (jumps to the nearest building that way) | Left stick / D-pad | Arrows or W A S D | Point |
| Select, then send (on a selected building: deselect) | A / ✕ | Space or Enter | Tap your building, then a target. Or drag from it to the target |
| Add to or remove from the selection | X / □ | Shift | Drag across your buildings, or Shift-click |
| Select all your buildings | LB / L1 | Q | **All** button |
| Upgrade | Y / △ | E or U | The **▲ 10** button beside one selected building |
| Send: Half / All | RB / R1 | Tab | **Send** button |
| Clear the selection | B / ○ | Esc | Tap empty ground, or right-click |
| Pause | Start / Options, or R2 | P, or Esc with nothing selected | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button (top right) |

Arrows show where your knights will go while you aim or drag, with how many will leave. All the menus work with any of these inputs: click or tap an option to choose it. B / ○ (or R2, or Esc) goes back.

## Saves

Each player (picked with "Who's playing?" on the game list) has their own campaign level, stars, best times, difficulty and Send setting. Sound on/off is shared by everyone on the device. Battles won against the computer (campaign and skirmish) count on the family leaderboard.

## Options

- Add `?fps` to the URL for a frame counter, or `?low` for very weak machines. Slow machines also switch to lighter drawing in big battles on their own.
- Tuning values are in `CFG` at the top of the script (march speed, upgrade time, colours). Building rates and caps are in `CAP`, `MAKE`, `ZAP_RANGE` and `ZAP_GAP`. How campaign levels grow is in `campaignSpec`, and how the computer kingdoms play is in `cpuParams` and `aiThink`.

Made for Shubu, Tuktuk and Aryan.
