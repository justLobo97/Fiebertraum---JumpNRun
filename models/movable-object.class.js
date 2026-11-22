class MovableObject extends DrawableObject {
    speed = 0.15;
    otherDirection = false;
    speedY = 0;
    acceleration = 1;
    energy = 100;
    lastHit = 0;

    offset = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    };

    applyGravity() {
        setInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }
        }, 1000 / 25);
    }

    isAboveGround() {
        if (this instanceof ThrowableObject) {
            return true;
        }
        else {
            return this.y < 350;
        }
    }


    isColliding(mo) {
        return (
            this.x + this.width - this.offset.right > mo.x + mo.offset.left &&
            this.x + this.offset.left < mo.x + mo.width - mo.offset.right &&
            this.y + this.height - this.offset.bottom > mo.y + mo.offset.top &&
            this.y + this.offset.top < mo.y + mo.height - mo.offset.bottom
        );
    }

    hit() {
        this.energy -= 5;
        if (this.energy < 0) {
            this.energy = 0;
        }
        else {
            this.lastHit = new Date().getTime();
        }
    }

    isDead() {
        return this.energy == 0;
    }

    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit; //in ms
        timepassed = timepassed / 1000; //in sekunden
        return timepassed < 0.5;
    }

    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage++;
    }

    moveRight() {
        this.x += this.speed;
        this.otherDirection = false;
    }

    moveLeft() {
        this.x -= this.speed;
        this.otherDirection = true;
    }


    startPatrol() {
        this.startX = this.x;
        this.speed = 0.3 + Math.random() * 0.4;
        this.patrolDistance = 80 + Math.random() * 120;
        this.otherDirection = Math.random() < 0.5;

        this.isPausing = false;
        this.nextPause = Date.now() + 2000 + Math.random() * 3000;

        setInterval(() => {

            if (this.isDead()) return;

            if (this instanceof Ikkimel && this.isHurt) return;

            this.patrol();

        }, 1000 / 60);
    }

    patrol() {
        if (this.isDead()) return;
        if (this.isPausing) return;

        if (Date.now() >= this.nextPause) {
            this.pausePatrol();
            return;
        }

        if (this.x >= this.startX + this.patrolDistance) {
            this.otherDirection = true;
        }

        if (this.x <= this.startX - this.patrolDistance) {
            this.otherDirection = false;
        }

        if (this.otherDirection) {
            this.moveLeft();
        } else {
            this.moveRight();
        }
    }

    pausePatrol() {
        this.isPausing = true;

        setTimeout(() => {
            this.isPausing = false;
            this.nextPause = Date.now() + 2000 + Math.random() * 3000;
        }, 1000 + Math.random() * 2000);
    }

    takeEggHit() {
        if (!this.isDead()) {
            this.energy--;
        }
    }
}