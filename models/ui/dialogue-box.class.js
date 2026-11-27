class DialogueBox {

    name;

    constructor(name) {
        this.name = name;
    }

    draw(ctx, dialogue) {
        ctx.save();

        let width = 820;
        let height = 115;
        let x = (ctx.canvas.width - width) / 2;
        let y = ctx.canvas.height - height - 20;

        this.drawBackground(ctx, x, y, width, height);
        this.drawName(ctx, x, y);
        this.drawText(ctx, dialogue, x, y, width);

        ctx.restore();
    }

    drawBackground(ctx, x, y, width, height) {
        ctx.fillStyle = "#080808";
        ctx.fillRect(x + 8, y + 8, width, height);

        ctx.fillStyle = "#191919";
        ctx.fillRect(x, y, width, height);

        ctx.strokeStyle = "#080808";
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, width, height);

        ctx.fillStyle = "#b83232";
        ctx.fillRect(x, y, width, 5);
    }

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

    drawText(ctx, dialogue, x, y, width) {
        ctx.fillStyle = "#f5f1e8";
        ctx.font = "25px Bangers";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        let height = 115;
        let lineHeight = 28;
        let centerY = y + height / 2;

        let startY = centerY -
            (dialogue.length - 1) * lineHeight / 2;

        dialogue.forEach((line, index) => {
            ctx.fillText(
                line,
                x + width / 2,
                startY + index * lineHeight,
                width - 40
            );
        });
    }
}