class IntroScene extends Scene {

    triggerX = 200;
    fallbackTime = 5000;

    dialogue = [
        "WAS LOS, YA WISIKH, YA NIJIS?",
        "DENKST DU ICH HAB ANGST VOR DIR?"
    ];

    constructor(world) {
        super(world, "TALAHON");
    }

    checkTrigger() {
        if (this.started) return;

        if (this.world.character.x >= this.triggerX) {
            this.start();
        }
    }

    start() {
        super.start();

        soundManager.playSpeech(
            "talahonIntro",
            () => this.end(),
            this.fallbackTime
        );
    }
}