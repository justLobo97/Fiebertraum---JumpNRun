/**
 * Represents a background image in the game world.
 */
class BackgroundObject extends DrawableObject {

    y = 0;
    height = 540;

    /**
     * Initializes the background object and loads its image.
     */
    constructor(imagePath, x, scaleToHeight = false) {
        super();

        this.x = x;
        this.scaleToHeight = scaleToHeight;

        this.loadImage(imagePath);
    }

    /**
     * Calculates the image width and executes the callback once the image is loaded.
     */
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

    /**
     * Calculates the background width based on the image size and scaling settings.
     */
    calculateWidth() {
        if (this.scaleToHeight) {
            this.width = this.img.naturalWidth *
                (this.height / this.img.naturalHeight);
        } else {
            this.width = this.img.naturalWidth;
        }
    }
}