class DrawableObject {
    img;
    imageCache = {};
    currentImage = 0;
    x = 50;
    y = 350;
    height = 120;
    width = 120;

    offset = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    };


    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }

    loadImages(array) {
        array.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    drawFrame(ctx) {
        if (
            this instanceof Character ||
            this instanceof Talahon1 ||
            this instanceof Talahon2 ||
            this instanceof Linke ||
            this instanceof Linke2 ||
            this instanceof Ikkimel ||
            this instanceof Friedrich
        ) {
            ctx.beginPath();
            ctx.lineWidth = 2;
            ctx.strokeStyle = "red";

            ctx.rect(
                this.x + this.offset.left,
                this.y + this.offset.top,
                this.width - this.offset.left - this.offset.right,
                this.height - this.offset.top - this.offset.bottom
            );

            ctx.stroke();
        }
    }

}