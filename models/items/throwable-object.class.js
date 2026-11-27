class ThrowableObject extends MovableObject {

    width = 55;
    height = 35;
    speed = 8;
    speedY = 14;
    acceleration = 1.2;
    groundY = 450;

    hasHit = false;
    hasHitGround = false;

    constructor(x, y, otherDirection, world) {
        super();

        this.loadImage("./assets/egg.png");

        this.x = x;
        this.y = y;
        this.otherDirection = otherDirection;
        this.world = world;

        this.throw();
    }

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

    isAboveGround() {
        return true;
    }
}