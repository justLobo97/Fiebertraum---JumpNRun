/**
 * Manages all game sounds, music, speech and audio settings.
 */
class SoundManager {

    masterVolume = 0.7;

    sounds = {

        throw: new Audio("./audio/throw.mp3"),
        eggHit: new Audio("./audio/egghit.mp3"),
        running: new Audio("./audio/running.mp3"),
        jump: new Audio("./audio/jump.mp3"),
        landing: new Audio("./audio/landing.mp3"),
        schnitzelCollect: new Audio("./audio/schnitzelcollect.mp3"),
        eggCollect: new Audio("./audio/eggcollect.mp3"),

        backgroundMusic: new Audio("./audio/beat.mp3"),
        ikkimelBoss: new Audio("./audio/ikkimel-song.mp3"),
        endbossMusic: new Audio("./audio/endboss-music.mp3"),
        rain: new Audio("./audio/rain.mp3"),
        gameOver: new Audio("./audio/gameOver.mp3"),

        swoosh: new Audio("./audio/swoosh.mp3"),
        explosion: new Audio("./audio/explosion.mp3"),
        rockFalling: new Audio("./audio/rockfalling.mp3"),
        bossThrow: new Audio("./audio/boss-throw.mp3"),

        speech: new Audio("./audio/merz.mp3"),
        talahonIntro: new Audio("./audio/talahon-intro.mp3"),
        ikkimelSpeech: new Audio("./audio/ikkimel-speech.mp3"),
        merzIntroStart: new Audio("./audio/merz-intro-start.mp3"),
        merzIntroEnd: new Audio("./audio/merz-intro-end.mp3"),
        merzPhaseTwo: new Audio("./audio/merzPhaseTwo.mp3"),
        merzRageStart: new Audio("./audio/merzRage.mp3"),
        merzFinal: new Audio("./audio/merzFinal.mp3"),
        trumpFinal: new Audio("./audio/trump.mp3"),
        aliceFinal: new Audio("./audio/aliceFinal.mp3"),

        talahon1Dead: new Audio("./audio/talahon1dead.mp3"),
        talahon2Dead: new Audio("./audio/talahon2dead.mp3"),
        linkeDead: new Audio("./audio/linkedead.mp3"),
        linke2Dead: new Audio("./audio/linke2dead.mp3")
    };

    /**
     * Initializes the volume settings for all sounds.
     */
    constructor() {
        Object.values(this.sounds).forEach(sound => {
            sound.volume = this.masterVolume;
        });

        this.sounds.backgroundMusic.volume = 0.4;
        this.sounds.merzPhaseTwo.volume = 1.0;
    }

    /**
     * Plays a sound from the beginning.
     */
    play(soundName) {
        let sound = this.sounds[soundName];

        if (!sound) return;

        sound.currentTime = 0;
        sound.play().catch(() => { });
    }

    /**
     * Plays a sound continuously in a loop.
     */
    playLoop(soundName) {
        let sound = this.sounds[soundName];

        if (!sound || !sound.paused) return;

        sound.loop = true;
        sound.play().catch(() => { });
    }

    /**
     * Pauses the specified sound.
     */
    pause(soundName) {
        let sound = this.sounds[soundName];

        if (!sound) return;

        sound.pause();
    }

    /**
     * Stops the specified sound and resets its playback position.
     */
    stop(soundName) {
        let sound = this.sounds[soundName];

        if (!sound) return;

        sound.pause();
        sound.currentTime = 0;
    }

    /**
     * Plays speech and executes a callback when playback finishes,
     * using a fallback timer if playback cannot start.
     */
    playSpeech(soundName, onFinished, fallbackTime, volume) {
        let sound = this.sounds[soundName];
        let finished = false;

        /**
         * Ensures the completion callback is executed only once.
         */
        function finish() {
            if (finished) return;

            finished = true;
            onFinished();
        }

        if (!sound) {
            setTimeout(finish, fallbackTime);
            return;
        }

        if (volume !== undefined) {
            sound.volume = volume;
        }

        sound.loop = false;
        sound.currentTime = 0;
        sound.onended = finish;
        sound.onerror = finish;

        sound.play().catch(() => setTimeout(finish, fallbackTime));
    }

    /**
     * Mutes or unmutes all game sounds.
     */
    setMuted(muted) {
        Object.values(this.sounds).forEach(sound => {
            sound.muted = muted;
        });
    }
}