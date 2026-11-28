function createPlatform(x, y, length, range, speed) {
    let p = {
        x: x,
        y: y,
        wd: length,
        startX: x,
        range: range || 0,
        inc: speed || 0,
        //move platform left/right
        draw: function () {
            this.x += this.inc;
            if (abs(this.x - this.startX) >= this.range) {
                this.inc *= -1;
            }
            fill(160, 82, 45);
            rect(this.x, this.y, this.wd, 15, 5);
        },
        //check if player is on platform
        checkContact: function (gc_x, gc_y, gc_width) {
            if (gc_x - gc_width / 2 < this.x + this.wd && gc_x + gc_width / 2 > this.x) {
                let d = this.y - gc_y;
                if (d >= 0 && d < 15) {
                    return true;
                }
            }
            return false;
        }
    };
    return p;
}