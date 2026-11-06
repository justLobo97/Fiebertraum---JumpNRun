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

    constructor(canvas) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;

        this.loadBackgrounds();
        this.draw();
    }


    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.save();

        this.ctx.translate(this.camera_x, 0);


        this.addObjectsToMap(this.backgroundObjects);


        this.addObjectsToMap(this.enemies);
        this.addTopMap(this.character);

        this.ctx.restore();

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
        this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);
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
                background.width = background.img.naturalWidth *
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
    }
}