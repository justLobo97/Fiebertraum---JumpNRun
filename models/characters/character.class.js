class Character extends MovableObject {

    world;
    speed = 10;
    deathAnimationIndex = 0;
    wasInAir = false;

    offset = {
        top: 15,
        bottom: 5,
        left: 30,
        right: 30
    };

    IMAGE_IDLE = "./assets/alice/idle/idle_00.png";

    IMAGES_WALKING = [
        "./assets/alice/run/run_04.png",
        "./assets/alice/run/run_03.png",
        "./assets/alice/run/run_02.png"
    ];

    IMAGES_JUMPING = [
        "./assets/alice/jump/jump_00.png",
        "./assets/alice/jump/jump_01.png",
        "./assets/alice/jump/jump_02.png",
        "./assets/alice/jump/jump_03.png",
        "./assets/alice/jump/jump_04.png",
        "./assets/alice/jump/jump_05.png"
    ];

    IMAGES_DEAD = [
        "./assets/alice/ko/ko_00.png",
        "./assets/alice/ko/ko_01.png",
        "./assets/alice/ko/ko_02.png",
        "./assets/alice/ko/ko_03.png"
    ];

    IMAGES_HURT = [
        "./assets/alice/hurt/hurt_00.png",
        "./assets/alice/hurt/hurt_01.png",
        "./assets/alice/hurt/hurt_02.png",
        "./assets/alice/hurt/hurt_03.png"
    ];


    // INITIALIZATION

    constructor() {
        super();
        this.loadImage(this.IMAGE_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_DEAD);
        this.loadImages(this.IMAGES_HURT);

        this.applyGravity();
        this.animate();
    }


    // ANIMATIONS

    animate() {
        this.animateMovement();
        this.animateCharacter();
    }

    animateCharacter() {
        setInterval(() => {
            if (!this.world) return;

            if (this.isDead()) {
                this.playDeathAnimation();
            } else if (this.isHurt()) {
                this.playAnimation(this.IMAGES_HURT);
            } else if (this.isAboveGround()) {
                this.playAnimation(this.IMAGES_JUMPING);
            } else if (this.isWalking()) {
                this.playAnimation(this.IMAGES_WALKING);
            } else {
                this.loadImage(this.IMAGE_IDLE);
            }

        }, 100);
    }

    playDeathAnimation() {
        if (this.deathAnimationIndex < this.IMAGES_DEAD.length) {
            this.loadImage(this.IMAGES_DEAD[this.deathAnimationIndex]);
            this.deathAnimationIndex++;
        }
    }


    // MOVEMENT

    animateMovement() {
        setInterval(() => {
            if (!this.world) return;

            this.checkRunningSound();
            this.checkLanding();

            if (!this.canMove()) return;

            this.handleMovement();
            this.updateCamera();

        }, 1000 / 60);
    }

    handleMovement() {
        if (this.world.keyboard.RIGHT && this.x < this.world.level_end_x - this.width) {
            this.moveRight();
        }

        if (this.world.keyboard.LEFT && this.x > 0) {
            this.moveLeft();
        }

        if (this.world.keyboard.SPACE && !this.isAboveGround() && this.world.introScene?.finished) {
            this.jump();
        }
    }

    jump() {
        this.speedY = 18;
        soundManager.play("jump");
    }

    updateCamera() {
        let screenX = this.x + this.world.camera_x;

        let rightBorder = this.world.canvas.width - this.width - 200;
        let leftBorder = 200;

        if (screenX > rightBorder) {
            this.world.camera_x = rightBorder - this.x;
        }

        if (screenX < leftBorder) {
            this.world.camera_x = leftBorder - this.x;
        }

        this.world.camera_x = Math.min(
            0,
            Math.max(
                this.world.canvas.width - this.world.level_end_x,
                this.world.camera_x
            )
        );
    }


    // SOUNDS

    checkLanding() {
        if (this.isDead()) return;

        if (this.isAboveGround()) {
            this.wasInAir = true;
        } else if (this.wasInAir) {
            this.wasInAir = false;
            soundManager.play("landing");
        }
    }

    checkRunningSound() {
        if (this.isWalking() && !this.isAboveGround()) {
            soundManager.playLoop("running");
        } else {
            soundManager.stop("running");
        }
    }


    // STATE CHECKS

    canMove() {
        return !!this.world &&
            !this.isDead() &&
            !this.world.gameOver &&
            !this.isDialogueActive();
    }

    isWalking() {
        return this.canMove() &&
            (this.world.keyboard.RIGHT || this.world.keyboard.LEFT);
    }

    isGravityPaused() {
        return this.isEndbossDialogueActive();
    }

    isDialogueActive() {
        return this.world.introScene?.active ||
            this.world.bossScene?.active ||
            this.world.ikkimelScene?.active ||
            this.isEndbossDialogueActive();
    }

    isEndbossDialogueActive() {
        let fight = this.world?.endbossFight;

        return fight?.transition?.active ||
            fight?.finalSpeechStarted ||
            fight?.finalScene?.started;
    }
}