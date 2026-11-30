class World {

    canvas;
    ctx;
    keyboard;

    collisions;
    renderer;

    introScene;
    bossScene;
    ikkimelScene;
    endbossFight;

    currentLevel = 1;
    camera_x = 0;
    level_end_x = 0;

    gameOver = false;
    gameOverDelay = 600;

    eggCount = 0;
    canThrow = true;
    throwCooldown = 300;

    character = new Character();
    statusBar = new StatusBar();

    backgroundObjects = [];
    throwableObjects = [];

    enemies = [
        new PatrolEnemy("talahon1", 300, "talahon1Dead"),
        new PatrolEnemy("talahon2", 600, "talahon2Dead"),
        new PatrolEnemy("linke", 900, "linkeDead"),
        new PatrolEnemy("linke2", 1700, "linke2Dead"),
        new Ikkimel(),
        new Friedrich()
    ];

    eggs = [];

    eggPositions = [
        400, 600, 850, 1000, 1200, 1400, 1600
    ];

    schnitzels = [
        new CollectableSchnitzel(750, 425),
        new CollectableSchnitzel(2000, 425)
    ];

    constructor(canvas, keyboard) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.keyboard = keyboard;

        this.loadBackgrounds();
        this.spawnEggs();
        this.setWorld();
        this.initScenes();

        this.collisions = new WorldCollisions(this);
        this.renderer = new WorldRenderer(this);

        this.renderer.draw();
        this.run();
    }

    setWorld() {
        this.character.world = this;

        this.enemies.forEach(enemy => {
            enemy.world = this;
        });
    }

    initScenes() {
        this.introScene = new IntroScene(this);
        this.bossScene = new BossScene(this);
        this.ikkimelScene = new IkkimelScene(this);
        this.endbossFight = new EndbossFight(this);
    }

    spawnEggs() {
        this.eggPositions.forEach(x => {
            this.eggs.push(new CollectableEgg(x, 430));
        });
    }

    run() {
        setInterval(() => {
            if (!this.gameOver && !this.character.isDead()) {
                this.updateGame();
            }

            this.checkDeathSounds();
            this.checkGameOver();

        }, 1000 / 60);
    }

    updateGame() {
        this.updateCollisions();
        this.updateScenes();
        this.checkLevelTransition();
        this.endbossFight.update();
    }

    updateCollisions() {
        this.collisions.checkCollisions();
        this.collisions.checkEggCollection();
        this.collisions.checkSchnitzelCollection();
        this.collisions.checkEggHits();
    }

    updateScenes() {
        this.introScene.checkTrigger();
        this.ikkimelScene.checkTrigger();
        this.ikkimelScene.checkBossDefeated();
        this.bossScene.checkTrigger();
    }

    checkThrowObjects() {
        if (!this.canThrowEgg()) return;

        this.eggCount--;

        this.createThrowableEgg();
        this.startThrowCooldown();

        soundManager.play("throw");
    }

    canThrowEgg() {
        return (
            this.keyboard.D &&
            !this.character.isDead() &&
            !this.gameOver &&
            !this.character.isDialogueActive() &&
            this.eggCount > 0 &&
            this.canThrow
        );
    }

    createThrowableEgg() {
        let eggX = this.character.x + 75;

        if (this.character.otherDirection) {
            eggX = this.character.x - 20;
        }

        let egg = new ThrowableObject(
            eggX,
            this.character.y + 45,
            this.character.otherDirection,
            this
        );

        this.throwableObjects.push(egg);
    }

    startThrowCooldown() {
        this.canThrow = false;

        setTimeout(() => {
            this.canThrow = true;
        }, this.throwCooldown);
    }

    removeEgg(egg) {
        let index = this.throwableObjects.indexOf(egg);

        if (index !== -1) {
            this.throwableObjects.splice(index, 1);
        }
    }

    loadBackgrounds() {
        let paths = [
            "./assets/hintergrund/01_Kottbusser_Tor.png",
            "./assets/hintergrund/02_Rigaer_Strasse.png",
            "./assets/hintergrund/03_RAW_Ikkimel.png",
            "./assets/hintergrund/04_Uebergang.png",
            "./assets/hintergrund/05_Reichstag_Endboss.png"
        ];

        paths.forEach(path => {
            let background = new BackgroundObject(path, 0);

            this.backgroundObjects.push(background);

            background.onLoaded(() => {
                this.positionBackgrounds();
            });
        });
    }

    positionBackgrounds() {
        let x = 0;

        this.backgroundObjects.forEach(background => {
            background.x = x;
            x += background.width;
        });

        this.level_end_x = x;
    }

    checkLevelTransition() {
        if (
            this.currentLevel === 1 &&
            this.level_end_x > 0 &&
            this.bossScene.started &&
            !this.bossScene.active &&
            this.character.x + this.character.width >= this.level_end_x - 50
        ) {
            this.endbossFight.start();
        }
    }

    checkGameOver() {
        if (!this.character.isDead() || this.gameOver) return;

        this.gameOver = true;

        setTimeout(() => {
            this.showGameOver();
        }, this.gameOverDelay);
    }

    showGameOver() {
        this.stopGameSounds();

        soundManager.playLoop("gameOver");

        document.getElementById("game-over")
            .classList.remove("hidden");

        document.getElementById("touch-controls")
            ?.classList.add("hidden");

        document.getElementById("ingame-sound-button")
            .classList.add("hidden");
    }

    checkDeathSounds() {
        this.enemies.forEach(enemy => {
            enemy.playDeathSound();
        });

        this.character.playDeathSound();
    }

    stopGameSounds() {
        soundManager.stop("backgroundMusic");
        soundManager.stop("ikkimelBoss");
        soundManager.stop("endbossMusic");
        soundManager.stop("rain");
        soundManager.stop("running");
    }
}