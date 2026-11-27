class Character extends MovableObject {

    speed = 10;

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

    world;
    deathAnimationIndex = 0;

    offset = {
        top: 15,
        bottom: 5,
        left: 30,
        right: 30
    };

    constructor() {
        super().loadImage("./assets/alice/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_DEAD);
        this.loadImages(this.IMAGES_HURT);

        this.applyGravity();
        this.animate();
    }

    animate() {
        // Bewegung
        setInterval(() => {

            this.checkRunningSound();

            if (
                this.isDead() ||
                this.world.gameOver ||
                this.world.bossScene?.active ||
                this.world.introScene?.active ||
                this.world.ikkimelScene?.active ||
                this.isEndbossDialogueActive()

            ) {
                return;
            }

            if (this.world.keyboard.RIGHT && this.x < this.world.level_end_x - this.width) {
                this.moveRight();
            }

            if (this.world.keyboard.LEFT && this.x > 0) {
                this.moveLeft();
            }

            if (this.world.keyboard.SPACE && !this.isAboveGround() && this.world.introScene?.finished) {
                this.jump();
            }

            this.updateCamera();

        }, 1000 / 60);

        // Landung erkennen
        setInterval(() => {

            if (!this.world || this.isDead()) return;

            if (this.isAboveGround()) {
                this.wasInAir = true;
            }

            else if (this.wasInAir) {
                this.wasInAir = false;
                soundManager.play("landing");
            }

        }, 1000 / 60);


        // Animationen
        setInterval(() => {

            if (this.isDead()) {
                if (this.deathAnimationIndex < this.IMAGES_DEAD.length) {
                    this.loadImage(this.IMAGES_DEAD[this.deathAnimationIndex]);
                    this.deathAnimationIndex++;
                }
            }

            else if (this.isHurt()) {
                this.playAnimation(this.IMAGES_HURT);
            }

            else if (this.isAboveGround()) {
                this.playAnimation(this.IMAGES_JUMPING);
            }

            else if (
                !this.world.bossScene?.active &&
                !this.world.introScene?.active &&
                !this.world.ikkimelScene?.active &&
                !this.isEndbossDialogueActive() &&
                (this.world.keyboard.RIGHT || this.world.keyboard.LEFT)
            ) {
                this.playAnimation(this.IMAGES_WALKING);
            }

            else {
                this.loadImage("./assets/alice/idle/idle_00.png");
            }

        }, 100);
    }

    checkRunningSound() {
        let isWalking = (
            (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) &&
            !this.isAboveGround() &&
            !this.isDead() &&
            !this.world.gameOver &&
            !this.world.bossScene?.active &&
            !this.world.introScene?.active &&
            !this.world.ikkimelScene?.active &&
            !this.isEndbossDialogueActive()
        );

        if (isWalking) {
            soundManager.playLoop("running");
        } else {
            soundManager.stop("running");
        }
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

    jump() {
        this.speedY = 18;
        soundManager.play("jump");
    }

    isEndbossDialogueActive() {
        let fight = this.world?.endbossFight;

        return fight?.transition?.active ||
            fight?.finalSpeechStarted ||
            fight?.finalScene?.started;
    }
}