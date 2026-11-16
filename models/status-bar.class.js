class StatusBar extends DrawableObject {

    IMAGES = [
        "./assets/healthbar/health_0.png",
        "./assets/healthbar/health_20.png",
        "./assets/healthbar/health_40.png",
        "./assets/healthbar/health_60.png",
        "./assets/healthbar/health_80.png",
        "./assets/healthbar/health_100.png"
    ];

    percentage = 100;

    constructor() {
        super();
        this.loadImages(this.IMAGES);
        this.x = 0;
        this.y = 0;
        this.width = 300;
        this.height = 80;
        this.setPercentage(100);
    }

    setPercentage(percentage) {
        this.percentage = percentage;
        let path= this.IMAGES[this.resolveImageIndex()];
        this.img = this.imageCache[path];
    }

    resolveImageIndex() {
        if (this.percentage == 100) {
            return 5;
        }
        else if (this.percentage > 80) {
            return 4;
        }
        else if (this.percentage > 60) {
            return 3;
        }
        else if (this.percentage > 40) {
            return 2;
        }
        else if (this.percentage > 20) {
            return 1;
        }
        else {
            return 0;
        }
    }
}