

import React, { useState, useRef, useEffect } from 'react';
// Fix: Import TranslationKey to correctly type suggestions and resolve 'translations' not found error.
import { useLanguage, TranslationKey } from '../contexts/LanguageContext';
import { GoogleGenAI } from '@google/genai';

type Message = {
  id: number;
  text: string;
  sender: 'user' | 'ai';
};

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

// @ts-ignore
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
// Fix: Use 'any' type for 'recognition' to resolve the 'SpeechRecognition' type error, as the name is shadowed by the constant above.
let recognition: any | null = null;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
}

const SymptomCheckerPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: t('initialAiMessage'), sender: 'ai' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!recognition) return;
    
    recognition.lang = language === 'hi' ? 'hi-IN' : language === 'pu' ? 'pa-IN' : 'en-US';

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputValue(transcript);
      handleSendMessage(transcript);
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
    };
    
    recognition.onend = () => {
      setIsListening(false);
    };
    
  }, [language]);


  const handleSendMessage = async (text: string) => {
    const userMessageText = text.trim();
    if (!userMessageText || isLoading) return;

    const newUserMessage: Message = {
      id: Date.now(),
      text: userMessageText,
      sender: 'user',
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userMessageText,
        config: {
          systemInstruction: "You are a helpful and cautious medical symptom checker for a rural health app. Your goal is to provide general, easy-to-understand information based on the user's symptoms. You must always include a clear disclaimer in your response that you are not a real doctor and the user should consult a healthcare professional for any medical advice or diagnosis. Do not provide diagnoses or prescribe medicine. Keep responses concise, empathetic, and suitable for a non-medical audience. Respond in the same language as the user's query if possible.",
        },
      });
      
      const aiResponseText = response.text;
      
      const newAiMessage: Message = {
        id: Date.now() + 1,
        text: aiResponseText,
        sender: 'ai',
      };
      setMessages(prev => [...prev, newAiMessage]);

    } catch (error) {
      console.error("Error calling Gemini API:", error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting right now. Please try again later.",
        sender: 'ai',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    handleSendMessage(suggestion);
  };
  
  const handleMicClick = () => {
    if (!recognition) {
        alert("Speech recognition is not supported in this browser.");
        return;
    }
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  // Fix: Use the imported TranslationKey to correctly type the suggestions array.
  const suggestions: TranslationKey[] = ['fever', 'cough', 'headache'];

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 flex flex-col h-screen">
      <header className="p-4 flex items-center sticky top-0 bg-white shadow-sm z-10 border-b border-slate-200">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100" aria-label={t('back')}>
          <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-slate-700" />
        </button>
        <div className="flex items-center ml-4">
          <Icon path="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" className="w-6 h-6 text-blue-500 mr-2" />
          <h1 className="text-xl font-bold text-slate-800">{t('symptomChecker')}</h1>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-3 rounded-lg max-w-[85%] ${msg.sender === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-white text-slate-800 rounded-bl-none shadow-sm flex items-start space-x-2'}`}>
              {msg.sender === 'ai' && (
                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <Icon path="M20,6H16L15,3H9L8,6H4C2.9,6 2,6.9 2,8V20C2,21.1 2.9,22 4,22H20C21.1,22 22,21.1 22,20V8C22,6.9 21.1,6 20,6M13,14H11V16H13V18H11V20H9V18H7V16H9V14H7V12H9V10H11V12H13V10H15V12H13V14Z" className="w-4 h-4 text-blue-500"/>
                </div>
              )}
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="p-3 rounded-lg bg-white text-slate-800 rounded-bl-none shadow-sm flex items-center space-x-2">
               <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <Icon path="M20,6H16L15,3H9L8,6H4C2.9,6 2,6.9 2,8V20C2,21.1 2.9,22 4,22H20C21.1,22 22,21.1 22,20V8C22,6.9 21.1,6 20,6M13,14H11V16H13V18H11V20H9V18H7V16H9V14H7V12H9V10H11V12H13V10H15V12H13V14Z" className="w-4 h-4 text-blue-500"/>
                </div>
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </main>
      
      <footer className="p-4 bg-white border-t border-slate-200">
        <div className="flex items-center space-x-2 mb-3">
            {suggestions.map(sugg => (
                <button key={sugg} onClick={() => handleSuggestionClick(t(sugg))} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-full hover:bg-blue-100 transition-colors">
                    {t(sugg)}
                </button>
            ))}
        </div>
        <form onSubmit={handleFormSubmit} className="flex items-center space-x-2">
          <input
            type="text"
            value={isListening ? t('listening') : inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t('typeYourSymptoms')}
            className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            disabled={isLoading || isListening}
          />
          <button type="button" onClick={handleMicClick} className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`} aria-label="Voice input">
             <Icon path="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" />
          </button>
          <button type="submit" className="flex-shrink-0 w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors disabled:bg-slate-300" disabled={!inputValue || isLoading}>
            <Icon path="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" className="w-6 h-6"/>
          </button>
        </form>
      </footer>
    </div>
  );
};

export default SymptomCheckerPage;