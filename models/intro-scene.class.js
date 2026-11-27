class IntroScene {

    world;
    started = false;
    active = false;
    finished = false;
    dialogueBox = new DialogueBox("TALAHON");

    dialogue = [
        "WAS LOS, YA WISIKH, YA NIJIS?",
        "DENKST DU ICH HAB ANGST VOR DIR?"
    ];

    constructor(world) {
        this.world = world;
    }

    checkTrigger() {
        if (this.started) return;

        if (this.world.character.x >= 200) {
            this.start();
        }
    }

    start() {
        this.started = true;
        this.active = true;

        let sound = soundManager.sounds.talahonIntro;

        if (!soundEnabled || !sound) {
            setTimeout(() => this.end(), 5000);
            return;
        }

        sound.currentTime = 0;

        sound.onended = () => {
            this.end();
        };

        sound.onerror = () => {
            this.end();
        };

        sound.play().catch(() => {
            setTimeout(() => this.end(), 5000);
        });
    }

    end() {
        this.active = false;
        this.finished = true;
    }

    draw(ctx) {
        if (!this.active) return;

        this.dialogueBox.draw(ctx, this.dialogue);
    }
}