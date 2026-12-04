export class SoundManager {
  constructor() {
    this.audioElements = new Map(); //unique key/value pairs key=soundID value=sound
    this.isPlaying = false;
    this.fade = null; // { intervalId, originalVolumes, resolve }
  }

  //Postepeno utisava sve zvuke koji sviraju do 0, pa ih pauzira i vraca im
  //originalnu jacinu, da sledeci Play krene na pravoj jacini
  fadeOutAll(durationMs = 10000) {
    this.cancelFade();

    const playing = [...this.audioElements.values()].filter((a) => !a.paused);
    if (playing.length === 0) {
      this.isPlaying = false;
      return Promise.resolve(true);
    }

    const originalVolumes = new Map(playing.map((a) => [a, a.volume]));
    const stepMs = 50;
    const start = performance.now();

    return new Promise((resolve) => {
      const intervalId = setInterval(() => {
        const progress = Math.min((performance.now() - start) / durationMs, 1);

        for (const [audio, volume] of originalVolumes) {
          audio.volume = volume * (1 - progress);
        }

        if (progress >= 1) {
          clearInterval(intervalId);
          for (const [audio, volume] of originalVolumes) {
            audio.pause();
            audio.volume = volume;
          }
          this.fade = null;
          this.isPlaying = false;
          resolve(true);
        }
      }, stepMs);

      this.fade = { intervalId, originalVolumes, resolve };
    });
  }

  //Prekida fade i vraca jacine (npr. korisnik je nesto kliknuo tokom fade-a)
  cancelFade() {
    if (!this.fade) return;

    clearInterval(this.fade.intervalId);
    for (const [audio, volume] of this.fade.originalVolumes) {
      audio.volume = volume;
    }
    const { resolve } = this.fade;
    this.fade = null;
    resolve(false); // false = fade je prekinut
  }

  //load a sound file
  laodSound(soundId, filePath) {
    try {
      const audio = new Audio();
      audio.src = filePath;
      audio.loop = true;

      //Add sound to audio elements map
      this.audioElements.set(soundId, audio);
      return true;
    } catch (error) {
      console.error(`Failed to load sound ${soundId}`);
      return false;
    }
  }

  //Play a specific sound //  play metod u HMTL audio api je async

  async playSound(soundId) {
    const audio = this.audioElements.get(soundId);
    if (audio) {
      try {
        await audio.play();
        // console.log(`Playing:${soundId}`);
        return true;
      } catch (error) {
        console.error(`Failed to play ${soundId}`, error);
      }
    }
  }
  //Pause specific sound

  pauseSound(soundId) {
    const audio = this.audioElements.get(soundId);
    if (audio && !audio.paused) {
      audio.pause();
      // console.log(`Paused: ${soundId}`);
    }
  }

  //SET volume for specific sound (0-100)

  setVolume(soundId, volume) {
    const audio = this.audioElements.get(soundId);

    if (!audio) {
      console.error(`Sound ${soundId} not found!`);
      return false;
    }
    //Ako ima zvuka,konvertujemo jacinu zvuka od 0-100 u 0-1

    audio.volume = volume / 100;
    // console.log(`Volume for ${soundId}:${volume}`);
    return true;
  }
  //Play given sounds (default: all loaded sounds)
  playAll(soundIds = [...this.audioElements.keys()]) {
    for (const soundId of soundIds) {
      const audio = this.audioElements.get(soundId);
      if (audio && audio.paused) {
        audio
          .play()
          .catch((error) => console.error(`Failed to play ${soundId}`, error));
      }
    }
    this.isPlaying = soundIds.length > 0;
  }
  //Pause all sounds
  pauseAll() {
    for (const [soundId, audio] of this.audioElements) {
      if (!audio.paused) {
        audio.pause();
      }
    }
    this.isPlaying = false;
  }
  //Stop all
  stopAll() {
    for (const [soundId, audio] of this.audioElements) {
      if (!audio.paused) {
        audio.pause();
      }
      audio.currentTime = 0; //Reset to beginning
    }
    this.isPlaying = false;
  }
}
