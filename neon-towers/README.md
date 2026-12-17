# Neon Towers

**Developer:** [Akash](https://connectakash.com/) · **Co-developer:** Claude Code

A tower defense game in neon. Grumbles, grumpy little blobs, march along glowing paths to snatch the light of the Star Gem. Build towers on the round pads beside the paths, and each Grumble they reach fizzes into a happy firefly with a soft "ting" and drops a coin. Keep the gem glowing until the last wave. It's one HTML file: no install, no downloads, no internet, and it's light enough for old laptops.

## Play

Open `../index.html` (the game picker) or this folder's `index.html` in **Chrome** or Firefox. You can play with a controller, a keyboard, a mouse or a touch screen. A phone works too: hold it sideways. If you use a controller, press any button on it so the browser detects it.

## How it works

- The Star Gem starts with **20 lights**. Each Grumble that reaches it takes one (a Brute takes 2, a boss 10). On Normal and Hard the map is lost when the gem goes dark.
- Pick a pad and build one of six towers. At level 3 each tower picks one of two **final forms**. Towers that aim (Zapper, Bubble Cannon, Beam Tower) can aim at the **First** Grumble in line, the **Strongest** or the **Closest**.
- **Selling** gives back 70%, or every coin if you sell before the next wave starts.
- The first wave waits for you. After that the next one comes after a 20 second countdown, or straight away with **Next wave**, which pays a coin for every second skipped.
- A sign at each entrance shows what the next wave brings in there.
- Stars: ★★★ for losing 0 to 2 lights, ★★ for 3 to 9, ★ for any clear. Clearing a map on Hard adds a crown.

## Towers

| Tower | Cost | What it does | Final forms |
|---|---|---|---|
| Zapper | 70 | Quick bolts at one Grumble | Twin Zapper (two at once) / Supercharger (every fourth bolt is a huge one) |
| Bubble Cannon | 110 | Slow bubbles that splash a whole group. Can't reach fliers | Mega Bubble (bigger splash) / Bubble Burst (splits into five mini bubbles) |
| Frost Fan | 80 | Slows every Grumble in range, and chilled Grumbles take 15% more damage from every tower. Two fans on one spot don't add up | Deep Freeze (stops Grumbles for a moment now and then) / Blizzard (huge range); both chill harder, 25% more damage |
| Beam Tower | 140 | Long range, grows stronger the longer it holds one Grumble. Sees Shades | Prism (bounces to a second Grumble) / Sunlance (goes through a whole line) |
| Spark Coil | 95 | Zaps everything in a small ring around it. Sees Shades | Storm Coil (sparks jump on) / Pulse Coil (much bigger ring) |
| Coin Bloom | 100 | Makes coins at the end of each wave. Up to 3 on a map | Golden Bloom (many more coins) / Lucky Bloom (coins, and nearby towers reach further) |

## Heroes and the Star Shower

One hero comes along on every map. Send the hero to any spot on a path; Grumbles that bump into the hero wear the hero out, and a worn-out hero naps for 10 seconds. Heroes grow stronger on later maps.

- **Shubu the Scout:** quick, shoots a long way and can see Shades. Special: Star Volley hits several Grumbles.
- **Tuktuk the Builder:** towers close to Tuktuk shoot faster, and Tuktuk tosses a wrench at Grumbles nearby. Special: Tune-up, a bigger boost for a few seconds.
- **Aryan the Knight:** tough, stands on the path and holds up to 3 Grumbles in place. Special: Shield Bump stops nearby Grumbles for 2 seconds.

The **Star Shower** rains stars on any spot you pick, fliers and Shades too, then recharges in about 35 seconds.

Shubu, Tuktuk and Aryan also give tips at the start of maps and after a lost one.

## Grumbles

Grumble, Zoomer (fast), Bouncer (pops into 2 little ones), Shellby (armoured: bolts and beams do half), Flutter (flies along its own sky lane), Brute (big and slow, takes 2 lights), Shade (see-through: only Beam Towers, Spark Coils, Shubu and the Star Shower can hit it), Mender (heals the Grumbles near it), Shield Bearer (gives its neighbours a bubble shield) and Hopper (leaps forward along the path). Each land ends with a boss: Mama Grumble, the Gumdrop Giant, the Frost Yeti and the Grumble King. The **Grumble Guide** in How to Play fills in as you meet them.

## Maps

12 hand-made maps in four lands, opened one after another:

- **Lantern Woods:** Firefly Lane (the first map, which teaches the game step by step), Mushroom Bend, Mama's Hollow.
- **Candy Canyon:** Sugar Split, Lollipop Lanes, Gumdrop Gorge. Two entrances and a sky lane for fliers.
- **Frosty Peaks:** Slippery Slope, Glacier Fork, Yeti Pass. Icy stretches where Grumbles slide faster, and paths that fork.
- **Moon Base:** Crater Cross, Dome Circuit, Grumble Keep. Paths that cross and teleport pads that blink: while one glows, Grumbles jump ahead.

Maps have 8 to 20 waves. **Endless** opens on a map once it's cleared: waves that never stop, a boss every 10 waves, and your best wave is kept for each map.

## Workshop

Stars buy small perks in the Workshop, such as longer Zapper reach, a quicker Star Shower or more starting coins. All the perks together cost more stars than the campaign gives, so pick what suits you. **Reset perks** gives every star back, free.

## Difficulty

- **Calm:** you can't lose. The gem only dims, and every wave waits for you to start it.
- **Normal:** a fair fight that a casual player can win.
- **Hard:** tougher Grumbles and fewer coins. Clear a map for a crown.

## Controls

| Action | Controller | Keyboard | Mouse / touch |
|---|---|---|---|
| Move the cursor (jumps to the nearest pad that way) | Left stick / D-pad | Arrows or W A S D | Point |
| Build, or open a tower's menu, then choose | A / ✕ | Space or Enter | Click the pad or tower, then a choice. On touch: tap a choice to see it, tap again to take it |
| Close the menu, cancel aiming | B / ○ | Esc | Tap empty ground, or right-click |
| Send your hero (then pick a spot) | LB / L1 | Q | Hero button (bottom left), then the spot |
| Star Shower (then pick a spot) | RB / R1 | E | Star button (bottom left), then the spot |
| Next wave | Y / △ | N | Next wave button (bottom right) |
| Speed 1× / 2× / 3× | X / □ | F | Speed button |
| Pause | Start / Options, or R2 | P, or Esc with nothing open | ‖ button (top right) |
| Sound on/off | Back / Create | M | Speaker button (top right) |

All the menus work with any of these inputs: click or tap an option to choose it. B / ○ (or R2, or Esc) goes back.

## Saves

Each player (picked with "Who's playing?" on the game list) has their own stars, crowns, Endless bests, perks, hero, difficulty and map in progress: the map is saved as each wave starts, and **Continue** on the title picks it up again. Sound, music, graphics and game speed are shared by everyone on the device. Settings has **Reset progress** (press it twice). Each campaign map cleared sends your total stars to the family leaderboard.

## Options

- Add `?fps` to the URL for a frame counter, or `?low` for very weak machines. With Graphics on Auto, a slow machine switches to lighter drawing by itself.
- Tuning values are in `CFG` at the top of the script (countdown, early-call coins, selling, Star Shower, hero naps). Towers are in `TOWERS`, Grumbles in `GR`, heroes in `HEROES`, Workshop perks in `PERKS`, difficulty in `DIFF`, and the maps with their waves in `MAPS`.

Made for Shubu, Tuktuk and Aryan.
