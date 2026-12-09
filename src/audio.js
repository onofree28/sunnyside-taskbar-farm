class CozyAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  playTone(freq, duration, type = 'sine', volume = 0.05, slideTo = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playWater() {
    this.playTone(460, 0.09, 'sine', 0.04, 680);
  }

  playPlant() {
    this.playTone(280, 0.08, 'triangle', 0.045, 390);
  }

  playHarvest() {
    this.playTone(523.25, 0.09, 'sine', 0.045, 659.25);
    setTimeout(() => this.playTone(783.99, 0.11, 'sine', 0.04, 880), 55);
  }

  playCoin() {
    this.playTone(880, 0.08, 'sine', 0.035, 1174.66);
  }

  playPet() {
    this.playTone(587.33, 0.1, 'triangle', 0.04, 783.99);
  }

  playUpgrade() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.12, 'triangle', 0.04), idx * 55);
    });
  }

  playGoblinAlert() {
    this.playTone(340, 0.12, 'square', 0.025, 240);
  }

  playGoblinBonk() {
    this.playTone(420, 0.07, 'triangle', 0.05, 720);
    setTimeout(() => this.playTone(620, 0.1, 'sine', 0.045, 920), 45);
  }

  playSplash() {
    this.playTone(340, 0.08, 'sine', 0.035, 580);
    setTimeout(() => this.playTone(540, 0.09, 'sine', 0.03, 760), 60);
  }

  playGolden() {
    const notes = [659.25, 880, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.11, 'sine', 0.038), idx * 45);
    });
  }

  playQuestComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.14, 'triangle', 0.042), idx * 65);
    });
  }

  playPomodoroBell() {
    this.playTone(783.99, 0.35, 'sine', 0.05, 780);
    setTimeout(() => this.playTone(1046.5, 0.45, 'sine', 0.045, 1040), 180);
  }

  playSwordHit() {
    this.playTone(260, 0.06, 'sawtooth', 0.032, 140);
  }

  playBossAlert() {
    this.playTone(196, 0.18, 'sawtooth', 0.035, 146.8);
    setTimeout(() => this.playTone(146.8, 0.24, 'sawtooth', 0.035, 110), 140);
  }

  playWeedPull() {
    this.playTone(320, 0.07, 'triangle', 0.04, 480);
  }

  playStarWish() {
    const notes = [880, 1174.66, 1567.98];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.16, 'sine', 0.036, n * 1.04), idx * 55);
    });
  }

  playMerchantBell() {
    this.playTone(659.25, 0.12, 'triangle', 0.045, 783.99);
    setTimeout(() => this.playTone(987.77, 0.18, 'sine', 0.04), 90);
  }
}

export const audio = new CozyAudio();
