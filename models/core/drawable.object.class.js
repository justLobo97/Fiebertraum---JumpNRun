/**
 * Base class for all drawable game objects.
 */
class DrawableObject {

    x = 50;
    y = 350;
    height = 120;
    width = 120;

    img;
    imageCache = {};
    currentImage = 0;

    offset = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    };

    /**
     * Loads an image for the game object.
     */
    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    /**
     * Loads multiple images and stores them in the image cache.
     */
    loadImages(paths) {
        paths.forEach(path => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    /**
     * Draws the game object on the canvas.
     */
    draw(ctx) {
        if (!this.img || !this.img.complete) return;
        if (this.img.naturalWidth === 0) return;

        ctx.drawImage(
            this.img,
            this.x,
            this.y,
            this.width,
            this.height
        );
    }
}