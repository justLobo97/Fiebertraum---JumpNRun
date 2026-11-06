class BackgroundObject extends MovableObject {

    constructor(imagePath, x) {
        super().loadImage(imagePath);

        this.x = x;
        this.y = 0;
        this.height = 540;

        this.img.onload = () => {
            this.width = this.img.naturalWidth *
                (this.height / this.img.naturalHeight);
        };
    }
}