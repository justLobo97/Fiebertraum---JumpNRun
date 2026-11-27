class MovableObject extends DrawableObject {

    speed = 0.15;
    otherDirection = false;
    speedY = 0;
    acceleration = 1;
    energy = 100;
    lastHit = 0;
    deathSoundPlayed = false;


    // ANIMATIONS

    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];

        this.img = this.imageCache[path];
        this.currentImage++;
    }


    // MOVEMENT

    moveRight() {
        this.x += this.speed;
        this.otherDirection = false;
    }

    moveLeft() {
        this.x -= this.speed;
        this.otherDirection = true;
    }


    // PHYSICS

    applyGravity() {
        setInterval(() => {

            if (this.isGravityPaused()) return;

            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }

        }, 1000 / 25);
    }

    isGravityPaused() {
        return false;
    }

    isAboveGround() {
        return this.y < 350;
    }


    // COLLISIONS

    isColliding(otherObject) {
        return (
            this.x + this.width - this.offset.right >
            otherObject.x + otherObject.offset.left &&

            this.x + this.offset.left <
            otherObject.x + otherObject.width - otherObject.offset.right &&

            this.y + this.height - this.offset.bottom >
            otherObject.y + otherObject.offset.top &&

            this.y + this.offset.top <
            otherObject.y + otherObject.height - otherObject.offset.bottom
        );
    }


    // DAMAGE

    hit(damage = 5) {
        this.energy = Math.max(0, this.energy - damage);
        this.lastHit = Date.now();
    }

    takeEggHit() {
        if (!this.isDead()) {
            this.energy--;
        }
    }


    // SOUNDS

    playDeathSound() {
        if (this.isDead() && !this.deathSoundPlayed && this.deathSoundName) {
            this.deathSoundPlayed = true;
            soundManager.play(this.deathSoundName);
        }
    }


    // STATE CHECKS

    isDead() {
        return this.energy === 0;
    }

    isHurt() {
        let timePassed = Date.now() - this.lastHit;

        return timePassed < 500;
    }
}