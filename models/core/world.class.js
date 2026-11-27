class World {

    character = new Character();
    enemies = [
        new PatrolEnemy("talahon1", 300, "talahon1Dead"),
        new PatrolEnemy("talahon2", 600, "talahon2Dead"),
        new PatrolEnemy("linke", 900, "linkeDead"),
        new PatrolEnemy("linke2", 1700, "linke2Dead"),
        new Ikkimel(),
        new Friedrich(),
    ];

    eggs = [
        new CollectableEgg(400, 430),
        new CollectableEgg(600, 430),
        new CollectableEgg(850, 430),
        new CollectableEgg(1000, 430),
        new CollectableEgg(1200, 430),
        new CollectableEgg(1400, 430),
        new CollectableEgg(1600, 430),
    ];

    schnitzels = [
        new CollectableSchnitzel(750, 425),
        new CollectableSchnitzel(2000, 425)
    ];

    currentLevel = 1;
    eggCount = 0;
    backgroundObjects = [];
    ctx;
    canvas;
    camera_x = 0;
    keyboard;
    level_end_x = 0;
    backgroundMusic = new Audio("./audio/beat.mp3");
    statusBar = new StatusBar();
    throwableObjects = [];
    canThrow = true;
    gameOver = false;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;

        this.keyboard = keyboard;
        this.loadBackgrounds();
        this.setWorld();

        this.bossScene = new BossScene(this);
        this.introScene = new IntroScene(this);
        this.ikkimelScene = new IkkimelScene(this);
        this.endbossFight = new EndbossFight(this);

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

    showGameOver() {
        this.backgroundMusic.pause();

        soundManager.stop("ikkimelBoss");
        soundManager.stop("endbossMusic");
        soundManager.stop("rain");
        soundManager.stop("running");

        soundManager.playLoop("gameOver");

        document.getElementById("game-over")
            .classList.remove("hidden");

        document.getElementById("touch-controls")
            ?.classList.add("hidden");
    }

    run() {
        setInterval(() => {
            if (!this.gameOver && !this.character.isDead()) {
                this.collisions.checkCollisions();
                this.collisions.checkEggCollection();
                this.collisions.checkSchnitzelCollection();
                this.collisions.checkEggHits();
                this.introScene.checkTrigger();
                this.ikkimelScene.checkTrigger();
                this.ikkimelScene.checkBossDefeated();
                this.bossScene.checkTrigger();
                this.checkLevelTransition();
                this.endbossFight.update();
            }

            // Death-Sounds der Gegner
            this.enemies.forEach(enemy => {
                enemy.playDeathSound();
            });

            // Death-Sound von Character
            this.character.playDeathSound();

            if (this.character.isDead() && !this.gameOver) {
                this.gameOver = true;

                setTimeout(() => {
                    this.showGameOver();
                }, 600);
            }
        }, 1000 / 60);
    }

    checkThrowObjects() {
        if (
            this.keyboard.D &&
            !this.character.isDead() &&
            !this.gameOver &&
            !this.introScene.active &&
            !this.ikkimelScene.active &&
            !this.bossScene.active &&
            !this.endbossFight?.transition?.active &&
            this.eggCount > 0 &&
            this.canThrow
        ) {
            this.canThrow = false;
            this.eggCount--;

            let eggX = this.character.x + 75;

            if (this.character.otherDirection) {
                eggX = this.character.x - 20;
            }

            let egg = new ThrowableObject(
                eggX,
                this.character.y + 45,
                this.character.otherDirection
            );

            this.throwableObjects.push(egg);
            soundManager.play("throw");

            setTimeout(() => {
                this.canThrow = true;
            }, 300);
        }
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

        let x = 0;

        paths.forEach(path => {
            let background = new BackgroundObject(path, x);

            background.img.onload = () => {
                background.width = background.img.naturalWidth;

                this.positionBackgrounds();
            };

            this.backgroundObjects.push(background);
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

}