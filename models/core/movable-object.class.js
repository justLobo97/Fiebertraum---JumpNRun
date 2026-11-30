/**
 * Base class for all movable game objects.
 */
class MovableObject extends DrawableObject {

    world;
    speed = 0.15;
    otherDirection = false;
    speedY = 0;
    acceleration = 1;
    energy = 100;
    lastHit = 0;
    deathSoundPlayed = false;
    deathAnimationIndex = 0;
    deathAnimationFinished = false;

    /**
     * Plays an animation by cycling through its images.
     */
    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];

        this.img = this.imageCache[path];
        this.currentImage++;
    }

    /**
     * Plays the death animation once.
     */
    playDeathAnimation() {
        if (this.deathAnimationIndex < this.IMAGES_DEAD.length) {
            let path = this.IMAGES_DEAD[this.deathAnimationIndex];

            this.img = this.imageCache[path];
            this.deathAnimationIndex++;
        } else {
            this.deathAnimationFinished = true;
        }
    }

    /**
     * Moves the object to the right.
     */
    moveRight() {
        this.x += this.speed;
        this.otherDirection = false;
    }

    /**
     * Moves the object to the left.
     */
    moveLeft() {
        this.x -= this.speed;
        this.otherDirection = true;
    }

    /**
     * Applies gravity to the object.
     */
    applyGravity() {
        setInterval(() => {

            if (this.isGravityPaused()) return;

            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }

        }, 1000 / 25);
    }

    /**
     * Determines whether gravity is paused.
     */
    isGravityPaused() {
        return false;
    }

    /**
     * Checks if the object is above the ground.
     */
    isAboveGround() {
        return this.y < 350;
    }

    /**
     * Checks for a collision with another object.
     */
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

    /**
     * Reduces the object's energy and records the hit time.
     */
    hit(damage = 5) {
        this.energy = Math.max(0, this.energy - damage);
        this.lastHit = Date.now();
    }

    /**
     * Reduces energy when hit by an egg.
     */
    takeEggHit() {
        this.energy = Math.max(0, this.energy - 1);
    }

    /**
     * Plays the death sound once when the object dies.
     */
    playDeathSound() {
        if (this.isDead() && !this.deathSoundPlayed && this.deathSoundName) {
            this.deathSoundPlayed = true;
            soundManager.play(this.deathSoundName);
        }
    }

    /**
     * Checks if the object has no energy left.
     */
    isDead() {
        return this.energy === 0;
    }

    /**
     * Checks if the object was hit within the last 500 milliseconds.
     */
    isHurt() {
        let timePassed = Date.now() - this.lastHit;

        return timePassed < 500;
    }
}