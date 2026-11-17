class ThrowableObject extends MovableObject {

    hasHitGround = false;

    constructor(x, y, otherDirection) {
        super().loadImage("./assets/egg.png");
        this.x = x;
        this.y = y;
        this.otherDirection = otherDirection;
        this.width = 55;
        this.height = 35;
        this.throw();
    }

    throw() {
        this.speedY = 14;
        this.acceleration = 1.2;

        let throwInterval = setInterval(() => {

            // Horizontal bewegen + werfen
            if (this.otherDirection) {
                this.x -= 8;
            }
            else {
                this.x += 8;
            }


            // Vertikal bewegen
            this.y -= this.speedY;

            // Schwerkraft
            this.speedY -= this.acceleration;

            // Bodenkollision
            if (this.speedY < 0 && this.y >= 450) {
                this.y = 450;
                this.hasHitGround = true;
                clearInterval(throwInterval);
                world.removeEgg(this);
            }

        }, 40);
    }

    checkGroundCollision() {
        if (this.y >= 350) {
            this.y = 350;
            this.speedY = 0;
            this.hasHitGround = true;
        }
    }

}