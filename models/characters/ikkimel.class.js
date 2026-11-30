/**
 * Represents the Ikkimel boss and handles patrol movement,
 * damage reactions and the health bar.
 */
class Ikkimel extends Enemy {

    height = 150;
    width = 150;
    y = 320;
    energy = 10;
    maxEnergy = 10;
    speed = 2.0;
    eggDamageable = true;
    patrolWithPauses = false;

    healthBar = new UnitFrame(
        "Ikkimel",
        this.maxEnergy,
        "red",
        "./assets/hud/ikkimel_portrait.png",
        true
    );

    IMAGES_IDLE = [
        "./assets/ikkimel/idle/idle_00.png",
        "./assets/ikkimel/idle/idle_01.png",
        "./assets/ikkimel/idle/idle_02.png",
        "./assets/ikkimel/idle/idle_03.png"
    ];

    IMAGES_HURT = [
        "./assets/ikkimel/hurt/hurt_00.png"
    ];

    IMAGES_WALKING = [
        "./assets/ikkimel/walk/walk_00.png",
        "./assets/ikkimel/walk/walk_01.png",
        "./assets/ikkimel/walk/walk_02.png",
        "./assets/ikkimel/walk/walk_03.png"
    ];

    IMAGES_DEAD = [
        "./assets/ikkimel/hurt/hurt_00.png",
        "./assets/ikkimel/ko/ko_00.png",
        "./assets/ikkimel/ko/ko_01.png",
        "./assets/ikkimel/ko/ko_02.png",
        "./assets/ikkimel/ko/ko_03.png",
        "./assets/ikkimel/ko/ko_04.png",
        "./assets/ikkimel/ko/ko_05.png"
    ];

    IMAGES_ENRAGED = [
        "./assets/ikkimel/rage/enrage_00.png",
        "./assets/ikkimel/rage/enrage_01.png",
        "./assets/ikkimel/rage/enrage_02.png",
        "./assets/ikkimel/rage/enrage_03.png"
    ];

    offset = {
        top: 20,
        bottom: 10,
        left: 30,
        right: 30
    };

    /**
     * Initializes Ikkimel, loads animation images and starts the patrol.
     */
    constructor() {
        super();

        this.loadImage(this.IMAGES_IDLE[0]);
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);
        this.loadImages(this.IMAGES_ENRAGED);

        this.x = 1300;

        this.startIkkimelPatrol();
        this.animateEnemy();
    }

    /**
     * Sets the patrol distance and starts the patrol movement.
     */
    startIkkimelPatrol() {
        this.startX = this.x;
        this.patrolDistance = 180;
        this.otherDirection = false;

        this.startPatrolInterval();
    }

    /**
     * Reduces energy and briefly displays the hurt image after an egg hit.
     */
    takeEggHit() {
        if (this.isDead()) return;

        super.takeEggHit();

        if (this.isDead()) return;

        this.isTakingDamage = true;
        this.img = this.imageCache[this.IMAGES_HURT[0]];

        setTimeout(() => {
            this.isTakingDamage = false;
        }, 50);
    }

    /**
     * Updates and draws Ikkimel's health bar.
     */
    drawHealthBar(ctx) {
        if (this.isDead()) return;

        this.healthBar.x = ctx.canvas.width - 281;
        this.healthBar.y = 10;

        this.healthBar.setEnergy(this.energy);
        this.healthBar.draw(ctx);
    }

    /**
     * Checks if the idle animation should play, including during dialogue.
     */
    shouldPlayIdle() {
        return super.shouldPlayIdle() ||
            this.world?.ikkimelScene?.active;
    }
}