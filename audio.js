/* ============================================================================
   CHRONICLES OF PERSUASION — Procedural Web Audio API Nostalgia Sound Engine
   Zero external MP3s required (works 100% offline / file://).
   Lazily unlocks on first user gesture; routes through Compressor + Analyser.
   ============================================================================ */

(function () {
  class MediaAudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.compressor = null;
      this.analyser = null;
      this.volume = 0.72;
      this.muted = false;
      this.activeNodes = new Set();
      this.ambientNodes = [];
      this.ambientEraId = null;
      this.isPlayingSignature = false;
      this.signatureTimer = null;
      this.onStateChange = null;
      this._noiseBuffer = null;
    }

    init() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();

        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.18, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);

        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 256;
        this.analyser.smoothingTimeConstant = 0.78;

        this.compressor.connect(this.masterGain);
        this.masterGain.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);

        this._noiseBuffer = this._createNoiseBuffer(2.5);
      }

      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    _createNoiseBuffer(seconds) {
      const length = Math.floor(this.ctx.sampleRate * seconds);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }

    _track(node) {
      this.activeNodes.add(node);
      if ("onended" in node) {
        node.onended = () => {
          this.activeNodes.delete(node);
          try { node.disconnect(); } catch (e) {}
        };
      }
      return node;
    }

    _stopSignatureNodes() {
      if (this.signatureTimer) {
        clearTimeout(this.signatureTimer);
        this.signatureTimer = null;
      }
      this.activeNodes.forEach((node) => {
        try {
          if (typeof node.stop === "function") node.stop();
        } catch (e) {}
        try { node.disconnect(); } catch (e) {}
      });
      this.activeNodes.clear();
      this.isPlayingSignature = false;
      this._emitState();
    }

    stopAmbient() {
      this.ambientNodes.forEach((n) => {
        try {
          if (typeof n.stop === "function") n.stop();
        } catch (e) {}
        try { n.disconnect(); } catch (e) {}
      });
      this.ambientNodes = [];
      this.ambientEraId = null;
      this._emitState();
    }

    stopAll() {
      this._stopSignatureNodes();
      this.stopAmbient();
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, Number(val)));
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
      }
      this._emitState();
    }

    setMuted(flag) {
      this.muted = !!flag;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
      }
      if (this.muted) {
        this._stopSignatureNodes();
        this.stopAmbient();
      }
      this._emitState();
    }

    getWaveformData(targetArray) {
      if (!this.analyser) return false;
      this.analyser.getByteTimeDomainData(targetArray);
      return true;
    }

    _emitState() {
      if (typeof this.onStateChange === "function") {
        this.onStateChange({
          muted: this.muted,
          volume: this.volume,
          isPlayingSignature: this.isPlayingSignature,
          ambientEraId: this.ambientEraId
        });
      }
    }

    /* ----------------------------------------------------------------------
       Helper Voice Builders (All click-free, auto-disconnecting)
       ---------------------------------------------------------------------- */
    _playTone({ freq, endFreq = null, type = "sine", start, dur, gain = 0.2, attack = 0.006, filterFreq = null, filterQ = 1 }) {
      const ctx = this.ctx;
      const osc = this._track(ctx.createOscillator());
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + dur);
      }

      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(gain, start + attack);
      env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      if (filterFreq) {
        const flt = ctx.createBiquadFilter();
        flt.type = "bandpass";
        flt.frequency.setValueAtTime(filterFreq, start);
        flt.Q.setValueAtTime(filterQ, start);
        osc.connect(flt);
        flt.connect(env);
      } else {
        osc.connect(env);
      }

      env.connect(this.compressor);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    }

    _playNoiseBurst({ start, dur, gain = 0.15, filterType = "bandpass", freq = 1400, endFreq = null, Q = 1.5, attack = 0.005 }) {
      const ctx = this.ctx;
      const src = this._track(ctx.createBufferSource());
      src.buffer = this._noiseBuffer;

      const flt = ctx.createBiquadFilter();
      flt.type = filterType;
      flt.frequency.setValueAtTime(freq, start);
      if (endFreq !== null) {
        flt.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + dur);
      }
      flt.Q.setValueAtTime(Q, start);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(gain, start + attack);
      env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      src.connect(flt);
      flt.connect(env);
      env.connect(this.compressor);
      src.start(start, Math.random() * 0.5);
      src.stop(start + dur + 0.02);
    }

    /* ----------------------------------------------------------------------
       Short Era-Authentic UI Tactile Click (<45ms)
       ---------------------------------------------------------------------- */
    playTactileClick(eraId) {
      if (this.muted) return;
      const ctx = this.init();
      if (!ctx) return;
      const t = ctx.currentTime;

      switch (Number(eraId)) {
        case 1: // Wood type block tap
          this._playTone({ freq: 240, endFreq: 95, type: "triangle", start: t, dur: 0.045, gain: 0.16, attack: 0.002 });
          this._playNoiseBurst({ start: t, dur: 0.02, gain: 0.07, filterType: "bandpass", freq: 1100, Q: 2.5 });
          break;
        case 2: // Crisp Morse key tap
          this._playTone({ freq: 1120, type: "triangle", start: t, dur: 0.032, gain: 0.1, attack: 0.002 });
          break;
        case 3: // Mechanical camera shutter click
          this._playNoiseBurst({ start: t, dur: 0.028, gain: 0.11, filterType: "highpass", freq: 2200, Q: 1.2 });
          break;
        case 4: // Warm bakelite dial notch
          this._playTone({ freq: 380, endFreq: 160, type: "sine", start: t, dur: 0.036, gain: 0.14, attack: 0.002 });
          break;
        case 5: // Heavy VHF knob clunk
          this._playTone({ freq: 190, endFreq: 75, type: "square", start: t, dur: 0.038, gain: 0.08, attack: 0.002, filterFreq: 520, filterQ: 1.5 });
          break;
        case 6: // VCR tactile button snap
          this._playTone({ freq: 720, endFreq: 310, type: "triangle", start: t, dur: 0.035, gain: 0.12, attack: 0.001 });
          break;
        case 7: // Classic mouse click
          this._playNoiseBurst({ start: t, dur: 0.018, gain: 0.14, filterType: "bandpass", freq: 3400, Q: 2.2, attack: 0.001 });
          break;
        case 8: // Soft phone haptic tick
        default:
          this._playTone({ freq: 920, endFreq: 640, type: "sine", start: t, dur: 0.03, gain: 0.09, attack: 0.002 });
          break;
      }
    }

    /* ----------------------------------------------------------------------
       8 Unmistakable Nostalgic Era Audio Signatures (2.8–3.9s each)
       ---------------------------------------------------------------------- */
    playEraSignature(eraId) {
      if (this.muted) {
        this.muted = false;
        if (this.masterGain && this.ctx) {
          this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.01);
        }
      }
      const ctx = this.init();
      if (!ctx) return;

      this._stopSignatureNodes();
      const id = Number(eraId);
      const t = ctx.currentTime + 0.02;
      let totalDur = 3.2;

      this.isPlayingSignature = true;
      this._emitState();

      if (id === 1) {
        // ERA 1: Gutenberg Oak Screw Press — creak -> platen slam -> paper snap -> town-crier bell
        totalDur = 3.4;
        // Straining oak screw creak
        this._playTone({ freq: 118, endFreq: 185, type: "sawtooth", start: t, dur: 0.42, gain: 0.12, attack: 0.05, filterFreq: 340, filterQ: 5.5 });
        this._playTone({ freq: 152, endFreq: 128, type: "sawtooth", start: t + 0.44, dur: 0.28, gain: 0.1, attack: 0.03, filterFreq: 420, filterQ: 6 });
        // Heavy iron platen slam
        this._playTone({ freq: 145, endFreq: 42, type: "sine", start: t + 0.78, dur: 0.28, gain: 0.46, attack: 0.003 });
        this._playNoiseBurst({ start: t + 0.78, dur: 0.12, gain: 0.28, filterType: "bandpass", freq: 520, Q: 1.2 });
        // Inked rag paper peel/snap
        this._playNoiseBurst({ start: t + 1.18, dur: 0.36, gain: 0.16, filterType: "highpass", freq: 2100, endFreq: 4200, Q: 1.4, attack: 0.04 });
        // Bronze town-crier bell (FM harmonic partials)
        const bellStart = t + 1.65;
        const partials = [
          { f: 587.33, g: 0.22, d: 1.6 }, // D5 fundamental
          { f: 1174.66, g: 0.11, d: 1.25 },
          { f: 1412.0, g: 0.08, d: 1.05 }, // minor metallic third
          { f: 2218.0, g: 0.05, d: 0.72 }
        ];
        partials.forEach((p) => {
          this._playTone({ freq: p.f, type: "sine", start: bellStart, dur: p.d, gain: p.g, attack: 0.004 });
        });
      } else if (id === 2) {
        // ERA 2: Morse Telegraph ("MEDIA" = -- . -.. .. .-) + Steam Rotary Press churn
        totalDur = 3.5;
        // Soft rhythmic steam rotary roller chugs underneath
        for (let i = 0; i < 10; i++) {
          this._playNoiseBurst({
            start: t + i * 0.32,
            dur: 0.19,
            gain: 0.06,
            filterType: "bandpass",
            freq: i % 2 === 0 ? 280 : 380,
            Q: 2.0,
            attack: 0.02
          });
        }
        // Crisp brass sounder Morse code for "MEDIA"
        const unit = 0.095;
        const pattern = [
          // M --
          3, -1, 3, -3,
          // E .
          1, -3,
          // D -..
          3, -1, 1, -1, 1, -3,
          // I ..
          1, -1, 1, -3,
          // A .-
          1, -1, 3
        ];
        let cursor = t + 0.08;
        pattern.forEach((step) => {
          if (step > 0) {
            const d = step * unit;
            // Mechanical clack down + crisp tone
            this._playTone({ freq: 820, type: "sine", start: cursor, dur: d, gain: 0.19, attack: 0.003 });
            this._playNoiseBurst({ start: cursor, dur: 0.016, gain: 0.14, filterType: "bandpass", freq: 2400, Q: 3.0, attack: 0.001 });
            cursor += d;
          } else {
            cursor += Math.abs(step) * unit;
          }
        });
      } else if (id === 3) {
        // ERA 3: 35mm Hand-Cranked Silent Projector + Honky-Tonk Ragtime Piano Flourish
        totalDur = 3.4;
        // 18fps projector sprocket ticks + soft lamp hiss
        const frameGap = 1 / 16;
        for (let s = 0; s < 3.1; s += frameGap) {
          this._playNoiseBurst({
            start: t + s,
            dur: 0.014,
            gain: 0.065,
            filterType: "bandpass",
            freq: 1750 + (Math.random() * 250),
            Q: 3.5,
            attack: 0.001
          });
        }
        // Celluloid gentle crackle wash
        this._playNoiseBurst({ start: t, dur: 3.1, gain: 0.025, filterType: "highpass", freq: 3400, Q: 0.8, attack: 0.1 });
        // Detuned silent-cinema ragtime piano phrase
        const notes = [
          { f: 261.63, s: 0.12, d: 0.18 }, // C4
          { f: 329.63, s: 0.30, d: 0.18 }, // E4
          { f: 392.00, s: 0.48, d: 0.18 }, // G4
          { f: 523.25, s: 0.68, d: 0.32 }, // C5
          { f: 466.16, s: 1.02, d: 0.18 }, // Bb4
          { f: 440.00, s: 1.20, d: 0.18 }, // A4
          { f: 392.00, s: 1.40, d: 0.30 }, // G4
          { f: 329.63, s: 1.72, d: 0.18 }, // E4
          { f: 349.23, s: 1.92, d: 0.22 }, // F4
          { f: 392.00, s: 2.16, d: 0.22 }, // G4
          { f: 523.25, s: 2.42, d: 0.72 }  // C5 resolve
        ];
        notes.forEach((n) => {
          // Slightly detuned dual-string honky-tonk feel
          this._playTone({ freq: n.f, type: "triangle", start: t + n.s, dur: n.d, gain: 0.14, attack: 0.005 });
          this._playTone({ freq: n.f * 1.007, type: "sine", start: t + n.s, dur: n.d, gain: 0.09, attack: 0.005 });
        });
      } else if (id === 4) {
        // ERA 4: AM Radio Static Tuning Sweep + Iconic 3-Note Broadcast Chime (G4 -> E5 -> C5)
        totalDur = 3.7;
        // Warm vacuum tube hum
        this._playTone({ freq: 120, type: "sine", start: t, dur: 3.4, gain: 0.032, attack: 0.2 });
        // Radio dial static sweep
        this._playNoiseBurst({ start: t, dur: 1.45, gain: 0.14, filterType: "bandpass", freq: 650, endFreq: 2800, Q: 1.3, attack: 0.05 });
        // Classic heterodyne carrier whistle crossing stations
        this._playTone({ freq: 1850, endFreq: 420, type: "sine", start: t + 0.18, dur: 0.58, gain: 0.065, attack: 0.02 });
        this._playTone({ freq: 640, endFreq: 1320, type: "sine", start: t + 0.78, dur: 0.45, gain: 0.055, attack: 0.02 });
        // Warm NBC-style 3-note chime lock-in
        const chimeNotes = [
          { f: 392.00, s: 1.42, d: 1.05 }, // G4
          { f: 659.25, s: 1.98, d: 1.05 }, // E5
          { f: 523.25, s: 2.52, d: 1.15 }  // C5
        ];
        chimeNotes.forEach((cn) => {
          this._playTone({ freq: cn.f, type: "sine", start: t + cn.s, dur: cn.d, gain: 0.22, attack: 0.008 });
          this._playTone({ freq: cn.f * 2, type: "triangle", start: t + cn.s, dur: cn.d * 0.6, gain: 0.06, attack: 0.008 });
        });
      } else if (id === 5) {
        // ERA 5: CRT TV Power-On Degauss Thump + Gentle Shimmer + VHF Knob Clunks + Mid-Century Sting
        totalDur = 3.4;
        // Heavy CRT degauss thump
        this._playTone({ freq: 112, endFreq: 38, type: "sine", start: t, dur: 0.36, gain: 0.38, attack: 0.005 });
        // Brief static crackle as picture tube warms up
        this._playNoiseBurst({ start: t + 0.04, dur: 0.65, gain: 0.13, filterType: "bandpass", freq: 2400, endFreq: 900, Q: 1.0, attack: 0.02 });
        // Soft safe CRT shimmer (gentle 6.8kHz, very low gain)
        this._playTone({ freq: 6800, type: "sine", start: t + 0.12, dur: 2.6, gain: 0.012, attack: 0.25 });
        // Two rotary VHF channel dial clunks
        [0.82, 1.18].forEach((offset) => {
          this._playTone({ freq: 210, endFreq: 70, type: "square", start: t + offset, dur: 0.06, gain: 0.15, attack: 0.002, filterFreq: 560, filterQ: 1.6 });
          this._playNoiseBurst({ start: t + offset, dur: 0.04, gain: 0.14, filterType: "bandpass", freq: 1200, Q: 2.0 });
        });
        // Bright 1960s Mad-Men style vibraphone/brass chime sting
        const sting = [
          { f: 392.00, s: 1.55, d: 0.24 },
          { f: 493.88, s: 1.72, d: 0.24 },
          { f: 587.33, s: 1.88, d: 0.32 },
          { f: 783.99, s: 2.15, d: 1.15 }
        ];
        sting.forEach((st) => {
          this._playTone({ freq: st.f, type: "triangle", start: t + st.s, dur: st.d, gain: 0.16, attack: 0.006 });
          this._playTone({ freq: st.f * 1.5, type: "sine", start: t + st.s, dur: st.d * 0.7, gain: 0.05, attack: 0.008 });
        });
      } else if (id === 6) {
        // ERA 6: VHS Cassette Motor Load + Mechanical Clunks + 1980s Neon Analog Synth Chord
        totalDur = 3.6;
        // Tape motor DC servo whirr
        this._playTone({ freq: 240, endFreq: 420, type: "sawtooth", start: t, dur: 0.58, gain: 0.075, attack: 0.08, filterFreq: 680, filterQ: 2.5 });
        this._playTone({ freq: 420, endFreq: 310, type: "triangle", start: t + 0.58, dur: 0.32, gain: 0.06, attack: 0.04 });
        // Chunky plastic transport clunks
        this._playTone({ freq: 165, endFreq: 52, type: "square", start: t + 0.26, dur: 0.07, gain: 0.16, attack: 0.002, filterFreq: 460, filterQ: 1.4 });
        this._playTone({ freq: 215, endFreq: 62, type: "square", start: t + 0.92, dur: 0.08, gain: 0.19, attack: 0.002, filterFreq: 540, filterQ: 1.4 });
        // Staccato 24-hour news teletype burst
        for (let i = 0; i < 6; i++) {
          this._playNoiseBurst({ start: t + 1.08 + i * 0.065, dur: 0.025, gain: 0.08, filterType: "highpass", freq: 2800 });
        }
        // Lush detuned 80s analog poly-synth chord (Fmaj9 MTV shimmer)
        const chord = [174.61, 220.00, 261.63, 329.63, 392.00];
        chord.forEach((f) => {
          this._playTone({ freq: f, type: "sawtooth", start: t + 1.48, dur: 1.95, gain: 0.065, attack: 0.08, filterFreq: 1600, filterQ: 1.2 });
          this._playTone({ freq: f * 1.006, type: "triangle", start: t + 1.48, dur: 1.95, gain: 0.055, attack: 0.09 });
        });
      } else if (id === 7) {
        // ERA 7: Authentic 56k Dial-Up Modem -> DTMF -> Carrier Handshake -> Glassy OS Startup Chord
        totalDur = 3.9;
        // US dial tone (350 + 440Hz)
        this._playTone({ freq: 350, type: "sine", start: t, dur: 0.34, gain: 0.11, attack: 0.01 });
        this._playTone({ freq: 440, type: "sine", start: t, dur: 0.34, gain: 0.11, attack: 0.01 });
        // Quick DTMF touch tones
        const dtmf = [
          [697, 1209],
          [770, 1336],
          [852, 1477],
          [941, 1336]
        ];
        dtmf.forEach((pair, idx) => {
          const ds = t + 0.40 + idx * 0.12;
          this._playTone({ freq: pair[0], type: "sine", start: ds, dur: 0.085, gain: 0.10, attack: 0.004 });
          this._playTone({ freq: pair[1], type: "sine", start: ds, dur: 0.085, gain: 0.10, attack: 0.004 });
        });
        // Iconic 56k modem handshake warble + broadband hiss
        this._playTone({ freq: 2100, type: "sine", start: t + 0.96, dur: 0.44, gain: 0.08, attack: 0.01 });
        this._playTone({ freq: 1180, endFreq: 2420, type: "square", start: t + 1.40, dur: 0.24, gain: 0.045, attack: 0.005, filterFreq: 1850, filterQ: 2.2 });
        this._playTone({ freq: 2420, endFreq: 980, type: "sawtooth", start: t + 1.64, dur: 0.22, gain: 0.045, attack: 0.005, filterFreq: 1650, filterQ: 2.4 });
        this._playNoiseBurst({ start: t + 1.84, dur: 0.62, gain: 0.11, filterType: "bandpass", freq: 1950, endFreq: 3100, Q: 0.9, attack: 0.03 });
        // Nostalgic glassy OS startup chord (Eb major9)
        const osChord = [311.13, 392.00, 466.16, 587.33, 698.46];
        osChord.forEach((f, idx) => {
          this._playTone({ freq: f, type: "sine", start: t + 2.52 + idx * 0.035, dur: 1.32, gain: 0.11, attack: 0.04 });
        });
      } else {
        // ERA 8: Crisp Glassy Notification Double-Ping -> Pull-to-Refresh Pop -> Haptic Ticks -> AI Pad
        totalDur = 3.1;
        // Double glassy ping (B5 -> E6)
        this._playTone({ freq: 987.77, type: "sine", start: t, dur: 0.36, gain: 0.20, attack: 0.004 });
        this._playTone({ freq: 1975.53, type: "sine", start: t, dur: 0.18, gain: 0.05, attack: 0.003 });
        this._playTone({ freq: 1318.51, type: "sine", start: t + 0.15, dur: 0.58, gain: 0.23, attack: 0.004 });
        this._playTone({ freq: 2637.02, type: "sine", start: t + 0.15, dur: 0.28, gain: 0.05, attack: 0.003 });
        // Liquid pull-to-refresh bubble whoosh
        this._playTone({ freq: 310, endFreq: 960, type: "sine", start: t + 0.72, dur: 0.19, gain: 0.14, attack: 0.01 });
        this._playNoiseBurst({ start: t + 0.76, dur: 0.22, gain: 0.07, filterType: "bandpass", freq: 900, endFreq: 2600, Q: 2.2 });
        // 3 soft haptic scroll ticks
        [1.12, 1.34, 1.56].forEach((offset) => {
          this._playTone({ freq: 780, endFreq: 480, type: "sine", start: t + offset, dur: 0.045, gain: 0.11, attack: 0.002 });
        });
        // Airy generative AI shimmer chord (Cadd9 ambient bloom)
        const aiPad = [261.63, 392.00, 493.88, 587.33, 659.25];
        aiPad.forEach((f) => {
          this._playTone({ freq: f, type: "sine", start: t + 1.66, dur: 1.38, gain: 0.08, attack: 0.18 });
        });
      }

      this.signatureTimer = setTimeout(() => {
        this.isPlayingSignature = false;
        this._emitState();
      }, totalDur * 1000);
    }

    /* ----------------------------------------------------------------------
       Optional Quiet Ambient Bed (OFF by default, toggled explicitly by user)
       ---------------------------------------------------------------------- */
    toggleAmbient(eraId) {
      const id = Number(eraId);
      if (this.ambientEraId === id) {
        this.stopAmbient();
        return false;
      }
      if (this.muted) {
        this.muted = false;
      }
      const ctx = this.init();
      if (!ctx) return false;
      this.stopAmbient();

      const t = ctx.currentTime;
      const bedGain = ctx.createGain();
      bedGain.gain.setValueAtTime(0.0001, t);
      bedGain.gain.linearRampToValueAtTime(0.055, t + 0.8);
      bedGain.connect(this.compressor);
      this.ambientNodes.push(bedGain);

      if (id === 1 || id === 2) {
        // Warm workshop / distant wind noise bed
        const src = ctx.createBufferSource();
        src.buffer = this._noiseBuffer;
        src.loop = true;
        const flt = ctx.createBiquadFilter();
        flt.type = "lowpass";
        flt.frequency.setValueAtTime(id === 1 ? 340 : 520, t);
        src.connect(flt);
        flt.connect(bedGain);
        src.start(t);
        this.ambientNodes.push(src, flt);
      } else if (id === 3 || id === 4 || id === 5) {
        // Subtle vinyl/tube radio hiss + warm drone
        const src = ctx.createBufferSource();
        src.buffer = this._noiseBuffer;
        src.loop = true;
        const flt = ctx.createBiquadFilter();
        flt.type = "bandpass";
        flt.frequency.setValueAtTime(id === 4 ? 1100 : 1650, t);
        flt.Q.setValueAtTime(1.1, t);
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(id === 4 ? 110 : 130.81, t);
        const og = ctx.createGain();
        og.gain.setValueAtTime(0.28, t);
        src.connect(flt);
        flt.connect(bedGain);
        osc.connect(og);
        og.connect(bedGain);
        src.start(t);
        osc.start(t);
        this.ambientNodes.push(src, flt, osc, og);
      } else {
        // Soft ethereal synth/server hum drone
        const freqs = id === 6 ? [110, 164.81] : id === 7 ? [130.81, 196.0] : [146.83, 220.0];
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, t);
          osc.connect(bedGain);
          osc.start(t);
          this.ambientNodes.push(osc);
        });
      }

      this.ambientEraId = id;
      this._emitState();
      return true;
    }
  }

  window.MediaAudioEngine = new MediaAudioEngine();
})();
