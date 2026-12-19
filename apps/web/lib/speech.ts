/** Speak a vocabulary item with an English voice when the browser provides one. */
export function speakEnglish(text: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;

  const synthesis = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = synthesis.getVoices();
  const englishVoice =
    voices.find((voice) => voice.lang.toLowerCase() === 'en-us') ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith('en-'));

  utterance.lang = 'en-US';
  utterance.rate = 0.8;
  utterance.pitch = 1;
  utterance.volume = 1;
  if (englishVoice) utterance.voice = englishVoice;

  synthesis.cancel();
  synthesis.speak(utterance);
  return true;
}
