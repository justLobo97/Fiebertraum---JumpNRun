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
        this.draw();
        this.setWorld();
        this.run();
    }

    setWorld() {
        this.character.world = this;
    }

    showGameOver() {
        this.backgroundMusic.pause();
        document.getElementById("game-over").classList.remove("hidden");
    }

    run() {
        setInterval(() => {
            if (!this.gameOver && !this.character.isDead()) {
                this.checkCollisions();
            }

            if (this.character.isDead() && !this.gameOver) {
                this.gameOver = true;

                setTimeout(() => {
                    this.showGameOver();
                }, 600);
            }
        }, 1000 / 60);
    }

    checkThrowObjects() {
        if (this.keyboard.D && !this.character.isDead()) {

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
        }
    }

    removeEgg(egg) {
        let index = this.throwableObjects.indexOf(egg);

        if (index !== -1) {
            this.throwableObjects.splice(index, 1);
        }
    }


    checkCollisions() {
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

        this.ctx.translate(-this.camera_x, 0);
        //space for fixed objects
        this.addTopMap(this.statusBar);
        this.ctx.translate(this.camera_x, 0);

        this.addTopMap(this.character);
        this.addObjectsToMap(this.enemies);
        this.addObjectsToMap(this.throwableObjects);

        this.ctx.translate(-this.camera_x, 0);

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

        mo.draw(this.ctx);
        mo.drawFrame(this.ctx);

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
}