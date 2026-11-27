class UnitFrame extends DrawableObject {

    width = 320;
    height = 76;

    constructor(name, maxEnergy, color, portraitPath, mirrored = false) {
        super();

        this.name = name;
        this.maxEnergy = maxEnergy;
        this.energy = maxEnergy;
        this.color = color;
        this.mirrored = mirrored;

        this.portrait = new Image();
        this.portrait.src = portraitPath;
    }

    setEnergy(energy) {
        this.energy = Math.max(0, Math.min(energy, this.maxEnergy));
    }

    draw(ctx) {
        ctx.save();

        ctx.translate(this.x, this.y);
        ctx.scale(0.8, 0.8);
        ctx.translate(-this.x, -this.y);

        this.drawFrame(ctx);
        this.drawName(ctx);
        this.drawHealth(ctx);
        this.drawPortrait(ctx);

        ctx.restore();
    }

    getBarX() {
        return this.mirrored ? this.x : this.x + 60;
    }

    drawFrame(ctx) {
        let x = this.getBarX();
        let y = this.y + 8;

        let gradient = ctx.createLinearGradient(x, y, x, y + 60);

        gradient.addColorStop(0, "#a39a80");
        gradient.addColorStop(0.4, "#514c42");
        gradient.addColorStop(1, "#24231f");

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, 260, 60);

        ctx.strokeStyle = "#151515";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, 260, 60);

        ctx.fillStyle = "#201e18";
        ctx.fillRect(x + 5, y + 5, 250, 20);
    }

    drawName(ctx) {
        ctx.font = "bold 16px Georgia";
        ctx.fillStyle = "#e9d8a2";
        ctx.textAlign = "left";

        ctx.fillText(
            this.name,
            this.getBarX() + 12,
            this.y + 28
        );
    }

    drawHealth(ctx) {
        let x = this.getBarX() + 5;
        let y = this.y + 37;
        let width = 250;
        let height = 25;

        let percentage = this.energy / this.maxEnergy;
        let displayEnergy = Math.round(percentage * 100);
        let healthText = displayEnergy + " / 100";

        ctx.fillStyle = "#151515";
        ctx.fillRect(x, y, width, height);

        let gradient = ctx.createLinearGradient(x, y, x, y + height);

        if (this.color === "green") {
            gradient.addColorStop(0, "#54c72a");
            gradient.addColorStop(0.5, "#247e12");
            gradient.addColorStop(1, "#124508");
        } else {
            gradient.addColorStop(0, "#e04438");
            gradient.addColorStop(0.5, "#a21c16");
            gradient.addColorStop(1, "#5c0d08");
        }

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, width * percentage, height);

        ctx.strokeStyle = "#080808";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, width, height);

        ctx.font = "bold 14px Arial";
        ctx.textAlign = "center";

        ctx.strokeStyle = "black";
        ctx.lineWidth = 3;
        ctx.strokeText(healthText, x + width / 2, y + 18);

        ctx.fillStyle = "white";
        ctx.fillText(healthText, x + width / 2, y + 18);
    }

    drawPortrait(ctx) {
        let x = this.mirrored ? this.x + 290 : this.x + 30;
        let y = this.y + 38;

        // Äußerer Rahmen
        ctx.beginPath();
        ctx.arc(x, y, 37, 0, Math.PI * 2);
        ctx.fillStyle = "#171717";
        ctx.fill();

        // Metallischer Rahmen
        ctx.beginPath();
        ctx.arc(x, y, 34, 0, Math.PI * 2);
        ctx.fillStyle = "#a39a80";
        ctx.fill();

        // Rundes Porträt
        ctx.save();

        ctx.beginPath();
        ctx.arc(x, y, 29, 0, Math.PI * 2);
        ctx.clip();

        ctx.fillStyle = "#29251e";
        ctx.fillRect(x - 29, y - 29, 58, 58);

        if (this.portrait.complete && this.portrait.naturalWidth > 0) {
            ctx.drawImage(this.portrait, x - 29, y - 29, 58, 58);
        }

        ctx.restore();
    }
}