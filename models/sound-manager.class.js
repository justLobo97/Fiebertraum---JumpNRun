class SoundManager {

    sounds = {
        throw: new Audio("./audio/throw.mp3"),
        eggHit: new Audio("./audio/egghit.mp3"),
        running: new Audio("./audio/running.mp3"),
        speech: new Audio("./audio/merz.mp3"),
        talahonIntro: new Audio("./audio/talahon-intro.mp3"),
        jump: new Audio("./audio/jump.mp3"),
        landing: new Audio("./audio/landing.mp3"),
        ikkimelBoss: new Audio("./audio/ikkimel-song.mp3"),
        ikkimelSpeech: new Audio("./audio/ikkimel-speech.mp3"),
        swoosh: new Audio("./audio/swoosh.mp3"),
        endbossMusic: new Audio("./audio/endboss-music.mp3"),
        rain: new Audio("./audio/rain.mp3"),
        explosion: new Audio("./audio/explosion.mp3"),
        rockFalling: new Audio("./audio/rockfalling.mp3"),
        bossThrow: new Audio("./audio/boss-throw.mp3"),
        schnitzelCollect: new Audio("./audio/schnitzelcollect.mp3"),
        eggCollect: new Audio("./audio/eggcollect.mp3"),

        talahon1Dead: new Audio("./audio/talahon1dead.mp3"),
        talahon2Dead: new Audio("./audio/talahon2dead.mp3"),
        linkeDead: new Audio("./audio/linkedead.mp3"),
        linke2Dead: new Audio("./audio/linke2dead.mp3"),
        ikkimelDead: new Audio("./audio/ikkimeldead.mp3"),
        friedrichDead: new Audio("./audio/friedrichdead.mp3"),
        aliceDead: new Audio("./audio/alicedead.mp3")
    };

    masterVolume = 0.7;

    constructor() {
        Object.values(this.sounds).forEach(sound => {
            sound.volume = this.masterVolume;
        });
    }

    play(soundName) {
        let sound = this.sounds[soundName];

        if (!sound || !soundEnabled) return;

        sound.currentTime = 0;
        sound.play().catch(() => { });
    }

    playLoop(soundName) {
        let sound = this.sounds[soundName];

        if (!sound || !soundEnabled || !sound.paused) return;

        sound.loop = true;
        sound.play().catch(() => { });
    }

    stop(soundName) {
        let sound = this.sounds[soundName];

        if (!sound || sound.paused) return;

        sound.pause();
        sound.currentTime = 0;
    }
}