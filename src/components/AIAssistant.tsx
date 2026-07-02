import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Product } from '../types';
import { 
  Sparkles, Send, X, MessageSquare, Volume2, VolumeX, Mic, MicOff, ShoppingCart, HelpCircle 
} from 'lucide-react';

interface AIAssistantProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onOpenProductQuickView: (product: Product) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function AIAssistant({ 
  products, 
  onAddToCart, 
  onOpenProductQuickView,
  isOpen, 
  onClose 
}: AIAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: "Welcome to the Aero Elite Experience. I am your concierge AI Shopping Assistant. Looking for an absolute pinnacle in laptops, smartphones, cameras, or custom setups? Let me guide you to perfection.",
      timestamp: new Date(),
      suggestedProducts: [products[0], products[1], products[8]] // Titanium phone, Carbon laptop, Leica camera
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceOn, setIsVoiceOn] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Voice Speech Synthesis
  const speakText = (text: string) => {
    if (!isVoiceOn || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    // Strip markdown chars from text before speaking
    const cleanText = text.replace(/[*#_`~]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;
    
    // Try to find a premium male/female english voice
    const voices = window.speechSynthesis.getVoices();
    const premiumVoice = voices.find(v => v.lang.includes('en-US') && v.name.includes('Natural'));
    if (premiumVoice) {
      utterance.voice = premiumVoice;
    }
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputValue;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInputValue('');
    setIsLoading(true);

    try {
      // Call our backend Express server-side Gemini endpoint!
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          history: messages.map(m => ({
            role: m.sender === 'user' ? 'user' : 'model',
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error('API server unavailable');
      }

      const data = await response.json();
      
      // Parse matches to find which of our real products were mentioned
      const matchedProducts: Product[] = [];
      const lowercaseAns = data.reply.toLowerCase();
      products.forEach(p => {
        if (lowercaseAns.includes(p.name.toLowerCase()) || 
            lowercaseAns.includes(p.brand.toLowerCase()) || 
            lowercaseAns.includes(p.category.toLowerCase().slice(0, -1))) {
          if (!matchedProducts.find(item => item.id === p.id)) {
            matchedProducts.push(p);
          }
        }
      });

      const aiMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'ai',
        text: data.reply,
        timestamp: new Date(),
        suggestedProducts: matchedProducts.slice(0, 3) // suggest at most 3
      };

      setMessages(prev => [...prev, aiMsg]);
      speakText(data.reply);
    } catch (err) {
      // Fallback response with offline/mock assistant logic if backend is launching or error
      setTimeout(() => {
        const query = textToSend.toLowerCase();
        let reply = "I apologize, our secure neural core is temporarily synchronizing. Let me suggest some of our highest-rated products based on your query:";
        let matched: Product[] = [];

        if (query.includes('phone') || query.includes('mobile') || query.includes('titanium')) {
          matched = products.filter(p => p.category === 'Smartphones');
          reply = "The Aero X15 Pro Titanium is currently our premier hand-held. Outfitted with Titanium Grade 5 and a 200MP Triple Camera. Would you like to review its technical spec sheet?";
        } else if (query.includes('laptop') || query.includes('notebook') || query.includes('work')) {
          matched = products.filter(p => p.category === 'Laptops');
          reply = "I highly recommend the AeroBook Carbon 16. It weighs only 1.4kg with forged carbon, yet packs an Intel Core Ultra 9 and an RTX 4070. What specifications are crucial to your work?";
        } else if (query.includes('camera') || query.includes('photo') || query.includes('leica')) {
          matched = products.filter(p => p.category === 'Cameras');
          reply = "The Leica Lux Vintage Q3 is unmatched for creative masters. Hand-assembled in Germany, features a 60MP Full-Frame sensor and the legendary Summilux 28mm lens.";
        } else if (query.includes('game') || query.includes('pc') || query.includes('playstation') || query.includes('console')) {
          matched = products.filter(p => p.category === 'Gaming PCs' || p.category === 'Gaming Consoles');
          reply = "For ultimate desktop speed, our Zenith Apex PC is liquid-cooled with an RTX 4090. For direct visual console gaming, the X-Console Prime Pro delivers 120 FPS at 4K.";
        } else {
          matched = [products[0], products[1], products[8]];
          reply = "Here is a list of our absolute best sellers of the season, representing the highest standards of materials and visual architecture:";
        }

        const aiMsg: ChatMessage = {
          id: Math.random().toString(),
          sender: 'ai',
          text: reply,
          timestamp: new Date(),
          suggestedProducts: matched.slice(0, 3)
        };
        setMessages(prev => [...prev, aiMsg]);
        speakText(reply);
      }, 700);
    } finally {
      setIsLoading(false);
    }
  };

  // Mock voice listening mechanism
  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Voice recognition is not supported in this iframe/browser. Falling back to keyphrase prompts!");
      return;
    }
    
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    // Standard SpeechRecognition setup
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleSendMessage(undefined, transcript);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[580px] frosted-glass rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden font-sans animate-scaleIn">
      {/* Header */}
      <header className="px-5 py-4 bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-white text-sm block">Aero Concierge AI</span>
            <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Neural Core Online
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* TTS voice button */}
          <button 
            onClick={() => {
              const nextVal = !isVoiceOn;
              setIsVoiceOn(nextVal);
              if (!nextVal) window.speechSynthesis.cancel();
            }}
            className={`p-1.5 rounded-md transition-all ${isVoiceOn ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}
            title={isVoiceOn ? "Deactivate voice speaking" : "Activate voice speaking"}
          >
            {isVoiceOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none font-medium' 
                : 'bg-slate-800/40 border border-slate-800 text-slate-200 rounded-bl-none'
            }`}>
              {/* Message text */}
              <p>{msg.text}</p>
              
              {/* Suggested products cards rendered inside chat message */}
              {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                <div className="mt-3.5 space-y-2">
                  <span className="text-[10px] text-blue-400 font-bold tracking-wider uppercase block">RECOMMENDED SPECIMENS:</span>
                  {msg.suggestedProducts.map(p => (
                    <div 
                      key={p.id} 
                      className="flex items-center justify-between p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer group"
                      onClick={() => onOpenProductQuickView(p)}
                    >
                      <div className="flex items-center gap-2">
                        <img 
                          src={p.images[0]} 
                          alt={p.name} 
                          className="w-8 h-8 rounded-lg object-cover" 
                        />
                        <div className="text-left">
                          <span className="font-bold text-[11px] text-white block group-hover:text-blue-400 transition-all">{p.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono">${p.price.toLocaleString()}</span>
                        </div>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(p);
                        }}
                        className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-600 hover:text-white transition-all"
                        title="Add directly to cart"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800/20 border border-slate-800 text-slate-400 rounded-2xl rounded-bl-none p-3 text-xs flex items-center gap-2">
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </span>
              <span>Consulting inventory neural cores...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts buttons */}
      <div className="px-4 py-2 border-t border-slate-800/40 flex gap-2 overflow-x-auto scrollbar-none bg-slate-950/20">
        {[
          'Best gaming setups?',
          'Suggest a premium laptop',
          'Details on Leica Q3 camera',
        ].map((prompt, index) => (
          <button
            key={index}
            onClick={() => handleSendMessage(undefined, prompt)}
            className="whitespace-nowrap px-3 py-1 bg-slate-800/40 border border-slate-800/60 text-[10px] text-slate-300 rounded-full hover:bg-blue-500/10 hover:text-blue-400 transition-all font-medium"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input controls form */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-800/60 bg-slate-950/50 flex gap-2 items-center">
        {/* Mic button */}
        <button 
          type="button"
          onClick={toggleListening}
          className={`p-2.5 rounded-xl transition-all ${
            isListening 
              ? 'bg-red-500/20 text-red-400 animate-pulse border border-red-500/30' 
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }`}
          title="Speak to the AI Concierge"
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <input 
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder={isListening ? "Listening closely..." : "Ask Aero Assistant about specifications..."}
          className="flex-1 bg-slate-900 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs text-white focus:border-blue-500 outline-none placeholder-slate-500 transition-all"
        />

        <button 
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 text-white disabled:opacity-40 transition-all hover:brightness-110 flex items-center justify-center shadow-lg"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
