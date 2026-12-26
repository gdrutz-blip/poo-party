# Poo Party

A silly collect-the-poos game for Farrah, Mia and Gemma. Each poo has its own mini-game; playing earns party points that hatch new poos.

- `index.html` is the whole game (no build step). Open it in a browser or host it on Netlify / GitHub Pages.
- Progress is saved per player in the browser's localStorage, so it stays on the device it was played on.

## Poos so far

| Poo | Game | Party points to hatch |
| --- | --- | --- |
| Sir Plops-a-Lot | Poo Catcher | start |
| Flappy McPlop | Flappy Poo | 30 |
| Peeky Poo | Whack-a-Poo | 50 |
| Skater Poo | Poo Runner | 70 |
| Fancy Poo | Match the Poo (plus Free Dress-Up) | 90 |
| Sporty Poo | Poo Hop | 110 |
| DJ Poo | Poo Says (memory tunes) | 130 |
| Builder Poo | Poo Tower (stacking) | 150 |
| Astro Poo | Poo Bounce (jumper) | 170 |
| Pirate Poo | Poo Pairs (memory cards) | 190 |
| Ninja Poo | Poo Slice (swipe) | 210 |
| Racer Poo | Poo Race (lane dodging) | 230 |
| Justin Poober | Poo Beat (rhythm) | 250 |
| Michael Jacksonpoo | Poo Spotlight (keep the poo in the light) | 270 |
| Poozer | Poo Bricks (breakout) | 290 |
| Plumber Poo | Poo Pipes (rotate-the-pipes puzzle) | 310 |
| Musketeer Poo | Poo Duel (sword timing) | 330 |
| Fairy Poo | Poo Path (steer down a winding path) | 350 |
| Clown Poo | Poo Juggle (keep balls in the air) | 370 |
| Unicorn Poo | Rainbow Blast (shoot the grumpy clouds) | 390 |
| Chef Poo-la-la | Poo Kitchen (tap ingredients in ticket order) | 410 |
| Poo-peroni | Pizza Spin (throw pepperoni at a spinning pizza) | 430 |
| Doctor Plopsy | Poo Clinic (sort sick and healthy patients) | 450 |
| Big Poo-ger | Poo Grill (flip the burgers on time) | 470 |
| Poo-saurus Rex | Meteor Stomp (smash falling meteors) | 490 |
| Dr. Flossy | Poo Dentist (scrub the teeth) | 510 |
| Gamer Poo | Pooball (pinball) | 530 |
| Pinky Plop | Poo Drop (fall through the gaps) | 550 |
| Crumbly Poo | Poo Match (match-3 puzzle) | 570 |
| Zombie Poo | Duck Shoot (shooting gallery) | 590 |
| Poonut Butter | PB Squeeze (hold to fill to the line) | 610 |
| Santa Poo | Chimney Drop (drop presents from the sleigh) | 630 |
| Frosty the Snowpoo | Poo Curling (aim, power, sweep) | 650 |
| Gingerpoo | Gumdrop Dots (tap the numbers in order) | 670 |
| Poo-guin | Ice Fishing (catch fish, not boots) | 690 |
| Poo-dini | Cup Shuffle (follow the poo under the cups) | 710 |
| Vincent van Poo | Pattern Painter (paint the picture from memory) | 730 |
| Slapshot Poo | Poo Shootout (shoot past the goalie) | 750 |
| Robo-Poo 3000 | Gear Maze (grab the gears, dodge the socks) | 770 |
| Happy Poo Year | Fireworks Pop (pop only the matching colour) | 790 |
| Snow Day Poo | Poo Sled (steer through the flags) | 810 |
| Sherlock Poomes | Odd Poo Out (spot the poo that's different) | 830 |
| Putt-Putt Poo | Mini Golf (9 holes, fewest shots) | 850 |
| Choo-Choo Poo | Poo Train (pick up riders, don't crash) | 870 |
| Trailblazer Poo | Number Hunt (tap numbers in order, skip counting) | 890 |
| Eco Poo | Sort It Out (recycle, compost or garbage) | 910 |
| Tippy-Toe Poo | Balance Beam (roll the ball to the star) | 930 |
| Stretchy Gym Poo | Bar Swing (swing forward, tap to fly to the next bar) | 950 |

Party points fill an egg. When it is full she taps it to hatch (7 taps) and the meter resets, so only one poo hatches at a time. Once thirty are hatched, the Poo Disco opens (it stays at thirty so newer poos don't close it for players who already had it), and hatched poos dance there.

Each scored game has three titles (Little Stinker, Super Pooper, Poo Master); the score levels are in `TITLES`.

To add a poo: add an entry to `POOS`, write a game object with `tap`, `pointer`, `update(dt)` and `draw(ctx)`, and add it to `GAMES`.

## Extras

- **Poo shop:** spend party points on 20 hats, glasses, capes, poo colors and home-room backgrounds (prices from 150 to 2,000 stars). Rare hats (Golden Crown, Rainbow Afro, Angel Halo, Flame Hair) only come from golden eggs.
- **Golden eggs:** earned the first time a game reaches its top title (Poo Master). Tap to hatch (9 taps) for a rare hat, or 25 bonus stars once all four are owned.
- **Sticker book:** every poo hatched, every title, and 10 special stickers.
- **Rename:** each player can give any hatched poo their own name (14 letters max).
- **Play vs. a friend:** two players take turns on the same game; the winner gets 5 bonus stars.

- **Mystery eggs:** every player hatches the poos in their own random order (the first is always Sir Plops-a-Lot). Costs go up by hatch number, and unhatched poos are hidden.
- **Egg price cap:** eggs get a bit pricier for the first few poos, then stay at 150 party points each so the collection never turns into a grind.
- **Menu jingle:** the family's own recorded poo party jingle (embedded in index.html) plays once when the game is opened (after the first tap), with a synth whistle as backup; it plays on the menu screens (after the first tap) and stops during games. The Sound button turns it off.
- **Players:** Farrah, Mia, Gemma, Mommy, Daddy and a Guest each have their own save, hatching order, hats and stickers, and can play each other in 2-player mode.
- **Play bar:** after tapping a poo, Play and Challenge sit in a bar at the bottom of the screen, so no scrolling is needed.
- **Swipe safety:** a back swipe (or leaving the app) during a game pauses it with Keep playing / Quit game, pull-to-refresh is off, and "Add to Home screen" opens the game full screen with no browser bars (manifest.webmanifest, icons, a sw.js that saves nothing).
- **Move to another device:** on the "Who's playing?" screen, 💾 saves every player to a file and loads one on the other phone or tablet (asks before replacing).
- **Challenge mode:** every scored game (48) has an optional orange 🔥 Challenge button beside Play. The normal game is unchanged; the challenge adds a new obstacle. Beating the goal score the first time gives 10 bonus stars, a 🔥 on the poo and a challenge sticker. A challenge score also counts toward the game's best score and stars (titles); the challenge best and 🔥 are kept separately (`CHAL` in index.html).
- **Quitting keeps the score:** the ✕ button and Quit game end the round with the score so far (each game has a `quit()` that returns it).
- **Two open copies:** if the game is open twice (a browser tab and the home screen app), a save in one is read into the other, so old stars are never written back.
  - Astro Poo (Poo Bounce): **Space Rocks** fly across; bump one and you tumble down. Goal 40.
  - Flappy McPlop (Flappy Poo): **Wobbly Towers**, the gaps slide up and down. Goal 10.
  - Sir Plops-a-Lot (Poo Catcher): **Windy Day**, gusts blow the falling poos sideways. Goal 50.
  - Skater Poo (Poo Runner): **Toilet Holes** in the floor to jump over. Goal 20.
  - Racer Poo (Poo Race): **Lane Changers**, some cars switch lanes (watch the blinkers). Goal 120.
- **Expert mode (Daddy only):** a toggle on the home screen runs all the scored games at 2x speed. It is switched off in 2-player games so it stays fair.
