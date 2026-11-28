function Enemy(x, y, startX, endX) {
    this.x = x;
    this.y = y;
    this.startX = startX;
    this.endX = endX;
    this.inc = 2;
    this.bullets = [];
    this.isDead = false;

    //enemy movement and chasing of character
    this.update = function (gc_x, gc_y) {
        if (this.isDead) return;

        let horizontalDist = abs(gc_x - this.x);
        let verticalDist = abs(gc_y - this.y);

        if (horizontalDist < 300 && verticalDist < 100) {
            let chaseSpeed = 3;
            if (gc_x < this.x) {
                this.x -= chaseSpeed;
                this.inc = -chaseSpeed;
            } else {
                this.x += chaseSpeed;
                this.inc = chaseSpeed;
            }
        } else {
            if (this.inc > 0) this.inc = 2;
            if (this.inc < 0) this.inc = -2;

            this.x += this.inc;
            if (this.x >= this.endX || this.x <= this.startX) {
                this.inc = -this.inc;
            }
        }
        let d = dist(gc_x, gc_y, this.x, this.y);
        if (d < 400 && random(1) < 0.02) {
            this.shoot();
        }

        for (var i = this.bullets.length - 1; i >= 0; i--) {
            this.bullets[i].x += this.bullets[i].speed;
            if (abs(this.bullets[i].x - this.x) > 600) {
                this.bullets.splice(i, 1);
            }
        }
    };

    //shooting bullets
    this.shoot = function () {

        if (this.isDead) return;
        let bulletSpeed = this.inc > 0 ? 8 : -8;
        this.bullets.push({
            x: this.x,
            y: this.y - 35,
            speed: bulletSpeed
        });
        gunSound.play();
    };

    //draws the enemy and bullets
    this.draw = function () {
        if (!this.isDead) {
            // --- ALIVE STATE ---
            stroke(0);
            strokeWeight(1);
            fill(80, 90, 80);
            rect(this.x - 12, this.y - 50, 24, 50, 3);

            fill(255, 200, 150);
            ellipse(this.x, this.y - 60, 20, 20);

            fill(40);
            arc(this.x, this.y - 62, 22, 20, PI, TWO_PI);

            fill(30);
            if (this.inc > 0) {
                rect(this.x - 5, this.y - 40, 35, 6);
            } else {
                rect(this.x - 30, this.y - 40, 35, 6);
            }

        } else {
            // --- DEAD STATE ---
            push();
            translate(this.x, this.y);
            rotate(PI / 2);

            stroke(0);
            strokeWeight(1);
            fill(80, 90, 80);
            rect(-12, -50, 24, 50, 3);

            fill(255, 200, 150);
            ellipse(0, -60, 20, 20);

            fill(40);
            arc(0, -62, 22, 20, PI, TWO_PI);

            fill(30);
            rect(-20, -10, 35, 6);
            pop();
        }


        noStroke();
        fill(255, 255, 50);
        for (var i = 0; i < this.bullets.length; i++) {
            ellipse(this.bullets[i].x, this.bullets[i].y, 10, 4);
        }
    };

    //check if enemy kills player or player stomps player
    this.checkContact = function (gc_x, gc_y) {
        if (!this.isDead) {
            let d = dist(gc_x, gc_y, this.x, this.y);

            // --- STOMP CHECK ---
            if (d < 40 && gc_y < this.y - 20 && jumpVelocity > 0) {
                this.isDead = true;
                this.bullets = [];
                jumpVelocity = -12;
                jumpSound.play();
                deathSound.play();
                score += 1;

                shakeScreen = 10;

                // Spawn Blood Splatter on stomp!
                for (let p = 0; p < 20; p++) {
                    sparks.push({
                        x: this.x,
                        y: this.y - 30,
                        vx: random(-4, 4),
                        vy: random(-7, 2),
                        life: 255,
                        r: 180, g: 0, b: 0
                    });
                }

                return false;
            }
            else if (d < 30) {
                return true; // Player got hit!
            }
        }



    };
}
