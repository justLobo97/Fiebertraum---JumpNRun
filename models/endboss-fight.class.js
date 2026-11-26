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
    phase = 0;
    transition;
    fallingAttacks = [];
    fallingAttackInterval = 2500;

    constructor(world) {
        this.world = world;
        this.transition = new EndbossTransition(this);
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
        this.spawnEggs();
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

        this.drawFallingAttacks(ctx);
        this.drawBossHealthBar(ctx);
        this.transition.draw(ctx);
    }

    spawnBoss() {
        this.boss = new Endboss();
        this.boss.world = this.world;
        this.boss.eggDamageable = false;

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

    checkIntro() {
        if (this.world.character.x >= 300) {
            this.transition.start(
                1,
                this.boss.x,
                [
                    "DU HAST ES ALSO BIS HIERHER GESCHAFFT!",
                    "ABER HIER IST SCHLUSS!"
                ],
                "friedrichPhase1"
            );
        }
    }

    spawnEggs() {
        this.world.eggs = [
            new CollectableEgg(150, 430),
            new CollectableEgg(250, 430),
            new CollectableEgg(350, 430),
            new CollectableEgg(450, 430),
            new CollectableEgg(550, 430),
            new CollectableEgg(650, 430),
            new CollectableEgg(850, 430),
            new CollectableEgg(1000, 430),
            new CollectableEgg(1150, 430),
            new CollectableEgg(1300, 430),
            new CollectableEgg(1450, 430),
            new CollectableEgg(1600, 430)
        ];
    }

    drawBossHealthBar(ctx) {
        if (!this.boss || !this.bossHealthBar) return;

        this.bossHealthBar.setEnergy(this.boss.energy);
        this.bossHealthBar.draw(ctx);
    }

    update() {
        if (!this.active || !this.boss) return;
        if (this.boss.isDead() || this.world.gameOver) return;

        if (this.transition.active) {
            this.transition.update();
            return;
        }

        if (this.phase === 0) {
            this.checkIntro();
            return;
        }
        
        if (this.checkPhase()) return;

        if (this.phase === 1) {
            this.updatePhaseOne();
        }

        if (this.phase === 2) {
            this.updatePhaseTwo();
        }

        if (this.phase === 3) {
            this.updatePhaseThree();
        }

        this.updateProjectiles();
    }

    throwBriefcase() {
        this.boss.throwAnimation(() => {
            if (this.transition.active || this.phase !== 1) return;

            let projectile = new BossProjectile(
                this.boss.x,
                this.boss.y + 80
            );

            this.projectiles.push(projectile);

            soundManager.play("bossThrow");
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

    checkPhase() {
        let percentage = this.boss.energy / this.boss.maxEnergy;

        let arenaWidth = this.world.backgroundObjects[0].width;

        if (this.phase === 1 && percentage <= 0.7) {
            this.transition.start(
                2,
                arenaWidth * 0.75,
                [
                    "JETZT REICHT ES MIR!",
                    "DAS WIRST DU NOCH BEREUEN!"
                ],
                "friedrichPhase2"
            );

            return true;
        }

        if (this.phase === 2 && percentage <= 0.3) {
            this.transition.start(
                3,
                arenaWidth - this.boss.width - 20,
                [
                    "ICH HABE GENUG VON DIESEM ZIRKUS!",
                    "JETZT BIST DU DRAN!"
                ],
                "friedrichPhase3"
            );

            return true;
        }

        return false;
    }

    updatePhaseOne() {
        if (Date.now() - this.lastAttack >= this.attackInterval) {
            this.throwBriefcase();
            this.lastAttack = Date.now();
        }
    }

    updatePhaseTwo() {
        if (
            Date.now() - this.lastAttack >=
            this.fallingAttackInterval &&
            this.fallingAttacks.length === 0
        ) {
            this.spawnFallingAttacks();
            this.lastAttack = Date.now();
        }

        this.updateFallingAttacks();
    }

    spawnFallingAttacks() {
        let character = this.world.character;
        let arenaWidth = this.world.backgroundObjects[0].width;

        let positions = [
            character.x - 150,
            character.x + 30,
            character.x + 210
        ];

        positions.forEach(x => {
            x = Math.max(0, Math.min(x, arenaWidth - 100));

            this.fallingAttacks.push(
                new FallingAttack(x)
            );
        });
    }

    updateFallingAttacks() {
        this.fallingAttacks.forEach(attack => {
            attack.update(this.world.character);
        });

        this.fallingAttacks = this.fallingAttacks.filter(
            attack => !attack.finished
        );

        this.world.statusBar.setPercentage(
            this.world.character.energy
        );
    }

    drawFallingAttacks(ctx) {
        ctx.save();

        ctx.translate(this.world.camera_x, 0);

        this.fallingAttacks.forEach(attack => {
            attack.draw(ctx);
        });

        ctx.restore();
    }

    updatePhaseThree() {
        if (!this.boss.isEnraged) {
            this.boss.startRage();
        }

        this.boss.rageMovement();
    }
}