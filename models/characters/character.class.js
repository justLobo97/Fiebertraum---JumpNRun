/**
 * Represents the playable character and controls movement,
 * animations, sounds and camera behavior.
 */
class Character extends MovableObject {

    speed = 10;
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

    /**
     * Initializes the character and loads all animation images.
     */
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

    /**
     * Starts the movement and character animations.
     */
    animate() {
        this.animateMovement();
        this.animateCharacter();
    }

    /**
     * Plays the appropriate animation based on the character's state.
     */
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

    /**
     * Updates movement, sounds and camera position.
     */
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

    /**
     * Handles character movement based on keyboard input.
     */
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

    /**
     * Makes the character jump and plays the jump sound.
     */
    jump() {
        this.speedY = 18;
        soundManager.play("jump");
    }

    /**
     * Updates the camera position while keeping it within the level boundaries.
     */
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

    /**
     * Detects when the character lands and plays the landing sound.
     */
    checkLanding() {
        if (this.isDead()) return;

        if (this.isAboveGround()) {
            this.wasInAir = true;
        } else if (this.wasInAir) {
            this.wasInAir = false;
            soundManager.play("landing");
        }
    }

    /**
     * Plays or stops the running sound based on movement.
     */
    checkRunningSound() {
        if (this.isWalking() && !this.isAboveGround()) {
            soundManager.playLoop("running");
        } else {
            soundManager.stop("running");
        }
    }


    // STATE CHECKS

    /**
     * Checks if the character is allowed to move.
     */
    canMove() {
        return !!this.world &&
            !this.isDead() &&
            !this.world.gameOver &&
            !this.isDialogueActive();
    }

    /**
     * Checks if the character is allowed to move and a movement key is pressed.
     */
    isWalking() {
        return this.canMove() &&
            (this.world.keyboard.RIGHT || this.world.keyboard.LEFT);
    }

    /**
     * Checks if gravity should be paused during an endboss dialogue.
     */
    isGravityPaused() {
        return this.isEndbossDialogueActive();
    }

    /**
     * Checks if any dialogue scene is currently active.
     */
    isDialogueActive() {
        return this.world.introScene?.active ||
            this.world.bossScene?.active ||
            this.world.ikkimelScene?.active ||
            this.isEndbossDialogueActive();
    }

    /**
     * Checks if an endboss dialogue or final scene is active.
     */
    isEndbossDialogueActive() {
        let fight = this.world?.endbossFight;

        return fight?.transition?.active ||
            fight?.finalSpeechStarted ||
            fight?.finalScene?.started;
    }
}