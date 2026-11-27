class EndbossFight {

    world;
    rain;
    boss;
    bossHealthBar;
    transition;
    finalScene;

    active = false;
    finished = false;

    phase = 0;
    phaseTwoIntroStarted = false;
    phaseThreeIntroStarted = false;
    finalSpeechStarted = false;

    projectiles = [];
    fallingAttacks = [];

    lastAttack = 0;
    attackInterval = 3000;
    fallingAttackInterval = 2500;

    introTriggerX = 300;
    triggerDistance = 150;
    projectileDamage = 10;

    eggPositions = [
        150, 250, 350, 450, 550, 650,
        850, 1000, 1150, 1300, 1450, 1600
    ];

    constructor(world) {
        this.world = world;
        this.transition = new EndbossTransition(this);
        this.finalScene = new FinalScene(this.world);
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
        this.createBossHealthBar();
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
            0,
            true
        );

        this.world.backgroundObjects.push(background);

        background.onLoaded(() => {
            this.world.positionBackgrounds();
        });
    }

    spawnBoss() {
        this.boss = new Endboss();
        this.boss.world = this.world;
        this.boss.eggDamageable = false;

        this.world.enemies.push(this.boss);
    }

    createBossHealthBar() {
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

    spawnEggs() {
        this.world.eggs = [];

        this.eggPositions.forEach(x => {
            this.world.eggs.push(
                new CollectableEgg(x, 430)
            );
        });
    }

    update() {
        if (!this.active || !this.boss) return;
        if (this.world.gameOver) return;

        if (this.boss.deathAnimationFinished) {
            this.updateFinalScene();
            return;
        }

        if (this.boss.isDead()) return;

        if (this.transition.active) {
            this.transition.update();
            return;
        }

        if (this.boss.energy <= 0) {
            this.startFinalSpeech();
            return;
        }

        if (this.phase === 0) {
            this.checkIntro();
            return;
        }

        if (this.checkPhase()) return;

        this.updateCurrentPhase();
        this.updateProjectiles();
    }

    updateCurrentPhase() {
        if (this.phase === 1) this.updatePhaseOne();
        if (this.phase === 2) this.updatePhaseTwo();
        if (this.phase === 3) this.updatePhaseThree();
    }

    updateFinalScene() {
        this.finalScene.start();
        this.finalScene.update();
    }

    checkPhase() {
        let percentage = this.boss.energy / this.boss.maxEnergy;

        if (this.phase === 1 && percentage <= 0.7) {
            this.startPhaseTwoTransition();
            return true;
        }

        if (this.phase === 2 && percentage <= 0.3) {
            this.startPhaseThreeTransition();
            return true;
        }

        return false;
    }

    updatePhaseOne() {
        if (this.isAttackReady(this.attackInterval)) {
            this.throwBriefcase();
            this.lastAttack = Date.now();
        }
    }

    updatePhaseTwo() {
        if (!this.phaseTwoIntroStarted) {
            this.checkPhaseTwoIntro();
            return;
        }

        if (
            this.isAttackReady(this.fallingAttackInterval) &&
            this.fallingAttacks.length === 0
        ) {
            this.spawnFallingAttacks();
            this.lastAttack = Date.now();
        }

        this.updateFallingAttacks();
    }

    updatePhaseThree() {
        if (!this.phaseThreeIntroStarted) {
            this.checkPhaseThreeIntro();
            return;
        }

        if (!this.boss.isEnraged) {
            this.boss.startRage();
        }

        this.boss.rageMovement();
    }

    startPhaseTwoTransition() {
        let arenaWidth = this.getArenaWidth();

        this.transition.start(
            2,
            arenaWidth * 0.75,
            [
                "NEIN, NEIN, NEIN, NEIN, NEIN",
                "NEIN, NEIN, NEIN, NEIN, NEIN",
                "WISSEN SIE - NEIN"
            ],
            "merzIntroEnd"
        );
    }

    startPhaseThreeTransition() {
        let arenaWidth = this.getArenaWidth();

        this.transition.start(
            3,
            arenaWidth - this.boss.width - 20,
            [],
            null
        );
    }

    checkIntro() {
        if (this.world.character.x < this.introTriggerX) return;

        this.transition.start(
            1,
            this.boss.x,
            [
                "IN MEINER PARTEI HAT NOCH NIE JEMAND GESAGT.",
                "DASS DIE MENSCHEN IN DEUTSCHLAND FAUL SIND!",
                "ICH AUCH NICHT !!"
            ],
            "merzIntroStart"
        );
    }

    checkPhaseTwoIntro() {
        if (!this.isCharacterNearBoss()) return;

        this.phaseTwoIntroStarted = true;

        this.transition.start(
            2,
            this.boss.x,
            [
                "FRIEDEN - GIBT'S AUF JEDEM FRIEDHOF!"
            ],
            "merzPhaseTwo"
        );
    }

    checkPhaseThreeIntro() {
        if (!this.isCharacterNearBoss()) return;

        this.phaseThreeIntroStarted = true;

        this.transition.start(
            3,
            this.boss.x,
            [
                "KÖNNEN SIE NICHT MAL EINEN KURZEN AUGENBLICK",
                "DEN MUND HALTEN!1!1!"
            ],
            "merzRageStart"
        );
    }

    startFinalSpeech() {
        if (this.finalSpeechStarted) return;

        this.finalSpeechStarted = true;

        this.boss.isEnraged = false;
        this.boss.isWalking = false;
        this.boss.hurtUntil = 0;

        this.transition.start(
            4,
            this.boss.x,
            [
                "ES IST EINE UNVERSCHÄMTHEIT !!!111!1!!!!"
            ],
            "merzFinal"
        );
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
                this.world.character.hit(this.projectileDamage);
                this.updateCharacterHealthBar();

                return false;
            }

            return projectile.x + projectile.width > 0;
        });
    }

    spawnFallingAttacks() {
        let character = this.world.character;
        let arenaWidth = this.getArenaWidth();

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

        this.updateCharacterHealthBar();
    }

    changeMusic() {
        soundManager.stop("backgroundMusic");
        soundManager.playLoop("endbossMusic");
        soundManager.playLoop("rain");
    }

    getArenaWidth() {
        return this.world.backgroundObjects[0].width;
    }

    updateCharacterHealthBar() {
        this.world.statusBar.setEnergy(this.world.character.energy);
    }

    isCharacterNearBoss() {
        return this.world.character.x >=
            this.boss.x - this.triggerDistance;
    }

    isAttackReady(interval) {
        return Date.now() - this.lastAttack >= interval;
    }

    draw(ctx) {
        if (!this.active || !this.rain) return;

        this.rain.update();
        this.rain.draw(ctx);

        this.drawFallingAttacks(ctx);
        this.drawBossHealthBar(ctx);
        this.transition.draw(ctx);
        this.finalScene.draw(ctx);
    }

    drawBossHealthBar(ctx) {
        if (!this.boss || !this.bossHealthBar) return;

        this.bossHealthBar.setEnergy(this.boss.energy);
        this.bossHealthBar.draw(ctx);
    }

    drawFallingAttacks(ctx) {
        ctx.save();

        ctx.translate(this.world.camera_x, 0);

        this.fallingAttacks.forEach(attack => {
            attack.draw(ctx);
        });

        ctx.restore();
    }
}