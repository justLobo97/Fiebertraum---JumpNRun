/**
 * Creates and manages animated rain and splash effects.
 */
class Rain {

    canvas;

    drops = [];
    splashes = [];

    dropCount = 200;
    splashCount = 4;
    windSpeed = 3;

    minGroundY = 380;
    maxGroundY = 530;

    /**
     * Initializes the rain effect and creates the initial raindrops.
     */
    constructor(canvas) {
        this.canvas = canvas;
        this.createDrops();
    }

    /**
     * Updates the movement of raindrops and splash particles.
     */
    update() {
        this.updateDrops();
        this.updateSplashes();
    }

    /**
     * Creates raindrops with random positions, lengths and speeds.
     */
    createDrops() {
        for (let i = 0; i < this.dropCount; i++) {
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

    /**
     * Moves raindrops and creates splashes when they reach the ground.
     */
    updateDrops() {
        this.drops.forEach(drop => {
            drop.y += drop.speed;
            drop.x -= this.windSpeed;

            if (drop.y + drop.length >= drop.groundY) {
                this.createSplash(drop.x - 4, drop.groundY);
                this.resetDrop(drop);
            } else if (drop.x < -10) {
                this.resetDrop(drop);
            }
        });
    }

    /**
     * Resets a raindrop to a random position above the canvas.
     */
    resetDrop(drop) {
        drop.y = -30;
        drop.x = Math.random() * (this.canvas.width + 100);
        drop.groundY = this.getRandomGroundY();
    }

    /**
     * Creates splash particles at the raindrop's impact position.
     */
    createSplash(x, y) {
        for (let i = 0; i < this.splashCount; i++) {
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

    /**
     * Updates splash movement and removes expired particles.
     */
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

    /**
     * Generates a random ground position within the defined range.
     */
    getRandomGroundY() {
        return this.minGroundY + Math.random() *
            (this.maxGroundY - this.minGroundY);
    }

    /**
     * Draws all raindrops and splash particles on the canvas.
     */
    draw(ctx) {
        ctx.save();

        this.drawDrops(ctx);
        this.drawSplashes(ctx);

        ctx.restore();
    }

    /**
     * Draws raindrops as slightly angled transparent lines.
     */
    drawDrops(ctx) {
        ctx.strokeStyle = "rgba(180, 200, 220, 0.4)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();

        this.drops.forEach(drop => {
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x - 4, drop.y + drop.length);
        });

        ctx.stroke();
    }

    /**
     * Draws splash particles with decreasing opacity over their lifetime.
     */
    drawSplashes(ctx) {
        this.splashes.forEach(splash => {
            ctx.fillStyle = `rgba(180, 200, 220, ${splash.life * 0.6})`;

            ctx.beginPath();
            ctx.arc(splash.x, splash.y, 1.2, 0, Math.PI * 2);
            ctx.fill();
        });
    }
}