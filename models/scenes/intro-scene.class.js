/**
 * Manages the introductory dialogue scene at the beginning of the game.
 */
class IntroScene extends Scene {

    triggerX = 200;
    fallbackTime = 5000;

    dialogue = [
        "WAS LOS, YA WISIKH, YA NIJIS?",
        "DENKST DU ICH HAB ANGST VOR DIR?"
    ];

    /**
     * Initializes the intro scene with Talahon as the speaker.
     */
    constructor(world) {
        super(world, "TALAHON");
    }

    /**
     * Starts the intro scene when the character reaches the trigger position.
     */
    checkTrigger() {
        if (this.started) return;

        if (this.world.character.x >= this.triggerX) {
            this.start();
        }
    }

    /**
     * Starts the scene, plays the speech and ends the scene when it finishes.
     */
    start() {
        super.start();

        soundManager.playSpeech(
            "talahonIntro",
            () => this.end(),
            this.fallbackTime
        );
    }
}