# WW2 — A Side-Scrolling Platformer

A 2D side-scrolling WW2 platformer built with **JavaScript** and **[p5.js](https://p5js.org/)**. Fight your way across a war-torn battlefield. Dodge minefields, artillery strikes and bomber drones, stomp enemy soldiers, collect supply crates to secure each checkpoint, and reach the extraction jeep to complete the mission.

---

## 🎮 How to Play

| Key | Action |
|-----|--------|
| `←` / `→` | Move left / right |
| `↑` | Jump |
| `F` | Fire rifle (unlocked at Checkpoint 2) |
| `Spacebar` | Start game / restart after win or loss |

### Objective
1. **Collect supply crates** to raise your score.
2. **Reach each checkpoint flag** once you have enough score. Secured checkpoints become your respawn point.
3. **Survive to the final checkpoint.** Then head right to the **extraction jeep** to win.

### Checkpoints

| Checkpoint | Score needed | Unlocks / Warning |
|------------|--------------|-------------------|
| CP1 | 5 | Minefield ahead |
| CP2 | 10 | 🔫 Rifle unlocked (press `F`) |
| CP3 | 12 | Killer drones zone |
| CP4 (Extraction) | 16 | Extraction jeep inbound |

### Scoring
- **Supply crate:** +1
- **Stomping an enemy soldier:** +1
- **Shooting down a drone:** adds to your score

### Lives & Health
- You start with **5 lives** (shown as helmets in the top-right).
- You lose a life by falling into a canyon, stepping on a mine, getting shot or touched by a soldier, being hit by a drone's bomb, or being caught in an artillery strike.
- **Medikits** appear once you are below full lives. Pick one up to restore a life.
- Lose all lives and it's **MISSION FAILED**.

---

## ✨ Features

- **Scrolling camera** that follows the player across a level about 9,000 px wide
- **Enemy soldiers** that patrol, chase the player when close, and shoot back
- **Bomber drones** that patrol the sky and drop bombs, including a tougher drone with more health
- **Random artillery strikes** with a target marker and a falling shell
- **Landmines** with blinking lights and explosion effects
- **Moving and static platforms** to cross wide canyons
- **Rifle** with angled bullets and tracer sparks
- **Particle effects**: sparks, smoke, explosions and blood splatter
- **Screen shake** and a **red damage flash** when hit
- **Checkpoint respawn system**
- **Extraction jeep ending** with a victory screen showing final score and lives left
- **Atmospheric scenery**: ruins, bunkers, sandbags, barbed-wire barricades, warning signs, burnt forest, AA guns that track the player, bomber planes, clouds and a moon
- **Full sound design**: background music, jump, gunshots, explosions, pickups, death, level-complete and victory sounds

---

## 📁 Project Structure

```
WW2 FINAL PROJECT/
├── index.html          # Entry point – loads p5 and all game scripts
├── sketch.js           # Main game loop, level setup, scenery, player, UI, input
├── enemy.js            # Enemy soldier (patrol, chase, shoot, stomp detection)
├── bomberDrone.js      # Bomber drone (patrol, bombing, health, crash)
├── platforms.js        # Platform factory (static & moving platforms)
├── p5.min.js           # p5.js library (v0.7.2)
├── p5.sound.min.js     # p5.sound library (v0.3.8)
└── assets/
    ├── BGBG.jpg              # Start-screen background
    ├── gameMusic.wav         # Background music
    ├── jump.wav
    ├── gunShot.mp3
    ├── mineExplosion.wav
    ├── collectableFound.wav
    ├── scream.wav            # Falling into a canyon
    ├── deathSound.wav
    ├── levelComplete.wav
    └── victory.wav
```

---

## 🚀 Running the Game

Because the game loads sound and image files, browsers block it if you just double-click `index.html`. Run it through a local web server instead.

**Option 1: VS Code Live Server**
1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.

**Option 2: Python**
```bash
cd "WW2 FINAL PROJECT"
python3 -m http.server 8000
```
Then open <http://localhost:8000> in your browser.

**Option 3: GitHub Pages (play online)**
1. Push the project to a GitHub repository, with `index.html` in the repository root.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your game will be live at `https://<your-username>.github.io/<repo-name>/`.

> 💡 Click on the game window once before pressing keys so the browser picks up keyboard input and allows audio to play.

---

## 🛠️ Built With

- [p5.js](https://p5js.org/): creative coding library for drawing and the game loop
- [p5.sound](https://p5js.org/reference/#/libraries/p5.sound): audio playback
- Sound effects sourced from [Freesound](https://freesound.org/)

---

## 👤 Author

**Your Name**: [GitHub profile](https://github.com/your-username)

Made as a final project.
