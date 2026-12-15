/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export class TTSService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isSpeakingState = false;
  private isPausedState = false;

  constructor() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      this.synth = window.speechSynthesis;
    }
  }

  private getBcp47Lang(lang: string): string {
    switch (lang) {
      case "te": return "te-IN";
      case "hi": return "hi-IN";
      default: return "en-IN";
    }
  }

  public speak(
    text: string,
    lang = "en",
    onStart?: () => void,
    onEnd?: () => void,
    onError?: (e: any) => void
  ) {
    if (!this.synth) {
      console.warn("SpeechSynthesis not supported.");
      if (onError) onError(new Error("SpeechSynthesis not supported"));
      return;
    }

    try {
      this.stop();

      // Clean markdown symbols or HTML tags for natural speech
      const cleanText = text
        .replace(/[*#_`~[\]()]/g, "")
        .replace(/[-–—]+/g, " ")
        .replace(/\n+/g, ". ")
        .replace(/\s+/g, " ")
        .trim();

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = this.getBcp47Lang(lang);
      utterance.rate = lang === "te" || lang === "hi" ? 0.9 : 0.95;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        this.isSpeakingState = true;
        this.isPausedState = false;
        if (onStart) onStart();
      };

      utterance.onend = () => {
        this.isSpeakingState = false;
        this.isPausedState = false;
        this.currentUtterance = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        this.isSpeakingState = false;
        this.isPausedState = false;
        this.currentUtterance = null;
        console.warn("TTS error:", e);
        if (onError) onError(e);
      };

      this.currentUtterance = utterance;
      this.synth.speak(utterance);
    } catch (e) {
      console.error("TTS speak exception:", e);
      this.isSpeakingState = false;
      if (onError) onError(e);
    }
  }

  public pause() {
    if (this.synth && this.synth.speaking && !this.synth.paused) {
      this.synth.pause();
      this.isPausedState = true;
      this.isSpeakingState = false;
    }
  }

  public resume() {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
      this.isPausedState = false;
      this.isSpeakingState = true;
    }
  }

  public stop() {
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (e) {}
    }
    this.isSpeakingState = false;
    this.isPausedState = false;
    this.currentUtterance = null;
  }

  public isSpeaking(): boolean {
    return this.isSpeakingState && !!this.synth && this.synth.speaking && !this.synth.paused;
  }

  public isPaused(): boolean {
    return this.isPausedState && !!this.synth && this.synth.paused;
  }
}

export const ttsServiceInstance = new TTSService();
