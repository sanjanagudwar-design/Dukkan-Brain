import { useState } from 'react';
import {
  Plus,
  X,
  CreditCard,
  Users,
  ShoppingCart,
  FileText,
  Package,
} from 'lucide-react';

const ACTIONS = [
  {
    id: 'udhaari',
    label: 'Udhaari',
    icon: CreditCard,
    color: 'bg-red-500 hover:bg-red-600',
  },
  {
    id: 'customers',
    label: 'Customer',
    icon: Users,
    color: 'bg-emerald-500 hover:bg-emerald-600',
  },
  {
    id: 'orders',
    label: 'Order',
    icon: ShoppingCart,
    color: 'bg-violet-500 hover:bg-violet-600',
  },
  {
    id: 'billing',
    label: 'Bill',
    icon: FileText,
    color: 'bg-blue-500 hover:bg-blue-600',
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: Package,
    color: 'bg-[#FF6B00] hover:bg-orange-600',
  },
];

export default function QuickActions({ onTriggerAction }) {
  const [open, setOpen] = useState(false);

  const handleSelect = (pageId) => {
    setOpen(false);
    onTriggerAction(pageId);
  };

  return (
    <div className="no-print fixed right-6 bottom-24 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="flex flex-col items-end gap-2.5">
          {ACTIONS.map(({ id, label, icon: Icon, color }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              className="group flex items-center gap-2.5"
            >
              <span className="rounded-xl border border-zinc-200 bg-white px-3 py-1 text-xs font-bold text-zinc-800 shadow-md transition group-hover:bg-zinc-50">
                {label}
              </span>
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg transition group-hover:scale-105 ${color}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Quick Actions"
        title="Quick Actions"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF6B00] text-white shadow-lg shadow-orange-500/30 transition hover:scale-105 hover:bg-orange-600"
      >
        {open ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
      </button>
    </div>
  );
}
