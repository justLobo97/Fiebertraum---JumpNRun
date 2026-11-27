class World {

    character = new Character();
    enemies = [
        new Talahon1(),
        new Talahon2(),
        new Linke(),
        new Linke2(),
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
    wasInAir = false;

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

        this.draw();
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
                this.checkCollisions();
                this.checkEggCollection();
                this.checkSchnitzelCollection();
                this.checkEggHits();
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

    drawEggCounter() {
        let x = this.canvas.width / 2 - 55;
        let y = 32;

        // Ei-Symbol
        this.ctx.font = "30px Arial";
        this.ctx.fillText("🥚", x + 12, y + 30);

        // Eieranzahl
        this.ctx.fillStyle = "white";
        this.ctx.font = "bold 28px monospace";
        this.ctx.fillText("× " + this.eggCount, x + 55, y + 30);
    }

    removeEgg(egg) {
        let index = this.throwableObjects.indexOf(egg);

        if (index !== -1) {
            this.throwableObjects.splice(index, 1);
        }
    }


    checkCollisions() {
        if (this.endbossFight?.transition?.active) return;

        this.enemies.forEach((enemy) => {

            if (enemy.isDead()) {
                return;
            }

            if (this.character.isColliding(enemy)) {

                let characterFeet = this.character.y
                    + this.character.height
                    - this.character.offset.bottom;

                let enemyHead = enemy.y + enemy.offset.top;

                if (
                    (
                        enemy instanceof Talahon1 ||
                        enemy instanceof Talahon2 ||
                        enemy instanceof Linke ||
                        enemy instanceof Linke2
                    ) &&
                    this.character.speedY < 0 &&
                    characterFeet < enemyHead + 50
                ) {
                    enemy.energy = 0;
                    this.character.speedY = 12;
                } else {
                    this.character.hit();
                    this.statusBar.setPercentage(this.character.energy);
                }
            }
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);


        this.addObjectsToMap(this.backgroundObjects);


        this.addObjectsToMap(this.enemies);
        this.addObjectsToMap(this.eggs.filter(egg => !egg.collected));
        this.addObjectsToMap(
            this.schnitzels.filter(schnitzel => !schnitzel.collected));
        this.addObjectsToMap(this.throwableObjects);
        this.addObjectsToMap(this.endbossFight.projectiles);


        this.addTopMap(this.character);


        this.ctx.translate(-this.camera_x, 0);
        this.endbossFight.draw(this.ctx);


        this.addTopMap(this.statusBar);
        this.drawEggCounter();

        this.introScene.draw(this.ctx);
        this.ikkimelScene.draw(this.ctx);
        this.bossScene.draw(this.ctx);

        let self = this;

        requestAnimationFrame(function () {
            self.draw();
        });
    }

    addObjectsToMap(objects) {
        objects.forEach(o => {
            this.addTopMap(o);
        });
    }

    addTopMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }

        if (mo instanceof CollectableEgg) {
            this.ctx.shadowColor = "#FFD700";
            this.ctx.shadowBlur = 25;
        }

        mo.draw(this.ctx);

        this.ctx.shadowBlur = 0;

        if (mo.otherDirection) {
            this.flipImageBack(mo);
        }
    }

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }

    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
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
                background.width = background.img.naturalWidth - 0 *
                    (background.height / background.img.naturalHeight);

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

    checkEggCollection() {
        this.eggs.forEach((egg) => {

            if (egg.collected) return;

            if (this.character.isColliding(egg)) {
                this.eggCount++;
                soundManager.play("eggCollect");
                egg.collected = true;

                if (egg.respawnsLeft > 0) {
                    egg.respawnsLeft--;

                    setTimeout(() => {
                        egg.collected = false;
                    }, 15000);
                }
            }
        });
    }

    checkEggHits() {
        this.throwableObjects.forEach((egg) => {

            this.enemies.forEach((enemy) => {

                if (enemy.eggDamageable && !enemy.isDead()) {

                    if (egg.isColliding(enemy) && !egg.hasHit) {
                        egg.hasHit = true;
                        enemy.takeEggHit();
                        soundManager.play("eggHit");
                        this.removeEgg(egg);
                    }
                }
            });
        });
    }

    checkSchnitzelCollection() {
        this.schnitzels.forEach(schnitzel => {

            if (schnitzel.collected) return;

            if (this.character.isColliding(schnitzel)) {
                schnitzel.collected = true;

                this.character.energy = 100;
                soundManager.play("schnitzelCollect");
                this.statusBar.setPercentage(100);
            }
        });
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