// Self-contained Web Audio API synthesizer for premium arcade/stadium feedback
// No external assets required, handles browser autoplay blocks gracefully

let isMuted = false;

export function setMuted(muted: boolean) {
  isMuted = muted;
}

export function getMuted() {
  return isMuted;
}

function getAudioContext(): AudioContext | null {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    return new AudioContextClass();
  } catch {
    return null;
  }
}

// 1. Double referee whistle (start of game / next match)
export function playWhistle() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Whistle is a high frequency sine wave with some frequency modulation
  const playPulse = (startOffset: number, duration: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, now + startOffset);
    osc.frequency.exponentialRampToValueAtTime(1800, now + startOffset + duration);
    
    gain.gain.setValueAtTime(0, now + startOffset);
    gain.gain.linearRampToValueAtTime(0.3, now + startOffset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration);
  };

  playPulse(0, 0.12);
  playPulse(0.18, 0.25);
}

// 2. Energetic stadium cheer (correct prediction)
export function playSuccessSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // We play a major triad arpeggio (C4, E4, G4, C5) rising quickly
  const notes = [261.63, 329.63, 392.00, 523.25];
  
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.value = freq;
    
    const noteStart = now + idx * 0.08;
    const noteDuration = 0.3;
    
    gain.gain.setValueAtTime(0, noteStart);
    gain.gain.linearRampToValueAtTime(0.2, noteStart + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, noteStart + noteDuration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(noteStart);
    osc.stop(noteStart + noteDuration);
  });
}

// 3. Low buzzer + long low whistle (incorrect prediction / game over)
export function playFailureSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Low synthesizer buzz
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc1.type = 'sawtooth';
  osc1.frequency.setValueAtTime(110, now);
  osc1.frequency.linearRampToValueAtTime(80, now + 0.8);
  
  osc2.type = 'sawtooth';
  osc2.frequency.setValueAtTime(112, now); // slightly detuned
  osc2.frequency.linearRampToValueAtTime(81, now + 0.8);
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.3, now + 0.05);
  gain.gain.linearRampToValueAtTime(0.3, now + 0.4);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
  
  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);
  
  osc1.start(now);
  osc2.start(now);
  
  osc1.stop(now + 0.8);
  osc2.stop(now + 0.8);

  // Play a long sad whistle descending
  const whistleOsc = ctx.createOscillator();
  const whistleGain = ctx.createGain();
  
  whistleOsc.type = 'sine';
  whistleOsc.frequency.setValueAtTime(800, now + 0.2);
  whistleOsc.frequency.linearRampToValueAtTime(400, now + 1.2);
  
  whistleGain.gain.setValueAtTime(0, now + 0.2);
  whistleGain.gain.linearRampToValueAtTime(0.15, now + 0.3);
  whistleGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
  
  whistleOsc.connect(whistleGain);
  whistleGain.connect(ctx.destination);
  
  whistleOsc.start(now + 0.2);
  whistleOsc.stop(now + 1.2);
}

// 4. Achievement Fanfare (new high score or perfect finish)
export function playHighScoreFanfare() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Bright trumpet-like fanfare
  const chords = [
    [329.63, 392.00, 523.25], // C Major
    [349.23, 440.00, 587.33], // D Minor/F Major
    [392.00, 493.88, 587.33], // G Major
    [523.25, 659.25, 783.99], // C Major High
  ];

  chords.forEach((chord, chordIdx) => {
    const chordStart = now + chordIdx * 0.25;
    const duration = chordIdx === 3 ? 0.8 : 0.22;
    
    chord.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, chordStart);
      
      // Slight vibrato for trumpet effect
      const vibrato = ctx.createOscillator();
      const vibratoGain = ctx.createGain();
      vibrato.frequency.value = 8;
      vibratoGain.gain.value = freq * 0.015;
      
      vibrato.connect(vibratoGain);
      vibratoGain.connect(osc.frequency);
      
      gain.gain.setValueAtTime(0, chordStart);
      gain.gain.linearRampToValueAtTime(0.15, chordStart + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, chordStart + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      vibrato.start(chordStart);
      osc.start(chordStart);
      
      vibrato.stop(chordStart + duration);
      osc.stop(chordStart + duration);
    });
  });
}
