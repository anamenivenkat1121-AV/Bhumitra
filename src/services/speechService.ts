/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SpeechServiceOptions {
  lang?: string; // 'en', 'te', 'hi'
  onResult?: (transcript: string, isFinal: boolean) => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: any) => void;
  onWakeWord?: () => void;
}

export class SpeechService {
  private recognition: any = null;
  private isListening = false;
  private lang = "en";
  private options: SpeechServiceOptions;

  constructor(options: SpeechServiceOptions = {}) {
    this.options = options;
    this.lang = options.lang || "en";
  }

  public setLang(lang: string) {
    this.lang = lang;
    if (this.recognition) {
      this.recognition.lang = this.getBcp47Lang(lang);
    }
  }

  private getBcp47Lang(lang: string): string {
    switch (lang) {
      case "te": return "te-IN";
      case "hi": return "hi-IN";
      default: return "en-IN";
    }
  }

  public start(onTranscriptCallback?: (text: string, isFinal: boolean) => void) {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech recognition not supported in this browser.");
      if (this.options.onError) {
        this.options.onError(new Error("Speech recognition not supported"));
      }
      return false;
    }

    try {
      if (this.recognition) {
        try { this.recognition.stop(); } catch (e) {}
      }

      const rec = new SpeechRecognition();
      rec.lang = this.getBcp47Lang(this.lang);
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.continuous = true;

      rec.onstart = () => {
        this.isListening = true;
        if (this.options.onStart) this.options.onStart();
      };

      rec.onresult = (event: any) => {
        let interim = "";
        let final = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const item = event.results[i];
          const text = item[0]?.transcript || "";
          if (item.isFinal) {
            final += text;
          } else {
            interim += text;
          }
        }

        const fullText = final || interim;
        const lower = fullText.toLowerCase();

        // Wake word detection
        if (lower.includes("bhumitra") || lower.includes("భూమిత్ర") || lower.includes("भूमिमित्र") || lower.includes("hey bhumitra")) {
          if (this.options.onWakeWord) {
            this.options.onWakeWord();
          }
        }

        if (onTranscriptCallback) {
          onTranscriptCallback(fullText, !!final);
        }
        if (this.options.onResult) {
          this.options.onResult(fullText, !!final);
        }
      };

      rec.onerror = (e: any) => {
        console.warn("Speech recognition error:", e);
        if (this.options.onError) this.options.onError(e);
      };

      rec.onend = () => {
        this.isListening = false;
        if (this.options.onEnd) this.options.onEnd();
      };

      rec.start();
      this.recognition = rec;
      return true;
    } catch (e) {
      console.error("Failed to start speech recognition:", e);
      this.isListening = false;
      if (this.options.onError) this.options.onError(e);
      return false;
    }
  }

  public stop() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {}
      this.recognition = null;
    }
    this.isListening = false;
    if (this.options.onEnd) this.options.onEnd();
  }

  public getIsListening() {
    return this.isListening;
  }
}

export const speechServiceInstance = new SpeechService();
