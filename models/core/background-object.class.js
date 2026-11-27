class BackgroundObject extends DrawableObject {

    y = 0;
    height = 540;

    constructor(imagePath, x, scaleToHeight = false) {
        super();

        this.x = x;
        this.scaleToHeight = scaleToHeight;

        this.loadImage(imagePath);
    }

    onLoaded(callback) {
        this.img.onload = () => {
            this.calculateWidth();
            callback();
        };

        if (this.img.complete && this.img.naturalWidth > 0) {
            this.calculateWidth();
            callback();
        }
    }

    calculateWidth() {
        if (this.scaleToHeight) {
            this.width = this.img.naturalWidth *
                (this.height / this.img.naturalHeight);
        } else {
            this.width = this.img.naturalWidth;
        }
    }
}