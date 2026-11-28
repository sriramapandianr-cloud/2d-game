/*

- Copy your game project code into this file
- for the p5.Sound library look here https://p5js.org/reference/#/libraries/p5.sound
- for finding cool sounds perhaps look here
https://freesound.org/


*/
/*

- Copy your game project code into this file
- for the p5.Sound library look here https://p5js.org/reference/#/libraries/p5.sound
- for finding cool sounds perhaps look here
https://freesound.org/


*/
let floorPos_y;
let gameChar_x;
let gameChar_y;
let gameChar_width;
let isLeft;
let isRight;
let isFalling;
let isPlummeting;
let isLost;
let isContact;
let clouds;
let trees;
let bomberjet_x;
let smoke;
let brokenWalls;
let warningSigns;
let debris;
let canyons;
let collectables;
let cameraPos_x;
let score;
let mines;
let flagPole;
let lives;
let ruins;
let bunkers;
let platforms;
let jumpVelocity;
let barricade_x;
let enemies;
let medikits;
let jumpSound;
let explosionSound;
let collectableSound;
let fallingSound;
let shakeScreen;
let gunSound;
let deathSound;
let hasRifle;
let playerBullets;
let drones;
let facingRight;
let sparks;
let damageFlash;
let artilleryStrikes;
let gameStarted = false;
let menuBackground;
let carX;
let carY;
let playerInCar;
let isWon;
let burntForest;
let aaGuns;
let victorySound;
let levelFinish;
let reSpawnMute = false;
let gameMusic;


function preload() {
    soundFormats('mp3', 'wav');

    //load your sounds here
    jumpSound = loadSound('assets/jump.wav');
    jumpSound.setVolume(1);

    explosionSound = loadSound('assets/mineExplosion.wav');
    explosionSound.setVolume(1);

    collectableSound = loadSound('assets/collectableFound.wav');
    collectableSound.setVolume(1);

    fallingSound = loadSound('assets/scream.wav');
    fallingSound.setVolume(1);

    gunSound = loadSound('assets/gunShot.mp3');
    gunSound.setVolume(1);

    deathSound = loadSound('assets/deathSound.wav');
    deathSound.setVolume(1);

    menuBackground = loadImage('assets/BGBG.jpg');

    victorySound = loadSound('assets/victory.wav');
    victorySound.setVolume(1);

    levelFinish = loadSound('assets/levelComplete.wav');
    levelFinish.setVolume(1);

    gameMusic = loadSound('assets/gameMusic.wav');
    gameMusic.setVolume(1);


}

function setup() {
    createCanvas(windowWidth, windowHeight);
    floorPos_y = height * 3 / 4;
    lives = 5;
    startGame();
}

function startGame() {
    gameChar_x = width / 2;
    gameChar_y = floorPos_y;
    gameChar_width = 40;
    isLeft = false;
    isRight = false;
    isFalling = false;
    isPlummeting = false;
    isLost = false;
    cameraPos_x = 0;
    score = 0;
    jumpVelocity = 0;
    barricade_x = -1500;
    shakeScreen = 0;
    hasRifle = false;
    facingRight = true;
    playerBullets = [];
    sparks = [];
    damageFlash = 0;
    artilleryStrikes = [];
    // START OF MY OWN CUSTOM CODE
    clouds = [];
    for (let i = 0; i < 50; i++) {
        clouds.push({
            X: random(0, 6000),
            Y: random(50, 250),
            Width: random(100, 200),
            Height: random(30, 70)

        });
    }

    trees = [];
    let treesPostions = [295, 408, 620, 725, 960, 1060, 1295, 1405, 1560, 1673, 1880, 1993, 2193, 2306, 2470, 2583, 2770, 2883];
    let treeHeight = random(110, 130);
    for (let i = 0; i < treesPostions.length; i++) {
        trees.push({
            X: treesPostions[i],
            Y: floorPos_y - treeHeight,
            TW: random(20, 30),
            TH: treeHeight

        });
    }

    bomberjet_x = [0, 460, 800, 1220, 1500, 2000, 2350, 2600, 2850, 3100, 3350];

    smoke = [];
    for (let i = 0; i < 20; i++) {
        smoke.push({
            x: random(0, width),
            y: floorPos_y - 20,
            size: random(20, 40)
        })
    }

    canyons = [
        { x_pos: 160, width: 100 },
        { x_pos: 515, width: 100 },
        { x_pos: 1100, width: 100 },
        { x_pos: 1345, width: 100 },
        { x_pos: 1600, width: 100 },
        { x_pos: 2000, width: 100 },
        { x_pos: 2400, width: 100 },
        { x_pos: 2700, width: 100 },
        { x_pos: 3300, width: 100 },
        { x_pos: 3800, width: 100 },
        { x_pos: 4100, width: 100 },
        { x_pos: 5300, width: 300 },
        { x_pos: 5800, width: 300 },
        { x_pos: 6500, width: 100 },
        { x_pos: 7100, width: 300 },
        { x_pos: 7800, width: 300 }
        // Removed the massive gap at 8300 so the Jeep has a road!
    ]

    collectables = [
        { x: 300, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 900, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 1270, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 1900, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 2500, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 3150, y: floorPos_y - 120, size: 30, isFound: false },
        { x: 3700, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 4150, y: floorPos_y - 150, size: 30, isFound: false },
        { x: 4600, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 5700, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 6200, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 6600, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 7500, y: floorPos_y - 20, size: 30, isFound: false },
        { x: 8100, y: floorPos_y - 20, size: 30, isFound: false }
    ]

    brokenWalls = [
        { x: 1800, width: 120, height: 80 },
        { x: 2300, width: 100, height: 110 },
        { x: 2700, width: 150, height: 60 }

    ]
    warningSigns = [
        { x_pos: -200, label: "MINES" },
        { x_pos: -700, label: "DANGER" },
        { x_pos: -1200, label: "HALT" },
        { x_pos: 3050, label: "MINES AHEAD" },
    ];
    debris = [];
    for (let i = 0; i < 15; i++) {
        debris.push({
            x: random(-1500, -100),
            y: floorPos_y,
            size: random(10, 25),
            type: floor(random(0, 2))
        });
    }
    mines = [
        { x_pos: -250, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: -400, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: -550, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: -800, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 3100, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 3250, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 3500, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 3750, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 4000, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 4200, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 4300, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 4450, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 4570, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 4690, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 4890, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 6850, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 6950, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 7500, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 7580, size: 20, isExploded: false, explosionTimer: 0 },
        { x_pos: 7660, size: 20, isExploded: false, explosionTimer: 0 },
    ];
    flagPole = [
        { x_pos: 3000, isReached: false },
        { x_pos: 5000, isReached: false },
        { x_pos: 6200, isReached: false },
        { x_pos: 8400, isReached: false },
    ];
    ruins = [];
    let r_x = 1500;
    while (r_x < 6000) {
        let r_w = random(30, 80);
        let r_h = random(50, 150);
        ruins.push({
            x: r_x,
            y: floorPos_y,
            w: r_w,
            h: r_h,
            hasWindow: random() > 0.6
        });
        r_x += r_w;
    }
    bunkers = [
        { x: 40, w: 120, h: 50 },
        { x: 3200, w: 120, h: 50 },
        { x: 3600, w: 120, h: 50 },
        { x: 4500, w: 120, h: 50 },
        { x: 5000, w: 120, h: 50 },
        { x: 5500, w: 120, h: 50 },
        { x: 6000, w: 120, h: 50 },

    ];
    platforms = [];
    platforms.push(createPlatform(3075, floorPos_y - 100, 150));
    platforms.push(createPlatform(3375, floorPos_y - 120, 150));
    platforms.push(createPlatform(3675, floorPos_y - 90, 150));
    platforms.push(createPlatform(3875, floorPos_y - 100, 150));
    platforms.push(createPlatform(4075, floorPos_y - 110, 150));
    platforms.push(createPlatform(4175, floorPos_y - 130, 150));
    platforms.push(createPlatform(4375, floorPos_y - 100, 150));
    platforms.push(createPlatform(4675, floorPos_y - 130, 150));
    platforms.push(createPlatform(5350, floorPos_y - 90, 100, 100, 1.5));
    platforms.push(createPlatform(5850, floorPos_y - 80, 100, 100, 1.5));
    platforms.push(createPlatform(6500, floorPos_y - 80, 80, 120, 2.5));
    platforms.push(createPlatform(7100, floorPos_y - 90, 80, 170, 3));
    platforms.push(createPlatform(7100, floorPos_y - 100, 80, 220, 4));
    platforms.push(createPlatform(7800, floorPos_y - 80, 100, 300, 2.5));

    enemies = [];
    enemies.push(new Enemy(3500, floorPos_y, 3500, 6000));
    enemies.push(new Enemy(-1400, floorPos_y, -1400, -200));
    enemies.push(new Enemy(5650, floorPos_y, -5600, 5750));
    enemies.push(new Enemy(1200, floorPos_y, 1000, 1400));
    enemies.push(new Enemy(2200, floorPos_y, 2000, 2400));
    enemies.push(new Enemy(4800, floorPos_y, 4500, 4900));

    medikits = [
        { x: 700, y: floorPos_y, size: 30, isFound: false },
        { x: 2900, y: floorPos_y, size: 30, isFound: false },
        { x: 4150, y: floorPos_y - 130, size: 30, isFound: false },
        { x: 4800, y: floorPos_y, size: 30, isFound: false },
        { x: 5400, y: floorPos_y - 90, size: 30, isFound: false },
        { x: 6300, y: floorPos_y, size: 30, isFound: false },
        { x: 7140, y: floorPos_y - 90, size: 30, isFound: false },
        { x: 8200, y: floorPos_y, size: 30, isFound: false },
    ];

    drones = [];
    drones.push(new BomberDrone(6500, floorPos_y - 200, 6300, 6800));
    drones.push(new BomberDrone(7000, floorPos_y - 250, 6700, 7400));
    drones.push(new BomberDrone(7600, floorPos_y - 220, 7200, 8000));
    drones.push(new BomberDrone(6600, floorPos_y - 250, 6400, 6900));
    drones.push(new BomberDrone(7300, floorPos_y - 250, 7000, 7600));
    drones.push(new BomberDrone(7950, floorPos_y - 300, 7700, 8200, 10));

    // Car spawns closer to Checkpoint 4
    carX = 8900;
    carY = floorPos_y - 15;
    playerInCar = false;
    isWon = false;
    reSpawnMute = false;

    burntForest = [];
    for (let i = 0; i < 30; i++) {
        burntForest.push({
            x: random(6000, 8000),
            y: floorPos_y,
            height: random(80, 150),
            width: random(4, 8),
            branchAngle: random(-PI / 4, PI / 4)
        });
    }

    aaGuns = [
        { x: 6800, angle: 0 },
        { x: 7400, angle: 0 },
        { x: 8100, angle: 0 }
    ];
}

function drawCloud() {
    noStroke();
    fill(255, 255, 255, 80);
    for (let i = 0; i < clouds.length; i++) {
        let c = clouds[i];
        ellipse(c.X, c.Y, c.Width, c.Height);
    }
}

function drawMountain() {
    fill(100, 100, 100);
    beginShape();
    vertex(0, floorPos_y);
    vertex(250, floorPos_y - 350);
    vertex(500, floorPos_y - 200);
    vertex(715, floorPos_y - 290);
    vertex(920, floorPos_y);
    endShape();
    //mountain 2
    fill(45, 45, 45);
    beginShape();
    vertex(830, floorPos_y);
    vertex(1040, floorPos_y - 420);
    vertex(1175, floorPos_y - 270);
    vertex(1275, floorPos_y - 350);
    vertex(width, floorPos_y);
    endShape();
}

function drawTrees() {
    for (let i = 0; i < trees.length; i++) {
        let t = trees[i];
        fill(40, 30, 20);
        rect(trees[i].X, trees[i].Y, trees[i].TW, trees[i].TH);
        fill(60, 60, 60, 200);
        triangle(trees[i].X - 40, trees[i].Y, trees[i].X + 10, trees[i].Y - 60, trees[i].X + 60, trees[i].Y);
        triangle(trees[i].X - 40, trees[i].Y - 30, trees[i].X + 10, trees[i].Y - 90, trees[i].X + 60, trees[i].Y - 30);
        triangle(trees[i].X - 40, trees[i].Y - 60, trees[i].X + 10, trees[i].Y - 120, trees[i].X + 60, trees[i].Y - 60);
    }
}

function drawCollectables(t_collectables) {
    for (let i = 0; i < t_collectables.length; i++) {
        let d = dist(gameChar_x, gameChar_y, t_collectables[i].x, t_collectables[i].y);
        if (d < 30 && t_collectables[i].isFound == false) {
            t_collectables[i].isFound = true;
            score++;
            collectableSound.play();
        }
        if (t_collectables[i].isFound == false) {
            let hover = sin(frameCount * 0.05 + i) * 5;
            let drawY = t_collectables[i].y + hover;
            fill(100, 80, 50);
            rect(t_collectables[i].x - t_collectables[i].size / 2, drawY - t_collectables[i].size, t_collectables[i].size, t_collectables[i].size, 3);
            stroke(60, 50, 30);
            strokeWeight(2);
            line(t_collectables[i].x - t_collectables[i].size / 2, drawY - t_collectables[i].size * 0.7, t_collectables[i].x + t_collectables[i].size / 2, drawY - t_collectables[i].size * 0.7);
            line(t_collectables[i].x - t_collectables[i].size / 2, drawY - t_collectables[i].size * 0.3, t_collectables[i].x + t_collectables[i].size / 2, drawY - t_collectables[i].size * 0.3);
        }
    }
}

function drawCanyon(t_canyons) {
    for (let i = 0; i < t_canyons.length; i++) {
        fill(20, 15, 10);
        rect(t_canyons[i].x_pos, floorPos_y, t_canyons[i].width, 220);

        let cond1 = gameChar_y >= floorPos_y
        let cond2 = gameChar_x - gameChar_width / 2 > (t_canyons[i].x_pos)
        let cond3 = gameChar_x + gameChar_width / 2 < (t_canyons[i].x_pos + t_canyons[i].width)

        if (cond1 && cond2 && cond3) {
            isPlummeting = true;
            if (!fallingSound.isPlaying()) {
                fallingSound.play();
            }

        }
    }
    if (isLost) {
        fill(255, 0, 0);
        textSize(20);
        textAlign(CENTER);
        text("MISSION FAILED !", cameraPos_x + width / 2, height / 2);
    }
}

function drawflagPole() {

    let touchingAnyFlag = false;

    //pole
    for (let i = 0; i < flagPole.length; i++) {
        fill(192, 192, 192);
        rect(flagPole[i].x_pos, floorPos_y - 250, 10, 250);
        ellipse(flagPole[i].x_pos + 5, floorPos_y - 250, 10, 10);

        //flag
        if (flagPole[i].isReached == true) {
            fill(189, 183, 107);
            triangle(flagPole[i].x_pos, floorPos_y - 250, flagPole[i].x_pos, floorPos_y - 200, flagPole[i].x_pos + 100, floorPos_y - 225);
        } else {
            fill(189, 183, 107);
            triangle(flagPole[i].x_pos, floorPos_y - 100, flagPole[i].x_pos, floorPos_y - 50, flagPole[i].x_pos + 100, floorPos_y - 75);
        }

        let d = dist(gameChar_x, gameChar_y, flagPole[i].x_pos, floorPos_y);

        if (d < 15 && score >= 5 && i == 0) flagPole[i].isReached = true;
        if (d < 15 && score >= 10 && i == 1) flagPole[i].isReached = true;
        if (d < 15 && score >= 12 && i == 2) flagPole[i].isReached = true;
        if (d < 15 && score >= 16 && i == 3) flagPole[i].isReached = true;

        if (d < 15 && flagPole[i].isReached) {
            touchingAnyFlag = true;
        }
    }
    if (touchingAnyFlag) {
        if (!reSpawnMute && !levelFinish.isPlaying()) {
            levelFinish.loop();
        }
    } else {
        reSpawnMute = false;
        if (levelFinish.isPlaying()) {
            levelFinish.stop();
        }
    }

}

function checkPlayerDead() {
    if (gameChar_y > height) {
        lives -= 1;
        damageFlash = 150;

        if (lives > 0) {
            reSpawn();
        }
        else {
            isLost = true;
        }
    }
}

function drawLifetoken() {
    fill(0);
    for (let i = 0; i < lives; i++) {
        let x = 40 * i + 1300;
        let y = 30;
        noStroke();
        fill(85, 107, 47);
        arc(x, y, 30, 25, PI, TWO_PI);

        fill(70, 90, 30);
        rect(x - 17, y - 2, 34, 4, 2);

        fill(255, 255, 255, 200);
        ellipse(x, y - 6, 6, 6);
    }
}

function drawRuins() {
    for (let i = 0; i < ruins.length; i++) {
        let r = ruins[i];
        fill(60, 65, 70, 220);
        noStroke();
        rect(r.x, r.y - r.h, r.w, r.h);
        if (r.hasWindow) {
            fill(255);
            rect(r.x + 10, r.y - r.h + 10, 10, 20);
        }
    }
}

function drawBomberJet() {
    for (let i = 0; i < bomberjet_x.length; i++) {
        fill(85, 107, 47);
        ellipse(bomberjet_x[i], 200, 150, 50);
        triangle(bomberjet_x[i] - 10, 175, bomberjet_x[i] - 25, 125, bomberjet_x[i] + 10, 175);
        triangle(bomberjet_x[i] - 5, 225, bomberjet_x[i] - 20, 255, bomberjet_x[i] + 15, 225);
        triangle(bomberjet_x[i] - 70, 190, bomberjet_x[i] - 80, 160, bomberjet_x[i] - 50, 190);
        //nose
        if (random(1) > 0.9) {
            fill(255, 255, 0);
            ellipse(bomberjet_x[i] + 65, 200, 10, 15);
        }
        bomberjet_x[i] += 3;
        if (bomberjet_x[i] > 6000) {
            bomberjet_x[i] = width - 1400;
        }
    }
}

function drawSmoke() {
    for (let i = 0; i < smoke.length; i++) {
        let smokeAlpha = random(100, 200);
        fill(50, 50, 50, smokeAlpha);
        ellipse(smoke[i].x, smoke[i].y, smoke[i].size);

        smoke[i].y -= 1;
        smoke[i].size += 0.25;
    }
}

function drawWeaponUI() {
    if (hasRifle) {
        fill(0, 0, 0, 150);
        noStroke();
        rect(180, 30, 120, 40, 8);

        // "WEAPON" Label
        fill(255, 215, 0);
        textSize(12);
        textAlign(LEFT, CENTER);
        textStyle(BOLD);
        text("WEAPON:", 190, 50);
        textStyle(NORMAL);

        // little rifle icon
        fill(120, 70, 30);
        rect(255, 48, 15, 5, 2);
        fill(100);
        rect(265, 46, 25, 3);
        fill(40);
        rect(265, 49, 4, 6);
    }
}

function drawSandbag() {
    for (let i = 1; i < 12; i++) {
        fill(222, 184, 135);
        let sx = i * 400;
        rect(sx, floorPos_y - 20, 60, 20, 5);
        rect(sx + 10, floorPos_y - 40, 40, 20, 5);
    }
}

function drawBrokenWalls() {
    for (let i = 0; i < brokenWalls.length; i++) {
        rect(brokenWalls[i].x, floorPos_y - brokenWalls[i].height, brokenWalls[i].width, brokenWalls[i].height);
        fill(60, 60, 65);
        rect(brokenWalls[i].x, floorPos_y - brokenWalls[i].height, brokenWalls[i].width / 4, 10);
        rect(brokenWalls[i].x + brokenWalls[i].width * 0.7, floorPos_y - brokenWalls[i].height, brokenWalls[i].width / 4, 15);
        fill(80, 80, 85);
    }
}

function drawWarningSigns() {
    for (let i = 0; i < warningSigns.length; i++) {
        let s = warningSigns[i];

        // The Post
        stroke(40);
        strokeWeight(4);
        line(s.x_pos, floorPos_y, s.x_pos, floorPos_y - 60);

        // The Sign Board
        noStroke();
        fill(150, 50, 50); // Rusty Red
        rect(s.x_pos - 30, floorPos_y - 80, 60, 30, 2);

        // Text on sign
        fill(255);
        textSize(12);
        textAlign(CENTER);
        text(s.label, s.x_pos, floorPos_y - 62);
    }
}

function drawBarricade() {
    stroke(50, 50, 55);
    strokeWeight(4);
    for (let i = 0; i < 6; i++) {
        let x = barricade_x + i * 40;
        line(x, floorPos_y, x + 20, floorPos_y - 40);
        line(x + 20, floorPos_y, x + floorPos_y + 40);
        line(x - 10, floorPos_y - 20, x + 30, floorPos_y - 20);
    }
    noFill();
    stroke(80, 80, 80);
    strokeWeight(1.5);
    for (let i = 0; i < 12; i++) {
        ellipse(barricade_x + 10 + (i * 18), floorPos_y - 20, 30, 30);
        ellipse(barricade_x + 20 + (i * 18), floorPos_y - 12, 25, 25);
    }
}

function drawDebris() {
    for (let i = 0; i < debris.length; i++) {
        fill(60, 60, 50);
        rect(debris[i].x, debris[i].y - 5, debris[i].size, 5);
        ellipse(debris[i].x + debris[i].size / 2, debris[i].y - 5, debris[i].size / 2);
    }
}

function drawMines() {
    for (let i = 0; i < mines.length; i++) {
        if (mines[i].isExploded) {
            fill(50, 45, 40);
            arc(mines[i].x_pos, floorPos_y, mines[i].size, mines[i].size / 2, PI, TWO_PI);
            fill(150, 0, 0);
            ellipse(mines[i].x_pos, floorPos_y - 5, mines[i].size - 16, 2);

        }
        else {
            fill(40, 45, 40);
            arc(mines[i].x_pos, floorPos_y, mines[i].size, mines[i].size / 2, PI, TWO_PI);
            if (frameCount % 40 < 20) {
                fill(255, 0, 0);
            }
            else {
                fill(100, 0, 0);
            }
            ellipse(mines[i].x_pos, floorPos_y - mines[i].size / 2, 6, 6);
        }

        if (mines[i].explosionTimer > 0) {
            noStroke();
            fill(255, 150, 0, mines[i].explosionTimer * 8);
            ellipse(mines[i].x_pos, floorPos_y - 10, 100 - mines[i].explosionTimer, 100 - mines[i].explosionTimer);
            fill(255, 255, 0, mines[i].explosionTimer * 10);
            ellipse(mines[i].x_pos, floorPos_y - 10, 60 - mines[i].explosionTimer, 60 - mines[i].explosionTimer);

        }
        let d = dist(gameChar_x, gameChar_y, mines[i].x_pos, floorPos_y);
        if (d < 15 && mines[i].isExploded == false) {
            lives -= 1;
            damageFlash = 150;
            mines[i].isExploded = true;
            mines[i].explosionTimer = 30;
            shakeScreen = 40;
            explosionSound.play();
            if (lives > 0) {
                gameChar_y = -10000;
                setTimeout(reSpawn, 500);
            }
            else {
                isLost = true;
            }
        }
        if (mines[i].isExploded && isLost) {
            fill(150, 100, 0);
            ellipse(mines[i].x_pos, floorPos_y - 10, mines[i].size + 30, 50);
            fill(255, 255, 0);
            ellipse(mines[i].x_pos, floorPos_y, mines[i].size + 10, 30);
        }

    }
}

function drawBunkers() {
    for (let i = 0; i < bunkers.length; i++) {
        noStroke();
        fill(128, 128, 0);
        arc(bunkers[i].x, floorPos_y, bunkers[i].w, bunkers[i].h * 2, PI, TWO_PI);
        fill(30);
        rect(bunkers[i].x - bunkers[i].w / 4, floorPos_y - bunkers[i].h / 1.5, bunkers[i].w / 2, 8);
        fill(80, 80, 80);
        rect(bunkers[i].x - bunkers[i].w / 2, floorPos_y - 5, bunkers[i].w, 5);
    }
}

function reSpawn() {
    gameChar_x = width / 2;
    for (let i = 0; i < flagPole.length; i++) {
        if (flagPole[i].isReached == true) {
            gameChar_x = flagPole[i].x_pos;
        }
    }
    gameChar_y = floorPos_y;
    isLeft = false;
    isRight = false;
    isFalling = false;
    isPlummeting = false;
    isLost = false;
    jumpVelocity = 0;

    for (let i = 0; i < mines.length; i++) {
        mines[i].explosionTimer = 0;
    }
    reSpawnMute = true;
}

function drawLevelComplete() {
    if (flagPole[0].isReached == true) {
        if (gameChar_x >= flagPole[0].x_pos && gameChar_x < flagPole[0].x_pos + 200) {
            fill(255, 215, 0);
            textSize(40);
            textAlign(CENTER)
            text("CHECKPOINT SECURED", cameraPos_x + width / 2, height / 2 - 40);
            fill(255, 255, 255);
            textSize(20);
            textAlign(CENTER);
            text("WATCH OUT FOR MINES!!", cameraPos_x + width / 2, height / 2);
        }
    }
    if (flagPole[1].isReached) {
        hasRifle = true;
        if (gameChar_x >= flagPole[1].x_pos && gameChar_x < flagPole[1].x_pos + 200) {
            fill(255, 215, 0);
            textSize(40);
            textAlign(CENTER)
            text("CHECKPOINT SECURED", cameraPos_x + width / 2, height / 2 - 40);
            fill(255, 255, 255);
            textSize(20);
            textAlign(CENTER);
            text("RIFLE UNLOCKED PRESS F TO SHOOT", cameraPos_x + width / 2, height / 2 - 70);
        }

    }
    if (flagPole[2].isReached) {
        hasRifle = true;
        if (gameChar_x >= flagPole[2].x_pos && gameChar_x < flagPole[2].x_pos + 200) {
            fill(255, 215, 0);
            textSize(40);
            textAlign(CENTER)
            text("CHECKPOINT SECURED", cameraPos_x + width / 2, height / 2 - 40);
            fill(255, 255, 255);
            textSize(20);
            textAlign(CENTER);
            text("KILLER DRONES!", cameraPos_x + width / 2, height / 2 - 70);
        }

    }
    if (flagPole[3].isReached) {
        hasRifle = true;
        if (gameChar_x >= flagPole[3].x_pos && gameChar_x < flagPole[3].x_pos + 200) {
            fill(255, 215, 0);
            textSize(40);
            textAlign(CENTER)
            text("CHECKPOINT SECURED", cameraPos_x + width / 2, height / 2 - 40);
            fill(255, 255, 255);
            textSize(20);
            textAlign(CENTER);
            text("EXTRACTION INBOUND!!!!!", cameraPos_x + width / 2, height / 2 - 70);
        }
    }
}

function drawArtillery() {
    if (gameChar_x > 3000 && gameChar_x < 8400 && !isLost) {
        if (random(1) < 0.02) {
            artilleryStrikes.push({
                x: gameChar_x + random(-500, 500),
                timer: 180
            });
        }
    }
    for (let i = artilleryStrikes.length - 1; i >= 0; i--) {
        let strike = artilleryStrikes[i];
        strike.timer -= 1;
        noStroke();
        fill(255, 0, 0, 80);
        ellipse(strike.x, floorPos_y, 150, 40);

        stroke(255, 0, 0);
        strokeWeight(2);
        noFill();

        let crosshairSize = map(strike.timer, 0, 180, 0, 150);
        ellipse(strike.x, floorPos_y, crosshairSize, crosshairSize / 4);

        let bombY = map(strike.timer, 180, 0, floorPos_y - 600, floorPos_y);
        fill(50);
        noStroke();
        ellipse(strike.x, bombY, 12, 24);
        triangle(strike.x - 6, bombY - 10, strike.x + 6, bombY - 10, strike.x, bombY - 20);

        if (strike.timer <= 0) {
            let d = dist(gameChar_x, gameChar_y, strike.x, floorPos_y);
            if (d < 75) {
                lives -= 1;
                damageFlash = 150;
                if (lives > 0) {
                    reSpawn();
                }
                else {
                    isLost = true;
                }
            }

            for (let s = 0; s < 15; s++) {
                sparks.push({
                    x: strike.x + random(-20, 20),
                    y: floorPos_y + random(-10, 10),
                    vx: random(-4, 4),
                    vy: random(-6, -1),
                    life: 255
                });
            }
            shakeScreen = 15;
            explosionSound.play();
            artilleryStrikes.splice(i, 1);
        }
    }
}

function drawMedikits() {
    for (let i = 0; i < medikits.length; i++) {
        if (medikits[i].isFound == false && lives <= 4) {
            fill(85, 107, 47);
            rect(medikits[i].x - medikits[i].size / 2, medikits[i].y - medikits[i].size, medikits[i].size, medikits[i].size, 3);

            fill(255);
            ellipse(medikits[i].x, medikits[i].y - medikits[i].size / 2, 18, 18);

            fill(200);
            rect(medikits[i].x - 2, medikits[i].y - medikits[i].size / 2 - 6, 4, 12);
            rect(medikits[i].x - 6, medikits[i].y - medikits[i].size / 2 - 2, 12, 4);

            let d = dist(gameChar_x, gameChar_y, medikits[i].x, medikits[i].y);
            if (d < 15) {
                medikits[i].isFound = true;
                lives += 1;
            }
        }
    }
}

function drawStartScreen() {
    if (!gameMusic.isPlaying()) {
        gameMusic.loop();
    }
    image(menuBackground, 0, 0, width, height);

    fill(255, 50, 50);
    textSize(100);
    textAlign(CENTER, CENTER);
    text("WW2", width / 2, height / 2 - 120);

    fill(200);
    textSize(24);
    text("INSTRUCTIONS:", width / 2, height / 2 - 20);

    fill(255);
    textSize(18);
    text("• Use ARROW KEYS to move and jump.", width / 2, height / 2 + 20);
    text("• Jump on enemy soldiers to stomp them.", width / 2, height / 2 + 50);
    text("• Press 'F' to fire your rifle (Unlocked at Checkpoint 2).", width / 2, height / 2 + 80);
    text("• Collect supplies to unlock Checkpoints (CP) & Weapons!", width / 2, height / 2 + 60);
    text("CP1: 4 Score | CP2 (Rifle): 8 Score | CP3: 12 Score | Extraction: 15 Score", width / 2, height / 2 + 90);
    text("Shooting Drones also adds to your score!", width / 2, height / 2 + 120);

    if (frameCount % 60 < 30) {
        fill(255);
        textSize(24);
        text("PRESS SPACEBAR TO START", width / 2, height / 2 + 220);
    }
}

function drawGameOver() {
    if (gameMusic.isPlaying()) {
        gameMusic.stop();
    }
    if (isLost) {
        fill(0);
        rect(0, 0, width, height);

        fill(255, 0, 0);
        textSize(50);
        textAlign(CENTER);
        text("MISSION FAILED", width / 2, height / 2);

        fill(255, 255, 255);
        textSize(20);
        textAlign(CENTER);
        text("press SPACEBAR to restart", width / 2, height / 2 - 30);
    }
}

function drawExtractionCar() {
    // The Jeep spawns right after the final flagpole at x = 8400
    if (gameChar_x > 8450) {

        // 1. Car approaches from the right
        if (!playerInCar) {
            if (carX > gameChar_x + 20) {
                carX -= 5; // Drive left
            } else {
                // Car has reached the player!
                playerInCar = true;
            }
        }
        // 2. Car drives BACKWARDS (to the right) to escape!
        else {
            carX += 6; // Drive right fast

            // Force the player's coordinates to perfectly match the car
            gameChar_x = carX;
            gameChar_y = carY;

            // Trigger the Win state when safely off-screen
            if (carX > 8800) {
                isWon = true;

                if (levelFinish.isPlaying()) {
                    levelFinish.stop();
                }
                if (!victorySound.isPlaying()) {
                    victorySound.play();
                }
            }
        }

        // --- DRAW THE WW2 JEEP ---
        push();
        translate(carX, carY);

        // Wheels
        fill(30);
        ellipse(-30, 0, 24, 24);
        ellipse(30, 0, 24, 24);
        fill(150);
        ellipse(-30, 0, 8, 8);
        ellipse(30, 0, 8, 8);

        // Chassis
        fill(85, 107, 47);
        rect(-50, -20, 100, 20, 3);

        // Hood & Windshield
        rect(-50, -35, 40, 15, 3);
        fill(100, 150, 200, 150);
        rect(-10, -45, 5, 25);
        stroke(50);
        strokeWeight(2);
        line(-10, -45, -10, -20);

        // Star Insignia
        noStroke();
        fill(255, 255, 255, 200);
        ellipse(10, -10, 10, 10);

        pop();
    }
}

function drawGameWon() {
    if (isWon) {
        if (gameMusic && gameMusic.isPlaying()) {
            gameMusic.stop();
        }
        // Dramatic dark overlay
        fill(0, 0, 0, 180);
        rect(0, 0, width, height);

        // Gold Victory Text
        fill(255, 215, 0);
        textSize(60);
        textAlign(CENTER, CENTER);
        text("MISSION ACCOMPLISHED", width / 2, height / 2 - 60);

        // Final Stats
        fill(255);
        textSize(24);
        text("FINAL SCORE: " + score, width / 2, height / 2 + 20);
        text("LIVES REMAINING: " + lives, width / 2, height / 2 + 60);

        // Blinking restart prompt
        if (frameCount % 60 < 30) {
            fill(200);
            textSize(18);
            text("PRESS SPACEBAR TO RETURN TO BASE", width / 2, height / 2 + 130);
        }
    }
}

function drawBurntForest() {
    for (let i = 0; i < burntForest.length; i++) {
        let t = burntForest[i];

        stroke(40, 30, 20); // Dark charred wood color
        strokeWeight(t.width);

        // Main Trunk
        line(t.x, t.y, t.x, t.y - t.height);

        // Jagged jagged branches (no leaves)
        strokeWeight(t.width * 0.6);
        line(t.x, t.y - t.height * 0.7, t.x + 20, t.y - t.height * 0.9);
        line(t.x, t.y - t.height * 0.5, t.x - 15, t.y - t.height * 0.6);

        // Add a little "stump" detail
        noStroke();
        fill(30);
        ellipse(t.x, t.y, t.width * 2, 5);
    }
}

function drawAAGuns() {
    for (let i = 0; i < aaGuns.length; i++) {
        let gun = aaGuns[i];

        push();
        translate(gun.x, floorPos_y - 10);

        // Base / Turret
        fill(60, 70, 60);
        rect(-30, 0, 60, 10);
        arc(0, 0, 40, 40, PI, TWO_PI);

        // Calculate angle to player to "track" them
        let angle = atan2(gameChar_y - (floorPos_y - 20), gameChar_x - (gun.x));

        // Gun Barrel
        push();
        rotate(angle);
        fill(40);
        rect(0, -4, 50, 8); // The long barrel
        fill(20);
        rect(45, -6, 10, 12); // Muzzle brake
        pop();

        pop();
    }
}

function drawGameCharacter() {
    if (isLeft && isFalling) {
        //body
        fill(189, 183, 107);
        rect(width / 2 + 5, gameChar_y - 60, 23, 30);
        //hands
        rect(width / 2 - 15, gameChar_y - 60, 20, 5);
        //legs
        rect(width / 2 + 10, gameChar_y - 30, 5, 20);
        rect(width / 2 + 18, gameChar_y - 30, 5, 20);
        //shoe
        fill(205, 133, 63);
        ellipse(width / 2 + 11, gameChar_y - 12, 5, 5);
        ellipse(width / 2 + 19, gameChar_y - 12, 5, 5);
        //head
        fill(255, 222, 173);
        ellipse(width / 2 + 15, gameChar_y - 70, 20, 20);
        //jungle cap
        fill(189, 183, 107);
        triangle(width / 2, gameChar_y - 75, width / 2 + 15, gameChar_y - 85, width / 2 + 30, gameChar_y - 75);
        //eyes and buttons
        fill(0);
        ellipse(width / 2 + 8, gameChar_y - 70, 3, 3);
        ellipse(width / 2 + 11, gameChar_y - 70, 3, 3);
        ellipse(width / 2 + 8, gameChar_y - 50, 2, 2);
        ellipse(width / 2 + 8, gameChar_y - 45, 2, 2);
        //medal
        fill(255, 255, 255);
        rect(width / 2 + 13, gameChar_y - 55, 10, 3);
        //grenade
        fill(222, 184, 135);
        rect(width / 2 - 15, gameChar_y - 70, 4, 10);
        fill(107, 142, 35);
        rect(width / 2 - 16, gameChar_y - 75, 6, 6);
    }
    else if (isRight && isFalling) {
        //body
        fill(189, 183, 107);
        rect(width / 2 - 25, gameChar_y - 60, 23, 30);
        //hands
        rect(width / 2 - 5, gameChar_y - 60, 20, 5);
        //legs
        rect(width / 2 - 21, gameChar_y - 30, 5, 20);
        rect(width / 2 - 12, gameChar_y - 30, 5, 20);
        //shoe
        fill(205, 133, 63);
        ellipse(width / 2 - 17, gameChar_y - 12, 5, 5);
        ellipse(width / 2 - 8, gameChar_y - 12, 5, 5);
        //head
        fill(255, 222, 173);
        ellipse(width / 2 - 15, gameChar_y - 70, 20, 20);
        //jungle cap
        fill(189, 183, 107);
        triangle(width / 2 - 30, gameChar_y - 75, width / 2 - 15, gameChar_y - 85, width / 2 + 1, gameChar_y - 75);
        //eyes and buttons
        fill(0);
        ellipse(width / 2 - 6, gameChar_y - 70, 3, 3);
        ellipse(width / 2 - 9, gameChar_y - 70, 3, 3);
        ellipse(width / 2 - 5, gameChar_y - 50, 2, 2);
        ellipse(width / 2 - 5, gameChar_y - 45, 2, 2);
        //medal
        fill(255, 255, 255);
        rect(width / 2 - 20, gameChar_y - 55, 10, 3);
        //grenade
        fill(222, 184, 135);
        rect(width / 2 + 10, gameChar_y - 70, 4, 10);
        fill(107, 142, 35);
        rect(width / 2 + 9, gameChar_y - 76, 6, 6);
    }
    else if (isLeft) {
        //body
        fill(189, 183, 107);
        rect(width / 2 + 5, gameChar_y - 50, 23, 30);
        //hands
        rect(width / 2 - 15, gameChar_y - 50, 20, 5);
        //legs
        rect(width / 2 + 10, gameChar_y - 20, 5, 20);
        rect(width / 2 + 18, gameChar_y - 20, 5, 20);
        //shoe
        fill(205, 133, 63);
        ellipse(width / 2 + 11, gameChar_y - 2, 5, 5);
        ellipse(width / 2 + 19, gameChar_y - 2, 5, 5);
        //head
        fill(255, 222, 173);
        ellipse(width / 2 + 15, gameChar_y - 60, 20, 20);
        //jungle cap
        fill(189, 183, 107);
        triangle(width / 2, gameChar_y - 65, width / 2 + 15, gameChar_y - 75, width / 2 + 30, gameChar_y - 65);
        //eyes and buttons
        fill(0);
        ellipse(width / 2 + 8, gameChar_y - 60, 3, 3);
        ellipse(width / 2 + 11, gameChar_y - 60, 3, 3);
        ellipse(width / 2 + 8, gameChar_y - 40, 2, 2);
        ellipse(width / 2 + 8, gameChar_y - 35, 2, 2);
        //medal
        fill(255, 255, 255);
        rect(width / 2 + 13, gameChar_y - 45, 10, 3);
        //grenade
        fill(222, 184, 135);
        rect(width / 2 - 15, gameChar_y - 60, 4, 10);
        fill(107, 142, 35);
        rect(width / 2 - 16, gameChar_y - 65, 6, 6);
    }
    else if (isRight) {
        //body
        fill(189, 183, 107);
        rect(width / 2 - 25, gameChar_y - 50, 23, 30);
        //hands
        rect(width / 2 - 5, gameChar_y - 50, 20, 5);
        //legs
        rect(width / 2 - 21, gameChar_y - 20, 5, 20);
        rect(width / 2 - 12, gameChar_y - 20, 5, 20);
        //shoe
        fill(205, 133, 63);
        ellipse(width / 2 - 17, gameChar_y - 2, 5, 5);
        ellipse(width / 2 - 8, gameChar_y - 2, 5, 5);
        //head
        fill(255, 222, 173);
        ellipse(width / 2 - 15, gameChar_y - 60, 20, 20);
        //jungle cap
        fill(189, 183, 107);
        triangle(width / 2 - 30, gameChar_y - 65, width / 2 - 15, gameChar_y - 75, width / 2 + 1, gameChar_y - 65);
        //eyes and buttons
        fill(0);
        ellipse(width / 2 - 6, gameChar_y - 60, 3, 3);
        ellipse(width / 2 - 9, gameChar_y - 60, 3, 3);
        ellipse(width / 2 - 5, gameChar_y - 40, 2, 2);
        ellipse(width / 2 - 5, gameChar_y - 35, 2, 2);
        //medal
        fill(255, 255, 255);
        rect(width / 2 - 20, gameChar_y - 45, 10, 3);
        //grenade
        fill(222, 184, 135);
        rect(width / 2 + 10, gameChar_y - 60, 4, 10);
        fill(107, 142, 35);
        rect(width / 2 + 9, gameChar_y - 66, 6, 6);
    }
    else if (isFalling || isPlummeting) {
        //body
        fill(189, 183, 107);
        rect(width / 2 - 10, gameChar_y - 60, 23, 30);
        //hands
        rect(width / 2 - 15, gameChar_y - 75, 5, 20);
        rect(width / 2 + 13, gameChar_y - 75, 5, 20);
        //legs
        rect(width / 2 - 5, gameChar_y - 30, 5, 20);
        rect(width / 2 + 4, gameChar_y - 30, 5, 20);
        //shoe
        fill(205, 133, 63);
        ellipse(width / 2 - 3, gameChar_y - 12, 5, 5);
        ellipse(width / 2 + 7, gameChar_y - 12, 5, 5);
        //head
        fill(255, 222, 173);
        ellipse(width / 2 + 1, gameChar_y - 70, 20, 20);
        //jungle cap
        fill(189, 183, 107);
        triangle(width / 2 - 15, gameChar_y - 75, width / 2, gameChar_y - 85, width / 2 + 18, gameChar_y - 75);
        //eyes and buttons
        fill(0);
        ellipse(width / 2 - 3, gameChar_y - 70, 3, 3);
        ellipse(width / 2 + 2, gameChar_y - 70, 3, 3);
        ellipse(width / 2, gameChar_y - 50, 2, 2);
        ellipse(width / 2, gameChar_y - 45, 2, 2);
        //medal
        fill(255, 255, 255);
        rect(width / 2 + 2, gameChar_y - 55, 10, 3);
        //grenade
        fill(222, 184, 135);
        rect(width / 2 - 15, gameChar_y - 80, 4, 10);
        fill(107, 142, 35);
        rect(width / 2 - 16, gameChar_y - 85, 6, 6);
    }
    else {
        //body
        fill(189, 183, 107);
        rect(width / 2 - 10, gameChar_y - 50, 23, 30);
        //hands
        rect(width / 2 - 15, gameChar_y - 50, 5, 20);
        rect(width / 2 + 13, gameChar_y - 50, 5, 20);
        //legs
        rect(width / 2 - 5, gameChar_y - 20, 5, 20);
        rect(width / 2 + 4, gameChar_y - 20, 5, 20);
        //shoe
        fill(205, 133, 63);
        ellipse(width / 2 - 3, gameChar_y - 2, 5, 5);
        ellipse(width / 2 + 7, gameChar_y - 2, 5, 5);
        //head
        fill(255, 222, 173);
        ellipse(width / 2 + 1, gameChar_y - 60, 20, 20);
        //jungle cap
        fill(189, 183, 107);
        triangle(width / 2 - 15, gameChar_y - 65, width / 2, gameChar_y - 75, width / 2 + 18, gameChar_y - 65);
        //eyes and buttons
        fill(0);
        ellipse(width / 2 - 3, gameChar_y - 60, 3, 3);
        ellipse(width / 2 + 2, gameChar_y - 60, 3, 3);
        ellipse(width / 2, gameChar_y - 40, 2, 2);
        ellipse(width / 2, gameChar_y - 35, 2, 2);
        //medal
        fill(255, 255, 255);
        rect(width / 2 + 2, gameChar_y - 45, 10, 3);
        //grenade
        fill(222, 184, 135);
        rect(width / 2 - 15, gameChar_y - 30, 4, 10);
        fill(107, 142, 35);
        rect(width / 2 - 16, gameChar_y - 20, 6, 6);
    }
}

function draw() {

    ///////////DRAWING CODE//////////
    //start screen
    if (!gameStarted) {
        drawStartScreen();
        return;
    }
    cameraPos_x = gameChar_x - width / 2;
    if (gameChar_x >= 8400) {
        background(30, 30, 35);
    } else {
        background(100, 110, 120);
    }
    if (shakeScreen > 0) {
        let shakeIntensity = shakeScreen * 0.5;
        translate(random(-shakeIntensity, shakeIntensity), random(-shakeIntensity, shakeIntensity));
        shakeScreen -= 1;
    }
    textSize(20);
    text("X: " + mouseX, 10, 20);
    text("Y:" + mouseY, 80, 20);
    //START OF MY OWN CUTOM SCENERY AND BACKGROUND
    //score card
    fill(0, 0, 0, 150);
    noStroke();
    rect(10, 30, 150, 40, 8);

    fill(255, 215, 0);
    textSize(22);
    textAlign(LEFT, CENTER);
    textStyle(BOLD);
    text("SCORE: " + score, 25, 50);
    textStyle(NORMAL);
    //lifetoken
    drawLifetoken();
    //weapon
    drawWeaponUI();
    //moon
    fill(255, 255, 255, 200);
    ellipse(1400, 85, 100, 100);
    //floor
    fill(80, 70, 60);
    rect(0, floorPos_y, width, height - floorPos_y);
    push();
    translate(-cameraPos_x, 0);
    //clouds
    drawCloud();
    //mountain
    drawMountain();
    //ruins
    drawRuins();
    //bunker
    drawBunkers();
    //trees
    drawTrees();
    //bomber flight
    drawBomberJet();
    //smoke
    drawSmoke();
    //sandbags
    drawSandbag();
    //broken walls
    drawBrokenWalls();
    //warning signs
    drawWarningSigns();
    //barricade
    drawBarricade();
    //debris
    drawDebris();
    //burent forent
    drawBurntForest();
    //aaguns
    drawAAGuns();
    //mines
    drawMines();
    //flagpole
    drawflagPole();
    //platforms
    for (let i = 0; i < platforms.length; i++) {
        platforms[i].draw();
    }
    //collectables
    drawCollectables(collectables);
    //medikits
    drawMedikits();
    //canyons
    drawCanyon(canyons);
    //level complete
    drawLevelComplete();
    //artillery
    drawArtillery();
    //enemies
    for (let i = 0; i < enemies.length; i++) {
        enemies[i].draw();
        enemies[i].update(gameChar_x, gameChar_y);

        // Check if the player gets shot or touches the enemy
        let isHit = enemies[i].checkContact(gameChar_x, gameChar_y);

        if (isHit) {
            lives -= 1;
            damageFlash = 150;
            if (lives > 0) {
                reSpawn(); // Send them back to the checkpoint!
            } else {
                isLost = true;
            }
        }
    }
    //player bullet
    fill(255, 100, 0);
    for (let i = playerBullets.length - 1; i >= 0; i--) {
        playerBullets[i].x += playerBullets[i].speedX;
        playerBullets[i].y += playerBullets[i].speedY;
        sparks.push({
            x: playerBullets[i].x,
            y: playerBullets[i].y,
            vx: random(-0.5, 0.5),
            vy: random(-0.5, 0.5),
            life: 255
        });
        push();
        translate(playerBullets[i].x, playerBullets[i].y);
        let angle = atan2(playerBullets[i].speedY, playerBullets[i].speedX);
        rotate(angle);
        rect(0, 0, 10, 4, 2);
        pop();
        if (abs(playerBullets[i].x - gameChar_x) > width || playerBullets[i].y < 0) {
            playerBullets.splice(i, 1);
            continue;
        }

        let hitDrone = false;
        for (let j = drones.length - 1; j >= 0; j--) {
            let d = dist(playerBullets[i].x, playerBullets[i].y, drones[j].x, drones[j].y);

            if (d < 40 && !drones[j].isCrashing) {
                drones[j].isCrashing = true;
                playerBullets.splice(i, 1);
                score += 1;
                hitDrone = true;
                break;
            }
        }
        if (hitDrone) continue;

    }

    noStroke();
    for (let s = sparks.length - 1; s >= 0; s--) {
        let r = sparks[s].r !== undefined ? sparks[s].r : 255;
        let g = sparks[s].g !== undefined ? sparks[s].g : 150;
        let b = sparks[s].b !== undefined ? sparks[s].b : 0;

        fill(r, g, b, sparks[s].life);
        ellipse(sparks[s].x, sparks[s].y, random(3, 5));
        sparks[s].x += sparks[s].vx;
        sparks[s].y += sparks[s].vy;
        sparks[s].life -= 25;
        if (sparks[s].life <= 0) {
            sparks.splice(s, 1);
        }
    }

    //bomberDrone
    for (let i = drones.length - 1; i >= 0; i--) {
        drones[i].draw();
        drones[i].update(gameChar_x, gameChar_y);

        // --- THE CRASH IMPACT ---
        if (drones[i].isCrashing && drones[i].y >= floorPos_y) {
            // Spawn the massive fiery explosion!
            for (let p = 0; p < 30; p++) {
                sparks.push({
                    x: drones[i].x,
                    y: floorPos_y,
                    vx: random(-8, 8),
                    vy: random(-10, 2),
                    life: 255,
                    r: 255, g: 150, b: 0
                });
            }
            explosionSound.play();
            shakeScreen = 25;
            drones.splice(i, 1);
            continue;
        }


        if (!drones[i].isCrashing) {
            let isHit = drones[i].checkContact(gameChar_x, gameChar_y);

            if (isHit) {
                lives -= 1;
                damageFlash = 150;

                if (lives > 0) {
                    reSpawn();
                } else {
                    isLost = true;
                }
            }
        }
    }
    // Extraction Jeep
    drawExtractionCar();

    pop();
    // game character
    if (!playerInCar) {
        drawGameCharacter();
    }


    //damge flash 
    if (damageFlash > 0) {
        noStroke();
        fill(255, 0, 0, damageFlash);
        rect(0, 0, width, height);
        damageFlash -= 5;
    }

    ///////////INTERACTION CODE//////////
    //Put conditional statements to move the game character below here
    if (isLost || isWon) {
        isLeft = false;
        isRight = false;
        jumpVelocity = 0;
        if (isLost) drawGameOver();
        if (isWon) drawGameWon();
        return;
    }
    if (playerInCar) {
        isLeft = false;
        isRight = false;
        jumpVelocity = 0;
        return;
    }

    gameChar_y += jumpVelocity;
    isContact = false;
    for (let i = 0; i < platforms.length; i++) {
        if (platforms[i].checkContact(gameChar_x, gameChar_y, gameChar_width)) {
            isContact = true;
            gameChar_y = platforms[i].y;
            jumpVelocity = 0;

            if (platforms[i].inc) {
                gameChar_x += platforms[i].inc;
            }
            break;
        }
    }

    if (isPlummeting == true) {
        gameChar_y += 10;
        checkPlayerDead();
        return;
    }
    if (gameChar_y < floorPos_y && isContact == false) {
        jumpVelocity += 0.8;
        isFalling = true;
    }
    else {
        jumpVelocity = 0;
        isFalling = false;

        if (isContact == false && isPlummeting == false) {
            gameChar_y = floorPos_y;
        }
    }
    if (isLeft == true) {
        gameChar_x -= 5;
    }
    else if (isRight == true) {
        gameChar_x += 5;
    }
    if (gameChar_x < -600) {
        isLeft = false;
    }
}


function keyPressed() {
    console.log("keyPressed: " + key);
    console.log("keyPressed: " + keyCode);
    if (!gameStarted) {
        if (keyCode == 32) {
            gameStarted = true;
        }
        return;
    }
    if (isLost || isWon) {
        if (keyCode == 32) {

            if (victorySound.isPlaying()) victorySound.stop();
            if (deathSound && deathSound.isPlaying()) deathSound.stop();

            gameStarted = false;

            startGame();
        }
        return;
    }
    if (keyCode == 37) {
        console.log("left arrow");
        isLeft = true;
        facingRight = false;
    }
    else if (keyCode == 39) {
        console.log("right arrow");
        isRight = true;
        facingRight = true;
    }
    else if (keyCode == 38) {
        if ((gameChar_y >= floorPos_y || isContact == true) && isPlummeting == false) {
            console.log("up arrow");
            jumpVelocity = -15;
            jumpSound.play();
        }
    }
    else if (keyCode == 70) {
        if (hasRifle && !isLost) {
            let bSpeedX = facingRight ? 12 : -12;
            let bSpeedY = -8;

            playerBullets.push({
                x: gameChar_x,
                y: gameChar_y - 35,
                speedX: bSpeedX,
                speedY: bSpeedY
            });
            gunSound.play();
        }
    }
}


function keyReleased() {
    // if statements to control the animation of the character when
    // keys are released.
    console.log("keyReleased: " + key);
    console.log("keyReleased: " + keyCode);

    if (isLost || isWon) return;

    if (keyCode == 37) {
        console.log("left arrow");
        isLeft = false;
    } else if (keyCode == 39) {
        console.log("right arrow");
        isRight = false;
    }
}


