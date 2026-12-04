export class SoundManager {
  constructor() {
    this.audioElements = new Map();
    this.isPlaying = false;
    this.fade = null; // { intervalId, originalVolumes, resolve }
  }

  // Gradually lower all playing sounds to 0, then pause them and restore
  // their original volumes so the next play starts at the right level.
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

  // Stop a running fade and restore volumes (e.g. user interacted mid-fade)
  cancelFade() {
    if (!this.fade) return;

    clearInterval(this.fade.intervalId);
    for (const [audio, volume] of this.fade.originalVolumes) {
      audio.volume = volume;
    }
    const { resolve } = this.fade;
    this.fade = null;
    resolve(false); // false = fade was cancelled
  }

  // Load a sound file
  loadSound(soundId, filePath) {
    try {
      const audio = new Audio();
      audio.src = filePath;
      audio.loop = true;
      audio.preload = 'metadata';

      // Add sound to audio elements map
      this.audioElements.set(soundId, audio);
      return true;
    } catch (error) {
      console.error(`Failed to load sound ${soundId}`);
      return false;
    }
  }

  // Play a specific sound
  async playSound(soundId) {
    const audio = this.audioElements.get(soundId);

    if (audio) {
      try {
        await audio.play();
        return true;
      } catch (error) {
        console.error(`Failed to play ${soundId}`, error);
        return false;
      }
    }
  }

  // Pause a sepecific sound
  pauseSound(soundId) {
    const audio = this.audioElements.get(soundId);

    if (audio && !audio.paused) {
      audio.pause();
    }
  }

  // Set volume for a specific sound (0-100)
  setVolume(soundId, volume) {
    const audio = this.audioElements.get(soundId);

    if (!audio) {
      console.error(`Sound ${soundId} not found`);
      return false;
    }

    // Convert 0-100. to 0-1
    audio.volume = volume / 100;
    return true;
  }

  // Play the given sounds (defaults to every loaded sound)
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

  // Pause all sounds
  pauseAll() {
    for (const [soundId, audio] of this.audioElements) {
      if (!audio.paused) {
        audio.pause();
      }
    }
    this.isPlaying = false;
  }

  // Stop all sounds
  stopAll() {
    for (const [soundId, audio] of this.audioElements) {
      if (!audio.paused) {
        audio.pause();
      }
      audio.currentTime = 0; // Reset to beginning
    }
    this.isPlaying = false;
  }
}
