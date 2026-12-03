import { useState, useRef } from "react";
import { useReactMediaRecorder } from "react-media-recorder";
import { Mic, MicOff, Loader2, Volume2, VolumeX, Square, Languages } from "lucide-react";

/**
 * VoiceInput Component
 *
 * Drop-in voice input component for multilingual RAG queries.
 * Supports: English, Hindi, Kannada, Tamil
 */
export default function VoiceInput({
  onQueryReceived,
  apiBaseUrl = "http://127.0.0.1:5000",
  language: externalLanguage,
  onLanguageChange
}) {
  const [localLanguage, setLocalLanguage] = useState("english");
  const language = externalLanguage ?? localLanguage;
  const setLanguage = onLanguageChange ?? setLocalLanguage;

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [hasAudio, setHasAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  const languages = [
    { value: "english", label: "English", flag: "🇬🇧" },
    { value: "hindi", label: "हिन्दी", flag: "🇮🇳" },
    { value: "kannada", label: "ಕನ್ನಡ", flag: "🇮🇳" },
    { value: "tamil", label: "தமிழ்", flag: "🇮🇳" },
  ];

  const handleStop = async (blobUrl, blob) => {
    if (!blob || blob.size === 0) {
      setError("No audio recorded. Please try again.");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", blob, "recording.webm");
      formData.append("target_lang", language);

      const response = await fetch(`${apiBaseUrl}/process-audio`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to process audio");
      }

      const data = await response.json();

      if (data.audio_base64 && audioRef.current) {
        audioRef.current.src = `data:audio/mp3;base64,${data.audio_base64}`;
        audioRef.current.muted = isMuted;
        setHasAudio(true);
        audioRef.current.play().catch((e) => console.log("Audio autoplay blocked:", e));
      } else {
        setHasAudio(false);
      }

      if (onQueryReceived) {
        onQueryReceived(
          data.query_text_native,
          data.response_text_native,
          data.sources || []
        );
      }
    } catch (err) {
      console.error("Voice processing error:", err);
      setError(err.message || "Failed to process voice input");
    } finally {
      setIsProcessing(false);
    }
  };

  const { status, startRecording, stopRecording } = useReactMediaRecorder({
    audio: true,
    onStop: handleStop,
  });

  const isRecording = status === "recording";

  const toggleMute = () => {
    const muted = !isMuted;
    setIsMuted(muted);
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  };

  const stopSpeaking = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.removeAttribute("src");
      audioRef.current.load();
    }
    setHasAudio(false);
  };

  return (
    <div className="flex items-center gap-3">
      {/* Language Selector */}
      <div className="relative">
        <Languages size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          disabled={isRecording || isProcessing}
          className="pl-8 pr-4 py-2.5 rounded-xl bg-[#111928] border border-slate-800 text-sm font-medium text-slate-200 outline-none focus:border-teal-500/50 focus:ring-2 ring-teal-500/20 transition-all appearance-none cursor-pointer disabled:opacity-50"
        >
          {languages.map((lang) => (
            <option key={lang.value} value={lang.value} className="bg-[#0f172a] text-slate-100">
              {lang.flag} {lang.label}
            </option>
          ))}
        </select>
      </div>

      {/* Microphone Button */}
      <button
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isProcessing}
        className={`
          p-3 rounded-xl transition-all shadow-lg
          ${isRecording
            ? "bg-rose-600 hover:bg-rose-500 shadow-rose-950/50 text-slate-50 animate-pulse"
            : "bg-teal-600 hover:bg-teal-500 shadow-teal-950/50 text-slate-950"
          }
          disabled:opacity-50 disabled:cursor-not-allowed
        `}
        title={isRecording ? "Stop recording" : "Start voice input"}
      >
        {isProcessing ? (
          <Loader2 size={20} className="animate-spin" />
        ) : isRecording ? (
          <MicOff size={20} />
        ) : (
          <Mic size={20} />
        )}
      </button>

      {hasAudio && (
        <>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute spoken response" : "Mute spoken response"}
            aria-pressed={isMuted}
            title={isMuted ? "Unmute response" : "Mute response"}
            className="p-2.5 rounded-xl bg-[#111928] border border-slate-800 text-slate-300 hover:bg-slate-800 transition-colors"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button
            type="button"
            onClick={stopSpeaking}
            aria-label="Stop spoken response"
            title="Stop speaking"
            className="p-2.5 rounded-xl bg-[#111928] border border-slate-800 text-slate-300 hover:bg-slate-800 transition-colors"
          >
            <Square size={18} />
          </button>
        </>
      )}

      {/* Recording Status Indicator */}
      {isRecording && (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Recording...</span>
        </div>
      )}

      {/* Processing Status */}
      {isProcessing && (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/25">
          <Loader2 size={12} className="animate-spin text-teal-400" />
          <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Processing...</span>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25">
          <span className="text-xs font-medium text-rose-400">{error}</span>
        </div>
      )}

      {/* Hidden Audio Element for Playback */}
      <audio
        ref={audioRef}
        className="hidden"
        onEnded={() => setHasAudio(false)}
      />
    </div>
  );
}
