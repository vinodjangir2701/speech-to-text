
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mic,
  ArrowUp,
  Plus,
  StopCircle,
} from "lucide-react";




export default function ChatInput() {

  const [message, setMessage] = useState("");
  const speechRef = useRef(null)
  const textareaRef = useRef();
  const transcriptRef = useRef("");
  const [listening, setListening] = useState(false)

  const [speechError, setSpeechError] = useState("");



  useEffect(() => {
    textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 300)}px`
  }, [message])



  // event configure
  const setupRecognitionEvents = (recognition) => {
    recognition.onstart = () => {
      setListening(true)
    }
    recognition.onend = () => {
      setListening(false)
      speechRef.current = null;
    }
    recognition.onresult = (e) => {
      let interimTranscript = ""

      for (let i = e.resultIndex; i < e.results.length; i++) {
        const result = e.results[i];
        if (result.isFinal) {
          transcriptRef.current += result[0].transcript + " ";
        } else {
          interimTranscript += result[0].transcript;
        }
      }
      setMessage(transcriptRef.current + interimTranscript);
    };
    recognition.onerror = (e) => {

      const errorMessages = {
        "not-allowed": "Microphone permission denied.",
        "no-speech": "No speech detected.",
        "network": "Network connection error.",
        "audio-capture": "Microphone not found.",
      }

      setSpeechError(
        errorMessages[e.error]
      )

      setListening(false);
    };
  }

  // instance banana
  const startRecording = () => {

    transcriptRef.current = message;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition(); // construtor
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.lang = "hi-IN", "en-IN";

    speechRef.current = recognition;
    setupRecognitionEvents(recognition);
    recognition.start();
  }


  // stop krna 
  const stopRecording = () => {
    if (speechRef.current) {
      speechRef.current.stop();
    }
  }

  const handleSend = () => {
    if (!message.trim()) return;

    if (speechRef.current) {
      speechRef.current.stop();
    }

    setMessage("");
    textareaRef.current?.focus();
    textareaRef.current.style.height = "auto";
  };


  const onkeyTextHandel = (e) => {
    if (e.key == "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
      setMessage("");
      textareaRef.current.style.height = "auto";
    }
  }


  return (
    <div className="chat-wrapper">
      <div className="chat-input">

        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message..."
          rows={1}
          onKeyDown={(e) => onkeyTextHandel(e)}
        />


        <div className="input-actions">

          <button type="button" aria-label="Add">
            <Plus size={21} />
          </button>

          {
            listening &&
            <div className="voice-wave">
              {Array.from({ length: 100 }).map((_, index) => (
                <span
                  key={index}
                  style={{ animationDelay: `${index * 0.08}s` }}
                />
              ))}
            </div>
          }

          <div className="right-actions">

            <button
              type="button"
              onClick={listening ? stopRecording : startRecording}
              aria-label="Microphone"
              className="mic-button"
            >
              {
                listening ? <StopCircle size={21} /> : <Mic size={21} />
              }

            </button>

            <button
              type="button"
              aria-label="Send"
              className="send-button"
              onClick={handleSend}
              disabled={!message.trim()}
            >
              <ArrowUp size={21} />
            </button>

          </div>

        </div>
      </div>
      <div>
        {
          speechError && (
            <p className="speech-error text-center mt-2">
              {speechError}
            </p>
          )
        }
      </div>
    </div>
  );
}
