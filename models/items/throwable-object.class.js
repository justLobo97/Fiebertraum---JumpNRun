class ThrowableObject extends MovableObject {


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

            if (this.hasHit) {
                clearInterval(throwInterval);
                return;
            }

            if (this.otherDirection) {
                this.x -= 8;
            } else {
                this.x += 8;
            }

            this.y -= this.speedY;
            this.speedY -= this.acceleration;

            if (this.speedY < 0 && this.y >= 450) {
                this.y = 450;
                this.hasHitGround = true;
                soundManager.play("eggHit");
                clearInterval(throwInterval);
                world.removeEgg(this);
            }

        }, 40);
    }


}