/**
 * Represents a throwable egg with movement, gravity and ground impact.
 */
class ThrowableObject extends MovableObject {

    width = 55;
    height = 35;
    speed = 8;
    speedY = 14;
    acceleration = 1.2;
    groundY = 450;

    hasHit = false;
    hasHitGround = false;

    /**
     * Initializes the throwable egg and starts its throwing movement.
     */
    constructor(x, y, otherDirection, world) {
        super();

        this.loadImage("./assets/egg.png");

        this.x = x;
        this.y = y;
        this.otherDirection = otherDirection;
        this.world = world;

        this.throw();
    }

    /**
     * Controls the egg's throwing trajectory and removes it upon ground impact.
     */
    throw() {
        let throwInterval = setInterval(() => {

            if (this.hasHit) {
                clearInterval(throwInterval);
                return;
            }

            if (this.otherDirection) {
                this.moveLeft();
            } else {
                this.moveRight();
            }

            this.y -= this.speedY;
            this.speedY -= this.acceleration;

            if (this.speedY < 0 && this.y >= this.groundY) {
                this.y = this.groundY;
                this.hasHitGround = true;

                soundManager.play("eggHit");
                clearInterval(throwInterval);
                this.world.removeEgg(this);
            }

        }, 40);
    }

    /**
     * Always returns true to bypass the inherited ground check.
     */
    isAboveGround() {
        return true;
    }
}