/* ============================================================================
   CHRONICLES OF PERSUASION V2 — Real Archival HTML5 Audio Engine
   Plays authentic recorded Wikimedia Commons .ogg files from assets/audio/.
   Zero cheesy oscillator beeps. Supports play/pause, seek, mute, volume.
   ============================================================================ */

(function () {
  class ArchivalAudioEngine {
    constructor() {
      this.audio = new Audio();
      this.audio.preload = "metadata";
      this.currentEraId = null;
      this.isPlaying = false;
      this.muted = false;
      this.volume = 0.8;
      this.currentTime = 0;
      this.duration = 0;
      this.error = null;
      this.onStateChange = null;
      this._srcMap = {};

      if (window.MEDIA_DATA && Array.isArray(window.MEDIA_DATA.eras)) {
        window.MEDIA_DATA.eras.forEach((e) => {
          this._srcMap[e.id] = e.audio.src;
        });
      }

      this.audio.volume = this.volume;

      this.audio.addEventListener("loadedmetadata", () => {
        this.duration = Number.isFinite(this.audio.duration) ? this.audio.duration : 0;
        this._emit();
      });

      this.audio.addEventListener("timeupdate", () => {
        this.currentTime = this.audio.currentTime || 0;
        this.duration = Number.isFinite(this.audio.duration) ? this.audio.duration : this.duration;
        this._emit();
      });

      this.audio.addEventListener("play", () => {
        this.isPlaying = true;
        this.error = null;
        this._emit();
      });

      this.audio.addEventListener("pause", () => {
        this.isPlaying = false;
        this._emit();
      });

      this.audio.addEventListener("ended", () => {
        this.isPlaying = false;
        this.currentTime = 0;
        this.audio.currentTime = 0;
        this._emit();
      });

      this.audio.addEventListener("error", () => {
        this.isPlaying = false;
        this.error = "Audio unavailable in this browser format.";
        this._emit();
      });
    }

    _emit() {
      if (typeof this.onStateChange === "function") {
        this.onStateChange({
          currentEraId: this.currentEraId,
          isPlaying: this.isPlaying,
          muted: this.muted,
          volume: this.volume,
          currentTime: this.currentTime,
          duration: this.duration,
          error: this.error
        });
      }
    }

    loadEra(eraId) {
      const id = Number(eraId);
      const src = this._srcMap[id];
      if (!src) return;
      if (this.currentEraId !== id) {
        this.audio.pause();
        this.isPlaying = false;
        this.currentTime = 0;
        this.duration = 0;
        this.error = null;
        this.currentEraId = id;
        this.audio.src = src;
        this.audio.load();
        this._emit();
      }
    }

    playEra(eraId) {
      const id = Number(eraId);
      if (this.muted) {
        this.muted = false;
        this.audio.muted = false;
      }
      if (this.currentEraId !== id) {
        this.loadEra(id);
      }
      const p = this.audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          this.isPlaying = false;
          this.error = "Click Play to start archival audio.";
          this._emit();
        });
      }
    }

    togglePlay(eraId) {
      const id = Number(eraId);
      if (this.currentEraId === id && this.isPlaying) {
        this.audio.pause();
      } else {
        this.playEra(id);
      }
    }

    stop() {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.currentTime = 0;
      this.isPlaying = false;
      this._emit();
    }

    seek(ratio) {
      const clamped = Math.max(0, Math.min(1, Number(ratio)));
      if (Number.isFinite(this.audio.duration) && this.audio.duration > 0) {
        this.audio.currentTime = clamped * this.audio.duration;
        this.currentTime = this.audio.currentTime;
        this._emit();
      }
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, Number(val)));
      this.audio.volume = this.volume;
      this._emit();
    }

    setMuted(flag) {
      this.muted = !!flag;
      this.audio.muted = this.muted;
      if (this.muted && this.isPlaying) {
        this.audio.pause();
      }
      this._emit();
    }
  }

  window.MediaAudioEngine = new ArchivalAudioEngine();
})();
