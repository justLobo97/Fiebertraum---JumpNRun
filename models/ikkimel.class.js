class Ikkimel extends MovableObject {

    height = 150;
    width = 150;
    y = 320;
    energy = 10;
    maxEnergy = 10;
    speed = 2.0;
    eggDamageable = true;
    isEnraged = false;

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

    deathAnimationIndex = 0;
    isHurt = false;

    offset = {
        top: 20,
        bottom: 10,
        left: 30,
        right: 30
    };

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

    startIkkimelPatrol() {
        this.startX = this.x;
        this.patrolDistance = 180;
        this.otherDirection = false;

        setInterval(() => {
            if (this.isDead()) return;
            if (!world?.introScene?.finished) return;
            if (world?.ikkimelScene?.active) return;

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

        }, 1000 / 60);
    }

    takeEggHit() {
        if (this.isDead()) return;

        this.energy--;

        if (this.isDead()) return;

        this.isHurt = true;
        this.img = this.imageCache[this.IMAGES_HURT[0]];

        setTimeout(() => {
            this.isHurt = false;
        }, 50);
    }

    drawHealthBar(ctx) {
        if (this.isDead()) return;

        this.healthBar.x = ctx.canvas.width - 281;
        this.healthBar.y = 10;

        this.healthBar.setEnergy(this.energy);
        this.healthBar.draw(ctx);
    }
}