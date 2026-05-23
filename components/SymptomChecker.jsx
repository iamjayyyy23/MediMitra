"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Mic,
  Send,
  Bot,
  AlertCircle,
  Sparkles,
  Languages,
  Phone,
} from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function SymptomChecker({ onSpecialistDetected }) {
  const [symptoms, setSymptoms] = useState("");
  const [interim, setInterim] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [shouldAnalyze, setShouldAnalyze] = useState(false);
  const [recognitionLang, setRecognitionLang] = useState('en-US');
  const [isEmergency, setIsEmergency] = useState(false);

  const handleAnalyze = async () => {
    if (!symptoms.trim()) return;

    setLoading(true);
    setResult("");
    setIsEmergency(false);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          symptoms,
          language: recognitionLang === 'bn-BD' ? 'bn' : 'en',
        }),
      });

      const data = await res.json();

      if (data.success) {
        setResult(data.response);
        setIsEmergency(!!data.isEmergency);
        if (data.specialist && onSpecialistDetected) {
          onSpecialistDetected(data.specialist);
        }
      } else {
        setResult("Failed to analyze symptoms.");
      }
    } catch (error) {
      setResult("Something went wrong.");
    }

    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (shouldAnalyze && !isListening && symptoms.trim() !== "") {
      handleAnalyze();
      setShouldAnalyze(false);
    }
  }, [shouldAnalyze, isListening, symptoms]);

  const isHoldingButton = useRef(false);

  const startListening = () => {
    if (isListening) return;
    isHoldingButton.current = true;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support voice input.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = recognitionLang;
    window.speechRecognitionInstance = recognition;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => {
      setInterim("");
      if (isHoldingButton.current) {
        try {
          recognition.start();
        } catch (e) {
          setIsListening(false);
        }
      } else {
        setIsListening(false);
        setShouldAnalyze(true);
      }
    };
    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      if (event.error === 'network') {
        alert("Speech recognition network error. This browser may not support cloud-based voice dictation, or your connection is unstable.");
      } else if (event.error === 'not-allowed' || event.error === 'not-supported') {
        alert("Microphone access denied. Please check your browser permissions.");
      }
      isHoldingButton.current = false;
      setIsListening(false);
    };

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      if (finalTranscript) {
        setSymptoms((prev) => prev + (prev ? " " : "") + finalTranscript);
      }
      setInterim(interimTranscript);
    };

    recognition.start();
  };

  const stopListening = () => {
    isHoldingButton.current = false;
    if (window.speechRecognitionInstance) {
      window.speechRecognitionInstance.stop();
    }
  };

  return (
    <section
      id="symptom-checker"
      className="py-24 relative"
    >
      {/* Background glow wrapper to prevent mobile overflow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/5 rounded-[100%] blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            <Sparkles className="h-4 w-4" />
            Core Feature
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            AI Symptom Checker
          </h2>

          <p className="text-lg text-muted-foreground">
            Describe how you are feeling. Our advanced AI will analyze
            your symptoms and provide immediate guidance in your
            preferred language.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-8">
          
          {/* Input Area */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-6 shadow-2xl relative overflow-hidden group h-[450px] flex flex-col"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

            <div className="relative z-10 flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">
                  Describe Symptoms
                </span>
              </div>

              <button 
                onClick={() => setRecognitionLang(prev => prev === 'en-US' ? 'bn-BD' : 'en-US')}
                className="flex items-center gap-2 bg-secondary/80 border border-border px-3 py-1.5 rounded-full hover:bg-secondary transition-colors cursor-pointer"
              >
                <Languages className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground">
                  {recognitionLang === 'en-US' ? 'EN' : 'BN'}
                </span>
              </button>
            </div>

            <textarea
              value={symptoms + (interim ? (symptoms ? " " : "") + interim : "")}
              onChange={(e) => setSymptoms(e.target.value)}
              className="w-full flex-1 bg-secondary/50 border border-border/50 rounded-2xl p-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none mb-4"
              placeholder={
                recognitionLang === 'en-US' 
                  ? "E.g., I have been experiencing a mild headache and fever for the past two days..." 
                  : "যেমন: আমার গত দুই দিন ধরে হালকা মাথাব্যথা এবং জ্বর হচ্ছে..."
              }
            ></textarea>

            <div className="flex justify-between items-center">
              <button 
                onMouseDown={startListening}
                onMouseUp={stopListening}
                onMouseLeave={stopListening}
                onTouchStart={startListening}
                onTouchEnd={stopListening}
                type="button"
                className={`flex items-center gap-2 border px-4 py-2.5 rounded-xl select-none transition-all duration-200 transform ${
                  isListening 
                    ? 'bg-red-500/10 border-red-500/30 text-red-400 scale-95 shadow-[0_0_15px_rgba(239,68,68,0.3)]' 
                    : 'bg-secondary border-border text-foreground hover:bg-secondary/80 hover:scale-105 active:scale-95'
                }`}
              >
                <Mic className={`h-5 w-5 ${isListening ? 'text-red-400 animate-pulse' : 'text-primary'}`} />
                <span className="text-sm font-medium">
                  {isListening ? 'Listening...' : 'Hold to Speak'}
                </span>
              </button>

              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] disabled:opacity-50"
              >
                <span>
                  {loading ? "Analyzing..." : "Analyze"}
                </span>

                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* AI Analysis */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 flex flex-col gap-4 h-[450px]"
          >
            <div className="bg-card/80 backdrop-blur-xl border border-primary/20 rounded-3xl p-6 shadow-lg shadow-primary/5 h-full relative overflow-hidden flex flex-col">
              
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>

              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/20 p-2 rounded-lg">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>

                <h3 className="font-bold text-foreground">
                  AI Analysis
                </h3>
              </div>

              {loading ? (
                <div className="space-y-4 flex-1">
                  <div className="animate-pulse flex gap-4">
                    <div className="rounded-full bg-secondary h-10 w-10 shrink-0"></div>

                    <div className="flex-1 space-y-2 py-1">
                      <div className="h-2 bg-secondary rounded w-3/4"></div>
                      <div className="h-2 bg-secondary rounded"></div>
                      <div className="h-2 bg-secondary rounded w-5/6"></div>
                    </div>
                  </div>
                </div>
              ) : result ? (
                <div className="flex-1 overflow-y-auto pr-2 text-sm text-muted-foreground leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-1 [&>p]:mb-2 [&_strong]:text-foreground [&_strong]:font-bold styled-scrollbars">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex-1 text-sm text-muted-foreground">
                  Your AI-generated healthcare analysis will appear here.
                </div>
              )}

              {/* Dynamic Emergency Alert */}
              {isEmergency ? (
                <div className="mt-4 bg-red-950/60 border border-red-500 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0 shadow-[0_0_30px_rgba(239,68,68,0.3)] animate-pulse">
                  <div className="flex items-start gap-3 w-full">
                    <AlertCircle className="h-6 w-6 text-red-500 shrink-0 mt-0.5 animate-bounce" />
                    <div>
                      <h4 className="text-base font-bold text-red-400 mb-1">
                        CRITICAL MEDICAL EMERGENCY DETECTED!
                      </h4>
                      <p className="text-xs text-red-200/90 leading-relaxed">
                        Your symptoms suggest a highly critical or life-threatening situation. Please take immediate action.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto shrink-0 mt-2 md:mt-0">
                    <a
                      href="tel:108"
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-colors shadow-lg shadow-red-900/50"
                    >
                      <Phone className="h-4 w-4" />
                      Call 108 Now
                    </a>
                    <a
                      href="https://www.google.com/maps/search/hospital+near+me"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-secondary border border-red-500/50 hover:bg-red-950/50 text-red-200 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors"
                    >
                      Find Nearest ER
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3 shrink-0">
                  <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-red-400 mb-1">
                      Emergency Detection Active
                    </h4>
                    <p className="text-xs text-red-400/80">
                      AI will immediately alert you if critical symptoms
                      are detected requiring urgent care.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          This AI assessment is for informational purposes only and
          not a substitute for professional medical advice.
        </p>
      </div>
    </section>
  );
}