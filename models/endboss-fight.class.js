class EndbossFight {

    world;
    rain;
    active = false;
    finished = false;

    constructor(world) {
        this.world = world;
    }

    start() {
        if (this.active || this.finished) return;

        this.rain = new Rain(this.world.canvas);
        this.active = true;
        this.world.currentLevel = 2;

        this.clearWorld();
        this.resetCharacter();
        this.loadArena();
        this.changeMusic();
    }

    clearWorld() {
        this.world.backgroundObjects = [];
        this.world.enemies = [];
        this.world.eggs = [];
        this.world.schnitzels = [];
        this.world.throwableObjects = [];
    }

    resetCharacter() {
        this.world.character.x = 100;
        this.world.character.speedY = 0;
        this.world.character.otherDirection = false;
        this.world.camera_x = 0;
    }

    loadArena() {
        let background = new BackgroundObject(
            "./assets/hintergrund/FIEBERTRAUM_Endboss_Reichstag_3840x1080.png",
            0
        );

        this.world.backgroundObjects.push(background);

        const resizeArena = () => {
            background.width = background.img.naturalWidth *
                (background.height / background.img.naturalHeight);

            this.world.positionBackgrounds();
        };

        background.img.onload = resizeArena;

        if (background.img.complete && background.img.naturalWidth > 0) {
            resizeArena();
        }
    }

    changeMusic() {
        this.world.backgroundMusic.pause();
        soundManager.playLoop("endbossMusic");
        soundManager.playLoop("rain");
    }

    draw(ctx) {
        if (!this.active || !this.rain) return;

        this.rain.update();
        this.rain.draw(ctx);
    }
}