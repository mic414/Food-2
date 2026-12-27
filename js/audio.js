// Procedural Korean Music Synthesizer (Web Audio API)
// Features a dedicated main-screen theme plus unique musical compositions for every dish.

const VOLUME_STORAGE_KEY = 'hansik_bgm_volume_v1';

// Musical scales (Hz values)
const SCALES = {
  // Traditional Pyeongjo (warm, noble) in D
  homePyeongjo: [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99],
  // Royal court bright pentatonic in C
  courtC: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25],
  // Warm G major pentatonic (lively BBQ / street)
  livelyG: [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99],
  // Deep Gyemyeonjo minor pentatonic in D (hearty stews)
  deepD: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33],
  // Energetic F minor pentatonic (spicy street food)
  spicyF: [261.63, 311.13, 349.23, 392.0, 466.16, 523.25, 622.25, 698.46],
  // Vibrant A minor pentatonic (crispy chicken / night market)
  nightA: [220.0, 261.63, 329.63, 392.0, 440.0, 523.25, 659.25, 783.99],
  // Serene Eb pentatonic (cool broth, ice)
  crispEb: [311.13, 349.23, 392.0, 466.16, 523.25, 622.25, 698.46, 783.99],
  // Earthy mountain Bb pentatonic (Chuncheon, forest)
  mountainBb: [233.08, 293.66, 349.23, 392.0, 466.16, 523.25, 587.33, 698.46],
  // Coastal misty E minor / Ujo (Busan, west sea)
  seaE: [246.94, 293.66, 329.63, 392.0, 493.88, 587.33, 659.25, 739.99],
  // Island sunlit F major pentatonic (Jeju)
  islandF: [261.63, 293.66, 349.23, 440.0, 523.25, 587.33, 698.46, 880.0],
  // Medicinal warm A major pentatonic (ginseng, tea)
  zenA: [220.0, 246.94, 277.18, 329.63, 369.99, 440.0, 493.88, 554.37],
  // Sweet sparkling D high pentatonic (desserts)
  sweetD: [392.0, 440.0, 493.88, 587.33, 659.25, 739.99, 783.99, 880.0],
  // Rainy evening B minor pentatonic (makgeolli)
  rainyB: [246.94, 293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25]
};

// Track definitions: 'home' + 17 unique dish soundtracks
export const TRACKS = {
  home: {
    id: 'home',
    title: '朝鮮五聲 · 雅樂迎賓',
    mood: '主畫面 · 伽倻琴',
    scale: SCALES.homePyeongjo,
    tempoMs: 860,
    timbre: 'gayageum',
    percussion: 'none',
    drone: [146.83, 220.0],
    droneGain: 0.085,
    filterHz: 1850,
    noteDuration: 2.7,
    motif: [
      [3, 0], [4, null], [5, null], [4, 2],
      [3, null], [1, 0], [2, null], [3, null],
      [5, 0], [6, null], [5, null], [4, 2],
      [3, null], [2, null], [1, 0], [0, null]
    ]
  },
  bibimbap: {
    id: 'bibimbap',
    title: '石鍋拌飯 · 宮廷五色',
    mood: '優雅平調 · 伽倻琴',
    scale: SCALES.courtC,
    tempoMs: 680,
    timbre: 'gayageum',
    percussion: 'chime',
    drone: [130.81, 196.0],
    droneGain: 0.075,
    filterHz: 2200,
    noteDuration: 2.2,
    motif: [
      [0, 0], [2, null], [3, null], [5, 3],
      [4, null], [3, null], [2, 0], [1, null],
      [3, 3], [4, null], [5, null], [7, 0],
      [5, null], [4, null], [2, 3], [0, null]
    ]
  },
  samgyeopsal: {
    id: 'samgyeopsal',
    title: '炭烤五花肉 · 炭火律動',
    mood: '熱絡炭烤 · 玄琴與杖鼓',
    scale: SCALES.livelyG,
    tempoMs: 430,
    timbre: 'geomungo',
    percussion: 'janggu',
    drone: [146.83, 220.0],
    droneGain: 0.06,
    filterHz: 1650,
    noteDuration: 1.25,
    motif: [
      [2, 0], [null, null], [4, null], [5, 2],
      [4, null], [2, null], [3, 0], [null, null],
      [5, 2], [6, null], [5, null], [4, 0],
      [2, null], [3, null], [4, 2], [2, null]
    ]
  },
  'kimchi-jjigae': {
    id: 'kimchi-jjigae',
    title: '老泡菜鍋 · 暖湯低吟',
    mood: '深沉濃厚 · 奚琴',
    scale: SCALES.deepD,
    tempoMs: 640,
    timbre: 'haegeum',
    percussion: 'janggu-soft',
    drone: [110.0, 146.83],
    droneGain: 0.095,
    filterHz: 1280,
    noteDuration: 1.9,
    motif: [
      [2, 0], [3, null], [5, null], [4, 2],
      [3, null], [2, null], [1, 0], [null, null],
      [2, 2], [4, null], [5, null], [6, 0],
      [5, null], [3, null], [2, 2], [0, null]
    ]
  },
  tteokbokki: {
    id: 'tteokbokki',
    title: '辣炒年糕 · 新堂輕快',
    mood: '活潑街頭 · 彈撥與木鼓',
    scale: SCALES.spicyF,
    tempoMs: 360,
    timbre: 'gayageum',
    percussion: 'janggu',
    drone: [130.81, 174.61],
    droneGain: 0.055,
    filterHz: 2450,
    noteDuration: 0.95,
    motif: [
      [2, 0], [3, null], [4, 2], [2, null],
      [5, 0], [4, null], [3, 2], [null, null],
      [4, 0], [5, null], [6, 2], [5, null],
      [4, 0], [3, null], [2, 2], [0, null]
    ]
  },
  'yangnyeom-chicken': {
    id: 'yangnyeom-chicken',
    title: '韓式炸雞 · 夜市派對',
    mood: '輕快節拍 · 雙音彈撥',
    scale: SCALES.nightA,
    tempoMs: 330,
    timbre: 'geomungo',
    percussion: 'janggu',
    drone: [110.0, 164.81],
    droneGain: 0.05,
    filterHz: 2650,
    noteDuration: 0.85,
    motif: [
      [0, 0], [2, null], [4, 2], [5, null],
      [4, null], [2, 0], [3, null], [4, null],
      [5, 2], [7, null], [5, 0], [4, null],
      [3, null], [2, 2], [1, null], [0, null]
    ]
  },
  naengmyeon: {
    id: 'naengmyeon',
    title: '平壤冷麵 · 冰清玉韻',
    mood: '空靈清冽 · 大笒笛韻',
    scale: SCALES.crispEb,
    tempoMs: 960,
    timbre: 'daegeum',
    percussion: 'chime',
    drone: [155.56, 233.08],
    droneGain: 0.065,
    filterHz: 2800,
    noteDuration: 3.1,
    motif: [
      [4, 0], [null, null], [5, null], [3, null],
      [2, 3], [null, null], [1, null], [0, null],
      [3, 0], [null, null], [4, null], [6, null],
      [5, 3], [null, null], [3, null], [2, null]
    ]
  },
  dakgalbi: {
    id: 'dakgalbi',
    title: '春川辣炒雞排 · 山城鐵板',
    mood: '豪邁山歌 · 玄琴與鼓',
    scale: SCALES.mountainBb,
    tempoMs: 410,
    timbre: 'geomungo',
    percussion: 'janggu',
    drone: [116.54, 174.61],
    droneGain: 0.07,
    filterHz: 1900,
    noteDuration: 1.15,
    motif: [
      [0, 0], [1, null], [2, 2], [4, null],
      [5, 0], [4, null], [2, null], [3, 2],
      [4, 0], [6, null], [5, 2], [4, null],
      [2, 0], [1, null], [2, 2], [0, null]
    ]
  },
  'dwaeji-gukbap': {
    id: 'dwaeji-gukbap',
    title: '釜山豬肉湯飯 · 港都晨歌',
    mood: '溫厚樸實 · 大笒與琴',
    scale: SCALES.seaE,
    tempoMs: 620,
    timbre: 'daegeum',
    percussion: 'janggu-soft',
    drone: [123.47, 164.81],
    droneGain: 0.08,
    filterHz: 1550,
    noteDuration: 2.0,
    motif: [
      [2, 0], [null, null], [3, null], [4, 2],
      [5, null], [4, null], [3, 0], [2, null],
      [1, 2], [2, null], [3, null], [5, 0],
      [4, null], [2, null], [1, 2], [0, null]
    ]
  },
  heukdwaeji: {
    id: 'heukdwaeji',
    title: '濟州黑豬肉 · 火山海風',
    mood: '開闊海島 · 伽倻琴與海浪',
    scale: SCALES.islandF,
    tempoMs: 520,
    timbre: 'gayageum',
    percussion: 'janggu-soft',
    drone: [130.81, 174.61],
    droneGain: 0.08,
    filterHz: 2100,
    noteDuration: 1.75,
    motif: [
      [0, 0], [3, null], [4, null], [5, 2],
      [7, null], [5, null], [4, 0], [3, null],
      [2, 2], [4, null], [5, null], [6, 0],
      [5, null], [3, null], [2, 2], [0, null]
    ]
  },
  samgyetang: {
    id: 'samgyetang',
    title: '人蔘雞湯 · 養生清心',
    mood: '溫潤祥和 · 奚琴與笛',
    scale: SCALES.zenA,
    tempoMs: 920,
    timbre: 'haegeum',
    percussion: 'none',
    drone: [110.0, 164.81],
    droneGain: 0.08,
    filterHz: 1450,
    noteDuration: 3.0,
    motif: [
      [0, 0], [2, null], [3, null], [null, null],
      [5, 3], [4, null], [3, null], [2, null],
      [1, 0], [2, null], [3, null], [null, null],
      [5, 3], [6, null], [3, null], [0, null]
    ]
  },
  'ganjang-gejang': {
    id: 'ganjang-gejang',
    title: '醬油醃生蟹 · 西海幽雅',
    mood: '醇厚細膩 · 奚琴慢板',
    scale: SCALES.seaE,
    tempoMs: 840,
    timbre: 'haegeum',
    percussion: 'chime',
    drone: [123.47, 185.0],
    droneGain: 0.085,
    filterHz: 1380,
    noteDuration: 2.8,
    motif: [
      [4, 0], [3, null], [2, null], [1, 2],
      [0, null], [null, null], [2, 0], [3, null],
      [5, 2], [4, null], [3, null], [2, 0],
      [4, null], [3, null], [2, 2], [1, null]
    ]
  },
  hotteok: {
    id: 'hotteok',
    title: '黑糖堅果糖餅 · 南浦甜韻',
    mood: '甜蜜輕快 · 八音盒',
    scale: SCALES.sweetD,
    tempoMs: 420,
    timbre: 'musicbox',
    percussion: 'chime',
    drone: [196.0, 293.66],
    droneGain: 0.045,
    filterHz: 3100,
    noteDuration: 1.5,
    motif: [
      [0, 0], [2, null], [3, null], [4, 2],
      [5, null], [3, null], [4, 0], [2, null],
      [3, 2], [5, null], [7, null], [5, 0],
      [4, null], [3, null], [2, 2], [0, null]
    ]
  },
  patbingsu: {
    id: 'patbingsu',
    title: '黃豆粉雪冰 · 初雪八音',
    mood: '晶瑩微甜 · 冰晶八音',
    scale: SCALES.crispEb,
    tempoMs: 490,
    timbre: 'musicbox',
    percussion: 'chime',
    drone: [155.56, 233.08],
    droneGain: 0.04,
    filterHz: 3400,
    noteDuration: 1.9,
    motif: [
      [7, 0], [5, null], [4, null], [3, 2],
      [5, null], [4, null], [2, 0], [3, null],
      [6, 2], [5, null], [4, null], [2, 0],
      [4, null], [3, null], [1, 2], [0, null]
    ]
  },
  yakgwa: {
    id: 'yakgwa',
    title: '蜂蜜藥菓 · 茶席古曲',
    mood: '古雅溫甜 · 伽倻琴慢奏',
    scale: SCALES.courtC,
    tempoMs: 780,
    timbre: 'gayageum',
    percussion: 'none',
    drone: [130.81, 196.0],
    droneGain: 0.07,
    filterHz: 1750,
    noteDuration: 2.6,
    motif: [
      [5, 0], [4, null], [3, null], [2, 2],
      [3, null], [1, null], [0, 0], [null, null],
      [2, 2], [3, null], [4, null], [5, 0],
      [6, null], [4, null], [3, 2], [2, null]
    ]
  },
  sikhye: {
    id: 'sikhye',
    title: '麥芽甜米露 · 韓屋清泉',
    mood: '沁涼甘潤 · 竹笛與鐘磬',
    scale: SCALES.islandF,
    tempoMs: 700,
    timbre: 'daegeum',
    percussion: 'chime',
    drone: [174.61, 261.63],
    droneGain: 0.055,
    filterHz: 2550,
    noteDuration: 2.4,
    motif: [
      [3, 0], [4, null], [5, null], [null, null],
      [4, 2], [3, null], [2, null], [0, null],
      [2, 0], [3, null], [5, null], [6, 2],
      [5, null], [4, null], [3, 0], [2, null]
    ]
  },
  makgeolli: {
    id: 'makgeolli',
    title: '甕釀馬格利酒 · 雨夜微醺',
    mood: '微醺搖曳 · 奚琴與雨韻',
    scale: SCALES.rainyB,
    tempoMs: 740,
    timbre: 'haegeum',
    percussion: 'janggu-soft',
    drone: [123.47, 185.0],
    droneGain: 0.085,
    filterHz: 1420,
    noteDuration: 2.3,
    motif: [
      [0, 0], [null, null], [2, null], [3, 2],
      [4, null], [3, null], [2, 0], [1, null],
      [3, 2], [5, null], [4, null], [3, 0],
      [2, null], [1, null], [0, 2], [null, null]
    ]
  },
  gamjatang: {
    id: 'gamjatang',
    title: '馬鈴薯排骨湯 · 深夜爐火',
    mood: '沉穩厚實 · 玄琴與慢鼓',
    scale: SCALES.deepD,
    tempoMs: 560,
    timbre: 'geomungo',
    percussion: 'janggu-soft',
    drone: [110.0, 146.83],
    droneGain: 0.095,
    filterHz: 1200,
    noteDuration: 1.7,
    motif: [
      [0, 0], [null, null], [2, null], [3, 2],
      [2, null], [0, null], [1, 0], [null, null],
      [3, 2], [4, null], [3, null], [2, 0],
      [1, null], [0, null], [2, 2], [0, null]
    ]
  }
};

export function getTrackForDish(dishId) {
  if (dishId && TRACKS[dishId]) {
    return TRACKS[dishId];
  }
  return TRACKS.home;
}

export class KoreanAmbientAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.lowpass = null;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.droneGain = null;
    this.droneFilter = null;
    this.stepTimer = null;
    this.stepIndex = 0;
    this.isPlaying = false;
    this.isDucked = false;
    this.userPaused = false;
    this.currentTrackId = 'home';
    this.volume = this.loadVolume();
    this.onStateChange = null;
  }

  get currentTrack() {
    return TRACKS[this.currentTrackId] || TRACKS.home;
  }

  loadVolume() {
    try {
      const saved = Number(window.localStorage.getItem(VOLUME_STORAGE_KEY));
      if (Number.isFinite(saved) && saved >= 0 && saved <= 1) {
        return saved;
      }
    } catch {
      // Ignore storage read errors
    }
    return 0.45;
  }

  saveVolume() {
    try {
      window.localStorage.setItem(VOLUME_STORAGE_KEY, String(this.volume));
    } catch {
      // Ignore storage write errors
    }
  }

  notifyState() {
    if (this.onStateChange) {
      this.onStateChange(this.isPlaying, this.currentTrack);
    }
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      throw new Error('Browser does not support Web Audio API');
    }

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;

    this.lowpass = this.ctx.createBiquadFilter();
    this.lowpass.type = 'lowpass';
    this.lowpass.frequency.value = this.currentTrack.filterHz;
    this.lowpass.Q.value = 0.7;

    this.lowpass.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
  }

  startDrone() {
    if (!this.ctx) return;
    const track = this.currentTrack;

    if (this.droneOsc1 && this.droneOsc2 && this.droneGain) {
      const now = this.ctx.currentTime;
      this.droneOsc1.frequency.setTargetAtTime(track.drone[0], now, 0.25);
      this.droneOsc2.frequency.setTargetAtTime(track.drone[1], now, 0.25);
      this.droneGain.gain.setTargetAtTime(track.droneGain, now, 0.25);
      return;
    }

    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = track.droneGain;

    this.droneFilter = this.ctx.createBiquadFilter();
    this.droneFilter.type = 'lowpass';
    this.droneFilter.frequency.value = 420;

    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc1.type = 'sine';
    this.droneOsc1.frequency.value = track.drone[0];

    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc2.type = 'triangle';
    this.droneOsc2.frequency.value = track.drone[1];

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.42;

    this.droneOsc1.connect(this.droneFilter);
    this.droneOsc2.connect(osc2Gain);
    osc2Gain.connect(this.droneFilter);
    this.droneFilter.connect(this.droneGain);
    this.droneGain.connect(this.lowpass);

    this.droneOsc1.start();
    this.droneOsc2.start();
  }

  stopDrone() {
    if (this.droneOsc1) {
      try {
        this.droneOsc1.stop();
        this.droneOsc1.disconnect();
      } catch {
        // Ignore stop errors
      }
      this.droneOsc1 = null;
    }
    if (this.droneOsc2) {
      try {
        this.droneOsc2.stop();
        this.droneOsc2.disconnect();
      } catch {
        // Ignore stop errors
      }
      this.droneOsc2 = null;
    }
    if (this.droneFilter) {
      this.droneFilter.disconnect();
      this.droneFilter = null;
    }
    if (this.droneGain) {
      this.droneGain.disconnect();
      this.droneGain = null;
    }
  }

  playVoiceNote(freq, timbre, peakGain, duration) {
    if (!this.ctx || !this.lowpass) return;
    const now = this.ctx.currentTime;

    if (timbre === 'daegeum') {
      // Airy bamboo flute
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      const overtoneGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 0.992, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.12);

      // Gentle breath vibrato
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 4.6;
      lfoGain.gain.value = 2.8;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);
      overtoneGain.gain.value = 0.08;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peakGain * 0.85, now + 0.16);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(env);
      overtone.connect(overtoneGain);
      overtoneGain.connect(env);
      env.connect(this.lowpass);

      osc.start(now);
      overtone.start(now);
      lfo.start(now);
      osc.stop(now + duration + 0.05);
      overtone.stop(now + duration + 0.05);
      lfo.stop(now + duration + 0.05);
      return;
    }

    if (timbre === 'haegeum') {
      // Expressive warm bowed Korean fiddle
      const osc = this.ctx.createOscillator();
      const sub = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();
      const subGain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq * 0.985, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.18);

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 5.2;
      lfoGain.gain.value = 3.2;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      sub.type = 'sine';
      sub.frequency.setValueAtTime(freq, now);
      subGain.gain.value = 0.45;

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq * 1.8, now);
      filter.Q.value = 1.6;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peakGain * 0.68, now + 0.2);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      sub.connect(subGain);
      subGain.connect(env);
      filter.connect(env);
      env.connect(this.lowpass);

      osc.start(now);
      sub.start(now);
      lfo.start(now);
      osc.stop(now + duration + 0.05);
      sub.stop(now + duration + 0.05);
      lfo.stop(now + duration + 0.05);
      return;
    }

    if (timbre === 'geomungo') {
      // Deep woody plucked zither with crisp attack
      const osc = this.ctx.createOscillator();
      const wood = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();
      const woodGain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq * 0.5 * 1.008, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, now + 0.09);

      wood.type = 'square';
      wood.frequency.setValueAtTime(freq, now);
      woodGain.gain.setValueAtTime(0.16, now);
      woodGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(340, now + duration);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peakGain * 1.15, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      wood.connect(woodGain);
      woodGain.connect(filter);
      filter.connect(env);
      env.connect(this.lowpass);

      osc.start(now);
      wood.start(now);
      osc.stop(now + duration + 0.05);
      wood.stop(now + duration + 0.05);
      return;
    }

    if (timbre === 'musicbox') {
      // Sparkling crystalline celesta / chime for desserts & ice
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      const overtoneGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 1.5, now);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 4.5, now);
      overtoneGain.gain.setValueAtTime(0.14, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peakGain * 0.78, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(env);
      overtone.connect(overtoneGain);
      overtoneGain.connect(env);
      env.connect(this.lowpass);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + duration + 0.05);
      overtone.stop(now + duration + 0.05);
      return;
    }

    // Default: warm Gayageum silk-string timbre
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteFilter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.0025, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.55);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);
    harmonicGain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);

    noteFilter.type = 'lowpass';
    noteFilter.frequency.setValueAtTime(2400, now);
    noteFilter.frequency.exponentialRampToValueAtTime(520, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteFilter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteFilter);
    noteFilter.connect(env);
    env.connect(this.lowpass);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  playPercussion(type, step) {
    if (!this.ctx || !this.lowpass || type === 'none') return;
    const now = this.ctx.currentTime;

    if (type === 'janggu' || type === 'janggu-soft') {
      const soft = type === 'janggu-soft';
      const beat = step % 4;
      if (beat === 0) {
        // Low Buk/Janggu drum pulse
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(125, now);
        osc.frequency.exponentialRampToValueAtTime(58, now + 0.16);
        env.gain.setValueAtTime(soft ? 0.09 : 0.16, now);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        osc.connect(env);
        env.connect(this.lowpass);
        osc.start(now);
        osc.stop(now + 0.24);
      } else if (!soft && beat === 2) {
        // Soft bamboo rim tap
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.05);
        env.gain.setValueAtTime(0.075, now);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
        osc.connect(env);
        env.connect(this.lowpass);
        osc.start(now);
        osc.stop(now + 0.08);
      }
      return;
    }

    if (type === 'chime' && step % 8 === 0) {
      // Delicate shimmering Pyeongyeong bell accent
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1567.98, now);
      env.gain.setValueAtTime(0.032, now);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
      osc.connect(env);
      env.connect(this.lowpass);
      osc.start(now);
      osc.stop(now + 1.45);
    }
  }

  scheduleNextStep() {
    if (!this.isPlaying) return;
    const track = this.currentTrack;
    const step = this.stepIndex;
    const [melodyIdx, bassIdx] = track.motif[step % track.motif.length];
    this.stepIndex += 1;

    this.playPercussion(track.percussion, step);

    if (melodyIdx !== null && track.scale[melodyIdx] !== undefined) {
      this.playVoiceNote(track.scale[melodyIdx], track.timbre, 0.22, track.noteDuration);
    }

    if (bassIdx !== null && track.scale[bassIdx] !== undefined) {
      const bassFreq = track.scale[bassIdx] / 2;
      this.playVoiceNote(bassFreq, 'gayageum', 0.13, track.noteDuration * 1.25);
    }

    this.stepTimer = window.setTimeout(() => {
      this.scheduleNextStep();
    }, track.tempoMs);
  }

  applyEffectiveGain() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target = this.isPlaying
      ? this.volume * (this.isDucked ? 0.22 : 0.72)
      : 0;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(target, now, 0.18);
  }

  setTrack(trackId, { autoPlay = false } = {}) {
    const resolvedId = TRACKS[trackId] ? trackId : 'home';
    const trackChanged = this.currentTrackId !== resolvedId;
    this.currentTrackId = resolvedId;

    if (this.ctx && this.lowpass) {
      this.lowpass.frequency.setTargetAtTime(this.currentTrack.filterHz, this.ctx.currentTime, 0.2);
    }

    if (trackChanged) {
      this.stepIndex = 0;
      if (this.stepTimer) {
        window.clearTimeout(this.stepTimer);
        this.stepTimer = null;
      }
      if (this.isPlaying) {
        this.startDrone();
        this.scheduleNextStep();
      }
    }

    if (autoPlay && !this.userPaused && !this.isPlaying) {
      this.play().catch(() => {
        // Autoplay may be blocked until direct user interaction
      });
      return;
    }

    this.notifyState();
  }

  async play() {
    this.initContext();
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    this.userPaused = false;
    if (this.isPlaying) {
      this.startDrone();
      this.applyEffectiveGain();
      this.notifyState();
      return;
    }

    this.isPlaying = true;
    this.startDrone();
    this.applyEffectiveGain();
    this.scheduleNextStep();
    this.notifyState();
  }

  pause({ byUser = true } = {}) {
    if (byUser) {
      this.userPaused = true;
    }
    if (!this.isPlaying) {
      this.notifyState();
      return;
    }
    this.isPlaying = false;
    if (this.stepTimer) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    this.applyEffectiveGain();
    window.setTimeout(() => {
      if (!this.isPlaying) {
        this.stopDrone();
      }
    }, 450);
    this.notifyState();
  }

  async toggle() {
    if (this.isPlaying) {
      this.pause({ byUser: true });
    } else {
      await this.play();
    }
  }

  setVolume(nextVol) {
    const num = Number(nextVol);
    if (!Number.isFinite(num)) return;
    this.volume = Math.max(0, Math.min(1, num));
    this.saveVolume();
    this.applyEffectiveGain();
  }

  setDucked(ducked) {
    this.isDucked = Boolean(ducked);
    this.applyEffectiveGain();
  }
}
