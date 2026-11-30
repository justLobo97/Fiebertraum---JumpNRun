/**
 * Manages the health bar, name and portrait of a character or boss.
 */
class UnitFrame extends DrawableObject {

    name;
    maxEnergy;
    energy;
    color;
    mirrored;
    portrait;

    width = 320;
    height = 76;
    scale = 0.8;

    barWidth = 250;
    barHeight = 25;

    /**
     * Initializes the unit frame and loads the character portrait.
     */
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

    /**
     * Updates the energy value within the allowed health range.
     */
    setEnergy(energy) {
        this.energy = Math.max(0, Math.min(energy, this.maxEnergy));
    }

    /**
     * Scales and draws the complete unit frame.
     */
    draw(ctx) {
        ctx.save();

        ctx.translate(this.x, this.y);
        ctx.scale(this.scale, this.scale);
        ctx.translate(-this.x, -this.y);

        this.drawFrame(ctx);
        this.drawName(ctx);
        this.drawHealth(ctx);
        this.drawPortrait(ctx);

        ctx.restore();
    }

    /**
     * Draws the frame background, gradient and border.
     */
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
        ctx.fillRect(x + 5, y + 5, this.barWidth, 20);
    }

    /**
     * Draws the character's name inside the unit frame.
     */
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

    /**
     * Calculates the health percentage and draws all health bar elements.
     */
    drawHealth(ctx) {
        let x = this.getBarX() + 5;
        let y = this.y + 37;
        let percentage = this.energy / this.maxEnergy;

        this.drawHealthBackground(ctx, x, y);
        this.drawHealthFill(ctx, x, y, percentage);
        this.drawHealthBorder(ctx, x, y);
        this.drawHealthText(ctx, x, y, percentage);
    }

    /**
     * Draws the empty health bar background.
     */
    drawHealthBackground(ctx, x, y) {
        ctx.fillStyle = "#151515";
        ctx.fillRect(x, y, this.barWidth, this.barHeight);
    }

    /**
     * Fills the health bar according to the current health percentage.
     */
    drawHealthFill(ctx, x, y, percentage) {
        ctx.fillStyle = this.createHealthGradient(ctx, x, y);

        ctx.fillRect(
            x,
            y,
            this.barWidth * percentage,
            this.barHeight
        );
    }

    /**
     * Draws the border around the health bar.
     */
    drawHealthBorder(ctx, x, y) {
        ctx.strokeStyle = "#080808";
        ctx.lineWidth = 2;

        ctx.strokeRect(x, y, this.barWidth, this.barHeight);
    }

    /**
     * Displays the current health as a normalized value out of 100.
     */
    drawHealthText(ctx, x, y, percentage) {
        let displayEnergy = Math.round(percentage * 100);
        let healthText = displayEnergy + " / 100";
        let centerX = x + this.barWidth / 2;

        ctx.font = "bold 14px Arial";
        ctx.textAlign = "center";

        ctx.strokeStyle = "black";
        ctx.lineWidth = 3;
        ctx.strokeText(healthText, centerX, y + 18);

        ctx.fillStyle = "white";
        ctx.fillText(healthText, centerX, y + 18);
    }

    /**
     * Creates a green or red gradient for the health bar.
     */
    createHealthGradient(ctx, x, y) {
        let gradient = ctx.createLinearGradient(
            x, y, x, y + this.barHeight
        );

        if (this.color === "green") {
            gradient.addColorStop(0, "#54c72a");
            gradient.addColorStop(0.5, "#247e12");
            gradient.addColorStop(1, "#124508");
        } else {
            gradient.addColorStop(0, "#e04438");
            gradient.addColorStop(0.5, "#a21c16");
            gradient.addColorStop(1, "#5c0d08");
        }

        return gradient;
    }

    /**
     * Positions and draws the character portrait with its circular frame.
     */
    drawPortrait(ctx) {
        let x = this.mirrored ? this.x + 290 : this.x + 30;
        let y = this.y + 38;

        this.drawCircle(ctx, x, y, 37, "#171717");
        this.drawCircle(ctx, x, y, 34, "#a39a80");

        this.drawPortraitImage(ctx, x, y);
    }

    /**
     * Draws the portrait image inside a circular clipping area.
     */
    drawPortraitImage(ctx, x, y) {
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

    /**
     * Returns the horizontal bar position based on the frame orientation.
     */
    getBarX() {
        return this.mirrored ? this.x : this.x + 60;
    }

    /**
     * Draws a filled circle with the specified position, radius and color.
     */
    drawCircle(ctx, x, y, radius, color) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    }
}