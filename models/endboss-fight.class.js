class EndbossFight {

    world;
    rain;
    boss;
    active = false;
    finished = false;
    projectiles = [];
    lastAttack = 0;
    attackInterval = 3000;
    bossHealthBar;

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
        this.spawnBoss();
        this.changeMusic();
        this.lastAttack = Date.now();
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

        this.drawBossHealthBar(ctx);
    }

    spawnBoss() {
        this.boss = new Endboss();
        this.boss.world = this.world;

        this.world.enemies.push(this.boss);

        this.bossHealthBar = new UnitFrame(
            "Friedrich",
            this.boss.maxEnergy,
            "red",
            "./assets/hud/friedrich_portrait.png",
            true
        );

        this.bossHealthBar.x = this.world.canvas.width - 281;
        this.bossHealthBar.y = 10;
    }

    drawBossHealthBar(ctx) {
        if (!this.boss || !this.bossHealthBar) return;

        this.bossHealthBar.setEnergy(this.boss.energy);
        this.bossHealthBar.draw(ctx);
    }

    update() {
        if (!this.active || !this.boss) return;
        if (this.boss.isDead() || this.world.gameOver) return;

        if (Date.now() - this.lastAttack >= this.attackInterval) {
            this.throwBriefcase();
            this.lastAttack = Date.now();
        }

        this.updateProjectiles();
    }

    throwBriefcase() {
        this.boss.throwAnimation(() => {

            let projectile = new BossProjectile(
                this.boss.x,
                this.boss.y + 80
            );

            this.projectiles.push(projectile);
        });
    }

    updateProjectiles() {
        this.projectiles = this.projectiles.filter(projectile => {

            projectile.update();

            if (projectile.isColliding(this.world.character)) {

                this.world.character.hit(10);

                this.world.statusBar.setPercentage(
                    this.world.character.energy
                );

                return false;
            }

            return projectile.x + projectile.width > 0;
        });
    }
}