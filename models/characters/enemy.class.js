class Enemy extends MovableObject {

    startX;
    patrolSpeed;
    patrolDistance;
    patrolWithPauses = true;
    isPausing = false;
    nextPause = 0;
    isTakingDamage = false;
    isEnraged = false;


    animateEnemy() {
        let animation = setInterval(() => {

            if (this.isDead()) {
                this.playDeathAnimation();

                if (this.deathAnimationFinished) {
                    clearInterval(animation);
                }

            } else if (this.isTakingDamage) {
                return;

            } else if (this.shouldPlayIdle()) {
                this.playAnimation(this.IMAGES_IDLE);

            } else if (this.isEnraged) {
                this.playAnimation(this.IMAGES_ENRAGED);

            } else {
                this.playAnimation(this.IMAGES_WALKING);
            }

        }, 200);
    }

    startPatrol(faceLeft = false) {
        this.startX = this.x;
        this.speed = this.patrolSpeed ?? (0.3 + Math.random() * 0.4);
        this.patrolDistance = 80 + Math.random() * 120;
        this.otherDirection = faceLeft || Math.random() < 0.5;
        this.nextPause = Date.now() + 2000 + Math.random() * 3000;

        this.startPatrolInterval();
    }

    startPatrolInterval() {
        let patrolInterval = setInterval(() => {

            if (this.isDead()) {
                clearInterval(patrolInterval);
                return;
            }

            if (!this.world?.introScene?.finished) return;
            if (this.world?.ikkimelScene?.active) return;

            this.patrol();

        }, 1000 / 60);
    }

    patrol() {
        if (this.isDead() || this.isPausing) return;

        if (this.patrolWithPauses && Date.now() >= this.nextPause) {
            this.pausePatrol();
            return;
        }

        this.moveAlongPatrol();
    }
    moveAlongPatrol() {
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

    shouldPlayIdle() {
        return !this.world?.introScene?.finished || this.isPausing;
    }
}