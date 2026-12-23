# HATCHLING: Rise to Apex

*A TheBros game.* An SNES-style pixel-art dinosaur adventure that runs in any web browser. Everything (art, music and sound effects) is generated in code, so the whole game is one file: `hatchling.html`. The repo's home page (`index.html`) links to every app here.

**Also in this repo:** [Dino Clicker](https://teachertested.github.io/TheBros/dino-clicker.html) (`dino-clicker.html`). Click a giant T-Rex for points and hire 7 kinds of dino helpers that click it for you. It has golden eggs, prizes for your T-Rex, and auto-save.

**And:** [Titan Boa](https://teachertested.github.io/TheBros/titan-boa.html) (`titan-boa.html`), a snake game for 1 or 2 players. Eat glowing blue and yellow orbs to level up (each level costs 10% more than the last), grab speed boosts and power-ups, and bite smaller bot snakes head-on. Every 10 levels a guardian appears; beat it to evolve into a new snake with its own ability. Collect gold nuggets for premium skins, fill the Snake-Dex, earn achievements, and face the Titan Boa in the battle arena at level 100. It has 3 save slots, plus 2-player Versus and Co-op on one keyboard (WASD + Space, arrows + Enter).

**And:** [Egg Heist](https://teachertested.github.io/TheBros/egg-heist.html) (`egg-heist.html`), a pixel-art stealth game. You're a tiny raptor stealing eggs from sleeping giants. Every step sends out a noise ripple, and different eggs change how you move. Throw rocks, roll logs, or get two giants arguing to clear the way. Stolen eggs hatch into raptors with their own skills. It has 12 levels, a sunrise timer, and auto-save. Keyboard: arrows or WASD to move, Shift to tiptoe, Space to run, click or F to throw, E to drop an egg or finish, Q for a skill. It also has touch controls.

**And:** [Dino Showdown](https://teachertested.github.io/TheBros/dino-showdown.html) (`dino-showdown.html`), a pixel-art fighting game for 1 or 2 players. Pick from 8 dinosaurs (4 to start, 3 to unlock in the one-player ladder, and a secret boss), each with its own heavy attack and rage move. The 5 arenas have hazards like geysers, tar pits, and a crumbling cliff, and there are Tiny Dinos and Meteor Madness party modes. Player 1: WASD to move, jump, and block, F light, G heavy, H rage. Player 2: arrows, then `,` light, `.` heavy, `/` rage. It is also set up for game controllers and touch.

**And:** [Nest Defenders](https://teachertested.github.io/TheBros/nest-defenders.html) (`nest-defenders.html`), a pixel-art tower defense game. Guard ten eggs from the Egg Heist raptor gang with 7 kinds of defenders, each of which can evolve in two ways. Move Mama Maia the Maiasaura to bite thieves, roar, and rescue stolen eggs. There are 6 maps, some with floods, lava, and geysers, plus an endless mode, an easier setting, and auto-save. Click a card (or press 1 to 7), then click the ground to build. Arrows or WASD move Mama, Space roars, Enter starts the next wave. It also has touch controls.

**And:** [Dino Park Panic](https://teachertested.github.io/TheBros/dino-park-panic.html) (`dino-park-panic.html`), a pixel-art dinosaur park game. By day, build pens, hatch 9 kinds of dinosaurs, and keep them fed and happy, because upset dinosaurs break out. Each night brings a new crisis, like a storm that cuts the power, thick fog, a stampede, or the Queen. Round up escaped dinosaurs in your jeep with food or tranquilizer darts, and mix 72 possible hybrids in the lab. There are 10 days, then an endless mode, plus an easier setting and auto-save. Arrows or WASD drive, Space gives food, F shoots a dart. It also has mouse and touch controls.

**Player counts:** the home page shows how many people are playing now and how many have ever played. Each game reports to the counter with one line just before `</body>`: `<script src="players.js" defer></script>`. Keep that line when you update a game, and add it to new ones. Each browser counts as one player. It gets a random ID, and nothing else about the player is saved. The counter runs on the free Neon project `thebros`, and its code is in `player-counter/`.

## How to play

1. Pick an egg and tap **A** to hatch it.
2. Eat creatures with a **green outline** to grow. **Yellow** means an even match. **Red** means run!
3. Hit tougher creatures with your special ability to knock them out, then eat them.
4. Grow through seven stages (Hatchling → Juvenile → Subadult → Adult → Alpha → Titan → Apex) to break through the gates into new areas.
5. As an Alpha, defeat and eat the **T-Rex** in the volcano or the **Titanoboa** in the swamp to win. Beat both to unlock **golden eggs**.
6. Keep growing into a Titan and an Apex to reach the southern lands and their two new giants: the **Mosasaurus** in the lagoon and the **Quetzalcoatlus** on the sky roost. Beat all four bosses for the true ending and **diamond eggs**.

## The dinos

| Egg | Ability |
| --- | --- |
| Velociraptor | **Pounce**: a quick dash strike. Fastest dino. |
| Microraptor | **Glide**: fly over water, lava and enemies, then dive-bomb. |
| Spinosaurus | **Snap**: a wide, powerful bite. Can swim through deep water. |
| Carnotaurus | **Charge**: ram and stun enemies. Toughest dino. |

## Controls

| | Keyboard | Gamepad | Touch |
| --- | --- | --- | --- |
| Move | Arrows / WASD | Stick / D-pad | Drag on the left side |
| Ability | Space / Z / J | A | A button |
| Pause | Enter / P | Start | II button |
| Map | M | Select / Y | Pause menu |
| Mute | N | | Pause menu |

## Features

- 4 playable dinosaurs, each with a growth path whose look changes at every stage
- 8 zones (Nesting Grounds, Fern Jungle, Misty Swamp, Volcanic Badlands, Red Rock Canyon, Sunny Shores, Sauropod Valley, Frosty Peaks) plus 4 boss lairs
- 7 power-up orbs: Speed, Shield, Prey Magnet, 2x Growth, Camouflage, Mighty Roar and Heal
- 39 prehistoric creatures plus the 4 bosses, each with a real fact in the **Dino-Dex** (43 entries)
- Four multi-phase boss fights: T-Rex, Titanoboa, Mosasaurus and Quetzalcoatlus
- Unlockable egg skins: **gold** (beat the T-Rex and the Titanoboa) and **diamond** (beat all four bosses). Pick a skin with up/down on the egg screen
- **3 save slots** labeled with arcade-style initials. Each player gets their own dino, Dino-Dex and unlocked skins, and the game autosaves as you play
- **Erase Save** (one player, from that player's save menu) and **Erase All Saves** (title screen) for a fresh start. Both ask to confirm first
- Chiptune music with SNES-style echo

## Playing it online

To get a shareable link, turn on GitHub Pages for this repo (**Settings → Pages → Deploy from a branch → `main` / root**). The home page will be at `https://teachertested.github.io/TheBros/` and the game at `https://teachertested.github.io/TheBros/hatchling.html`.
