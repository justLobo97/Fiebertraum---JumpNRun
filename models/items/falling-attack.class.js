/**
 * Manages a falling boss attack with warning indicators, damage and particle effects.
 */
class FallingAttack {

    x;
    img;

    width = 100;
    height = 100;
    y = -110;
    groundY = 470;
    speed = 16;
    damage = 15;

    warningDuration = 650;
    createdAt = Date.now();

    particles = [];
    particleCount = 20;

    hasImpacted = false;
    fallSoundPlayed = false;
    finished = false;

    /**
     * Initializes the falling attack and loads its image.
     */
    constructor(x) {
        this.x = x;

        this.img = new Image();
        this.img.src = "./assets/merz/attacks/blackrock.png";
    }

    /**
     * Updates the attack movement, impact detection and particle effects.
     */
    update(character) {
        if (this.finished) return;

        if (this.hasImpacted) {
            this.updateParticles();
            return;
        }

        if (this.isWarning()) return;

        this.playFallSound();
        this.y += this.speed;
        this.checkImpact(character);
    }

    /**
     * Checks if the attack hits the character or reaches the ground.
     */
    checkImpact(character) {
        if (this.isColliding(character)) {
            character.hit(this.damage);
            this.impact();
            return;
        }

        if (this.y + this.height >= this.groundY) {
            this.y = this.groundY - this.height;
            this.impact();
        }
    }

    /**
     * Checks for a collision between the falling object and the character.
     */
    isColliding(character) {
        return (
            this.x < character.x + character.width &&
            this.x + this.width > character.x &&
            this.y < character.y + character.height &&
            this.y + this.height > character.y
        );
    }

    /**
     * Triggers the impact, plays the explosion sound and creates particles.
     */
    impact() {
        this.hasImpacted = true;
        soundManager.play("explosion");

        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: this.x + this.width / 2,
                y: this.y + this.height,
                vx: (Math.random() - 0.5) * 18,
                vy: -Math.random() * 12 - 2,
                size: Math.random() * 10 + 4,
                life: 1
            });
        }
    }

    /**
     * Updates particle movement and finishes the attack when all particles expire.
     */
    updateParticles() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.5;
            particle.life -= 0.025;
        });

        this.particles = this.particles.filter(
            particle => particle.life > 0
        );

        if (this.particles.length === 0) {
            this.finished = true;
        }
    }

    /**
     * Plays the falling sound once per attack.
     */
    playFallSound() {
        if (this.fallSoundPlayed) return;

        soundManager.play("rockFalling");
        this.fallSoundPlayed = true;
    }

    /**
     * Checks if the attack is still in its warning phase.
     */
    isWarning() {
        return Date.now() - this.createdAt < this.warningDuration;
    }

    /**
     * Draws the warning indicator, falling object or impact particles.
     */
    draw(ctx) {
        ctx.save();

        if (this.hasImpacted) {
            this.drawParticles(ctx);
        } else {
            this.drawWarning(ctx);

            if (!this.isWarning()) {
                this.drawObject(ctx);
            }
        }

        ctx.restore();
    }

    /**
     * Draws a red warning indicator at the expected impact position.
     */
    drawWarning(ctx) {
        ctx.fillStyle = "rgba(255, 0, 0, 0.4)";
        ctx.strokeStyle = "red";
        ctx.lineWidth = 2;

        ctx.beginPath();

        ctx.ellipse(
            this.x + this.width / 2,
            this.groundY,
            this.width / 2,
            10,
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.stroke();
    }

    /**
     * Draws the falling object with a glowing shadow effect.
     */
    drawObject(ctx) {
        if (this.img.complete && this.img.naturalWidth > 0) {

            ctx.save();

            ctx.shadowColor = "rgba(255, 180, 0, 0.8)";
            ctx.shadowBlur = 12;

            ctx.drawImage(
                this.img,
                this.x - 20,
                this.y - 40,
                this.width + 40,
                this.height + 40
            );

            ctx.restore();
        }
    }

    /**
     * Draws rotating impact particles with decreasing opacity.
     */
    drawParticles(ctx) {
        this.particles.forEach(particle => {
            ctx.save();

            ctx.globalAlpha = particle.life;

            ctx.translate(particle.x, particle.y);
            ctx.rotate(particle.life * 8);

            ctx.fillStyle = "#252525";
            ctx.strokeStyle = "#ff3300";
            ctx.lineWidth = 1;

            ctx.fillRect(0, 0, particle.size, particle.size);
            ctx.strokeRect(0, 0, particle.size, particle.size);

            ctx.restore();
        });
    }
}