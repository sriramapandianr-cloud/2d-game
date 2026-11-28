function BomberDrone(x, y, startX, endX, health = 1) {
    this.x = x;
    this.y = y;
    this.startX = startX;
    this.endX = endX;
    this.inc = 3.5;
    this.bombs = [];
    this.isDead = false;
    this.health = health;
    this.maxHealth = health;
    this.iFrames = 0;
    this.isCrashing = false;

    //drone movement and bombs
    this.update = function (gc_x, gc_y) {
        if (this.isDead) return;

        if (this.iFrames > 0) {
            this.iFrames -= 1;
        }

        this.x += this.inc;
        if (this.x >= this.endX || this.x <= this.startX) {
            this.inc *= -1;
        }
        let horizontalDist = abs(gc_x - this.x);

        let bombChance = (this.maxHealth > 1) ? 0.10 : 0.05;

        if (horizontalDist < 150 && random(1) < bombChance) {
            this.bombs.push({ x: this.x, y: this.y + 10, speedY: 5 });
        }
        for (let i = this.bombs.length - 1; i >= 0; i--) {
            this.bombs[i].y += this.bombs[i].speedY;
            if (this.bombs[i].y > floorPos_y + 50) {
                this.bombs.splice(i, 1);
            }
        }

        if (this.isCrashing) {
            this.y += 7;
            this.x += (this.inc * 0.5);

            // Spawn smoke
            sparks.push({
                x: this.x + random(-10, 10),
                y: this.y - 10,
                vx: random(-1, 1),
                vy: random(-2, 0),
                life: 150,
                r: 80, g: 80, b: 80
            });
            return;
        }
    }; // <--- THIS CLOSING BRACE WAS MISSING!

    //drawing of drone and bomb
    this.draw = function () {
        if (!this.isDead) {

            if (this.iFrames > 0 && frameCount % 6 < 3) {
                fill(255);
            } else {
                fill(60, 60, 70);
            }

            rect(this.x - 20, this.y - 10, 40, 20, 5);
            fill(255, 0, 0);
            ellipse(this.x, this.y + 10, 8, 8);

            stroke(0);
            line(this.x - 20, this.y - 10, this.x - 20 + random(-10, 10), this.y - 15);
            line(this.x + 20, this.y - 10, this.x + 20 + random(-10, 10), this.y - 15);
            noStroke();
        }

        fill(40);
        for (let i = 0; i < this.bombs.length; i++) {
            ellipse(this.bombs[i].x, this.bombs[i].y, 10, 15);
        }
    };

    //check if drone or bomb hit player && player hit drone
    this.checkContact = function (gc_x, gc_y) {

        for (let i = 0; i < this.bombs.length; i++) {
            let d = dist(gc_x, gc_y - 20, this.bombs[i].x, this.bombs[i].y);
            if (d < 25) {
                this.bombs.splice(i, 1);
                return true;
            }
        }

        if (!this.isDead) {
            for (let i = playerBullets.length - 1; i >= 0; i--) {
                let d = dist(playerBullets[i].x, playerBullets[i].y, this.x, this.y);

                if (d < 30) {
                    playerBullets.splice(i, 1);

                    if (this.iFrames <= 0) {
                        this.health -= 1;
                        explosionSound.play();

                        if (this.health <= 0) {
                            this.isDead = true;
                            score += (this.maxHealth > 1) ? 20 : 5;
                            shakeScreen = (this.maxHealth > 1) ? 50 : 20;
                        } else {
                            this.iFrames = 30;
                            if (this.inc > 0) this.inc += 0.5;
                            if (this.inc < 0) this.inc -= 0.5;
                        }
                    }
                }
            }
        }
        return false;
    };
}
