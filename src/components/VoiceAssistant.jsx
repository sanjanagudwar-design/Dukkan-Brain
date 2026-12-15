import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Send, X } from 'lucide-react';
import { formatINR } from '../lib/format';
import { getStoreMetrics } from '../lib/store';

function interpretCommand(rawText, store, onNavigate) {
  const text = rawText.trim().toLowerCase();
  const m = getStoreMetrics(store);

  if (!text) return '';

  if (/(hello|hi|namaste|namaskar|hey)/.test(text)) {
    return `Namaste! I'm DukaanBrain. Today's revenue is ${formatINR(m.todayRevenue)} across ${m.todayOrders.length} order(s). Ask me about revenue, low stock, pending bills, or say "open billing".`;
  }

  if (/(open|go to|show)\s+(dashboard|home)/.test(text)) {
    onNavigate('dashboard');
    return 'Switched to Dashboard.';
  }
  if (/(open|go to|show)\s+(inventory|stock|products)/.test(text)) {
    onNavigate('inventory');
    return 'Opened Inventory.';
  }
  if (/(open|go to|show)\s+(billing|invoice|bills)/.test(text)) {
    onNavigate('billing');
    return 'Opened Billing.';
  }
  if (/(open|go to|show)\s+(orders)/.test(text)) {
    onNavigate('orders');
    return 'Opened Orders.';
  }
  if (/(open|go to|show)\s+(customers)/.test(text)) {
    onNavigate('customers');
    return 'Opened Customers.';
  }
  if (/(open|go to|show)\s+(udhaari|udhar|khata|credit)/.test(text)) {
    onNavigate('udhaari');
    return 'Opened Udhaari.';
  }
  if (/(open|go to|show)\s+(analytics|reports|insights)/.test(text)) {
    onNavigate('analytics');
    return 'Opened Analytics.';
  }

  if (/(udhaari|udhar|khata|credit)/.test(text)) {
    if (m.pendingUdhaari.length === 0) {
      return 'There is no pending udhaari right now.';
    }
    return `Pending Udhaari: ${formatINR(m.pendingUdhaariAmount)} across ${m.pendingUdhaari.length} customer(s).`;
  }

  if (/(today|aaj|bikri|revenue|sales|kamai)/.test(text)) {
    return `Today's revenue: ${formatINR(m.todayRevenue)} (${m.todayOrders.length} orders). Total revenue: ${formatINR(m.totalRevenue)} across ${m.activeOrders.length} orders.`;
  }

  if (/(low stock|stock|inventory|kam|saman)/.test(text)) {
    if (store.products.length === 0) {
      return 'Your inventory is empty right now. Go to Inventory to add your first product.';
    }
    if (m.lowStockProducts.length === 0) {
      return `All ${store.products.length} products are well stocked!`;
    }
    const list = m.lowStockProducts
      .slice(0, 4)
      .map((p) => `${p.name} (${p.stock} ${p.unit})`)
      .join(', ');
    return `${m.lowStockProducts.length} low-stock item(s): ${list}.`;
  }

  if (/(pending|unpaid|udhar|baaki|bill|invoice)/.test(text)) {
    if (m.pendingInvoices.length === 0) {
      return 'Great news — there are no pending unpaid invoices.';
    }
    return `You have ${m.pendingInvoices.length} pending invoice(s) totaling ${formatINR(m.pendingAmount)}.`;
  }

  if (/(summary|status|report|hisab)/.test(text)) {
    return `Business Summary: ${store.products.length} products (${m.lowStockProducts.length} low stock), ${store.customers.length} customers, ${store.orders.length} orders, total revenue ${formatINR(m.totalRevenue)}.`;
  }

  return `I heard "${rawText}". Try asking: "today revenue", "low stock", "pending bills", "summary", or "open inventory".`;
}

export default function VoiceAssistant({ store, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState([]);
  const recognitionRef = useRef(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const submitCommand = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = interpretCommand(trimmed, store, onNavigate);
    setMessages((prev) => [
      ...prev,
      { id: Date.now() + 'u', role: 'user', text: trimmed },
      { id: Date.now() + 'a', role: 'assistant', text: reply },
    ]);
    setInput('');
  };

  const handleVoiceToggle = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 's',
          role: 'assistant',
          text: 'Voice recognition is not supported in this browser. Type your command below instead.',
        },
      ]);
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      setListening(false);
      if (transcript) submitCommand(transcript);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  return (
    <div className="no-print fixed right-6 bottom-6 z-40">
      {open && (
        <div className="mb-3 w-80 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl sm:w-96">
          {/* Header */}
          <div className="flex items-center justify-between bg-zinc-950 px-5 py-4 text-white">
            <div>
              <h3 className="text-sm font-black tracking-tight">DukaanBrain</h3>
              <p className="text-xs text-zinc-400">Voice + Text Assistant</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              aria-label="Close assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="max-h-64 min-h-40 space-y-2.5 overflow-y-auto p-4">
            {messages.length === 0 ? (
              <div className="flex h-32 flex-col items-center justify-center text-center">
                <p className="text-sm font-semibold text-zinc-800">
                  Say &apos;Hello&apos; or type a command
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Hindi • Marathi • English
                </p>
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-zinc-950 text-white'
                        : 'bg-zinc-100 text-zinc-800'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitCommand(input);
            }}
            className="flex items-center gap-2 border-t border-zinc-100 p-3"
          >
            <button
              type="button"
              onClick={handleVoiceToggle}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                listening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
              title={listening ? 'Stop listening' : 'Speak command'}
              aria-label="Toggle microphone"
            >
              {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a command..."
              className="h-9 flex-1 rounded-xl bg-zinc-100 px-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:ring-2 focus:ring-[#FF6B00]/40"
            />
            <button
              type="submit"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white transition hover:bg-orange-600"
              aria-label="Send command"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Voice Assistant"
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF6B00] text-sm font-black tracking-tight text-white shadow-lg shadow-orange-500/30 transition hover:scale-105 hover:bg-orange-600"
      >
        AI
      </button>
    </div>
  );
}
