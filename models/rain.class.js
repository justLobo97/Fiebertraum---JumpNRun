class Rain {

    drops = [];
    splashes = [];
    minGroundY = 380;
    maxGroundY = 530;

    constructor(canvas) {
        this.canvas = canvas;
        this.createDrops();
    }

    createDrops() {
        for (let i = 0; i < 200; i++) {
            let groundY = this.getRandomGroundY();

            this.drops.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * groundY,
                length: 10 + Math.random() * 20,
                speed: 8 + Math.random() * 10,
                groundY: groundY
            });
        }
    }

    update() {
        this.drops.forEach(drop => {
            drop.y += drop.speed;
            drop.x -= 3;

            if (drop.y + drop.length >= drop.groundY) {
                this.createSplash(drop.x - 4, drop.groundY);
                this.resetDrop(drop);
            } else if (drop.x < -10) {
                this.resetDrop(drop);
            }
        });

        this.updateSplashes();
    }

    resetDrop(drop) {
        drop.y = -30;
        drop.x = Math.random() * (this.canvas.width + 100);
        drop.groundY = this.getRandomGroundY();
    }

    createSplash(x, y) {
        for (let i = 0; i < 4; i++) {
            this.splashes.push({
                x: x,
                y: y,
                groundY: y,
                speedX: Math.random() * 4 - 2,
                speedY: -Math.random() * 3 - 1,
                life: 1
            });
        }
    }

    updateSplashes() {
        this.splashes.forEach(splash => {
            splash.x += splash.speedX;
            splash.y += splash.speedY;
            splash.speedY += 0.2;
            splash.life -= 0.06;
        });

        this.splashes = this.splashes.filter(
            splash => splash.life > 0 &&
                splash.y <= splash.groundY
        );
    }

    draw(ctx) {
        ctx.save();

        ctx.strokeStyle = "rgba(180, 200, 220, 0.4)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();

        this.drops.forEach(drop => {
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x - 4, drop.y + drop.length);
        });

        ctx.stroke();

        this.drawSplashes(ctx);

        ctx.restore();
    }

    drawSplashes(ctx) {
        this.splashes.forEach(splash => {
            ctx.fillStyle = `rgba(180, 200, 220, ${splash.life * 0.6})`;

            ctx.beginPath();
            ctx.arc(splash.x, splash.y, 1.2, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    getRandomGroundY() {
        return this.minGroundY + Math.random() *
            (this.maxGroundY - this.minGroundY);
    }
}