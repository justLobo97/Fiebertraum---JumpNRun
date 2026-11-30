/**
 * Manages the appearance and rendering of dialogue boxes.
 */
class DialogueBox {

    name;

    width = 820;
    height = 115;
    bottomMargin = 20;
    lineHeight = 28;

    /**
     * Initializes the dialogue box with the speaker's name.
     */
    constructor(name) {
        this.name = name;
    }

    /**
     * Positions and draws the dialogue box, speaker name and dialogue text.
     */
    draw(ctx, dialogue) {
        ctx.save();

        let x = (ctx.canvas.width - this.width) / 2;
        let y = ctx.canvas.height - this.height - this.bottomMargin;

        this.drawBackground(ctx, x, y);
        this.drawName(ctx, x, y);
        this.drawText(ctx, dialogue, x, y);

        ctx.restore();
    }

    /**
     * Draws the dialogue box background, shadow, border and accent bar.
     */
    drawBackground(ctx, x, y) {
        ctx.fillStyle = "#080808";
        ctx.fillRect(x + 8, y + 8, this.width, this.height);

        ctx.fillStyle = "#191919";
        ctx.fillRect(x, y, this.width, this.height);

        ctx.strokeStyle = "#080808";
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, this.width, this.height);

        ctx.fillStyle = "#b83232";
        ctx.fillRect(x, y, this.width, 5);
    }

    /**
     * Draws the speaker's name inside a slightly rotated name label.
     */
    drawName(ctx, x, y) {
        ctx.save();

        ctx.translate(x + 20, y - 20);
        ctx.rotate(-0.04);

        ctx.font = "30px Bangers";

        let width = ctx.measureText(this.name).width + 40;

        ctx.fillStyle = "#b83232";
        ctx.fillRect(0, 0, width, 40);

        ctx.strokeStyle = "#080808";
        ctx.lineWidth = 4;
        ctx.strokeRect(0, 0, width, 40);

        ctx.fillStyle = "#f5f1e8";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(this.name, width / 2, 20);

        ctx.restore();
    }

    /**
     * Draws and centers multiple dialogue lines inside the dialogue box.
     */
    drawText(ctx, dialogue, x, y) {
        ctx.fillStyle = "#f5f1e8";
        ctx.font = "25px Bangers";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        let centerY = y + this.height / 2;

        let startY = centerY -
            (dialogue.length - 1) * this.lineHeight / 2;

        dialogue.forEach((line, index) => {
            ctx.fillText(
                line,
                x + this.width / 2,
                startY + index * this.lineHeight,
                this.width - 40
            );
        });
    }
}