import { useEffect, useState } from 'react';
import {
  CreditCard,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  Trash2,
  Phone,
} from 'lucide-react';
import Modal from '../components/Modal';
import { createId, formatDisplayDate, formatINR } from '../lib/format';

export default function Udhaari({
  udhaari,
  customers,
  openModalSignal,
  onCreateUdhaari,
  onToggleStatus,
  onDeleteUdhaari,
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState('');

  const openModal = () => {
    setCustomerName('');
    setPhone('');
    setAmount('');
    setDueDate(new Date().toISOString().slice(0, 10));
    setNotes('');
    setModalOpen(true);
  };

  useEffect(() => {
    if (openModalSignal > 0) {
      openModal();
    }
  }, [openModalSignal]);

  const totalPending = udhaari
    .filter((u) => u.status !== 'Settled')
    .reduce((s, u) => s + (Number(u.amount) || 0), 0);
  const totalSettled = udhaari
    .filter((u) => u.status === 'Settled')
    .reduce((s, u) => s + (Number(u.amount) || 0), 0);
  const pendingCount = udhaari.filter((u) => u.status !== 'Settled').length;

  const filtered = udhaari.filter((u) => {
    const matchesStatus =
      filter === 'All' ||
      (filter === 'Pending' ? u.status !== 'Settled' : u.status === 'Settled');
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      u.customerName.toLowerCase().includes(q) ||
      (u.phone || '').toLowerCase().includes(q) ||
      (u.notes || '').toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleCustomerPick = (val) => {
    setCustomerName(val);
    const match = customers.find(
      (c) => c.name.trim().toLowerCase() === val.trim().toLowerCase()
    );
    if (match?.phone) setPhone(match.phone);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !amount) return;
    onCreateUdhaari({
      id: createId('UDH'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      amount: Math.max(0, Number(amount) || 0),
      dueDate,
      notes: notes.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-950 lg:text-4xl">
            Udhaari
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {pendingCount} pending credit {pendingCount === 1 ? 'entry' : 'entries'}
          </p>
        </div>
        <button
          type="button"
          onClick={openModal}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Plus className="h-4 w-4" />
          Add Udhaari
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-zinc-200 bg-white p-5">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
            TOTAL UDHAARI
          </span>
          <div className="mt-2 text-2xl font-black text-zinc-950">
            {formatINR(totalPending + totalSettled)}
          </div>
        </div>
        <div className="rounded-3xl border border-orange-500/20 bg-orange-500/5 p-5">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#FF6B00]">
            PENDING UDHAARI
          </span>
          <div className="mt-2 text-2xl font-black text-[#FF6B00]">
            {formatINR(totalPending)}
          </div>
        </div>
        <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-5">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-green-600">
            SETTLED
          </span>
          <div className="mt-2 text-2xl font-black text-green-600">
            {formatINR(totalSettled)}
          </div>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search udhaari by customer or note..."
            className="w-full rounded-2xl border border-zinc-200 bg-zinc-100/70 py-3 pr-4 pl-11 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-[#FF6B00] focus:bg-white"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 outline-none focus:border-[#FF6B00]"
        >
          <option value="All">All Entries</option>
          <option value="Pending">Pending</option>
          <option value="Settled">Settled</option>
        </select>
      </div>

      {/* Empty State or List */}
      {udhaari.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-[#FF6B00]">
            <CreditCard className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-black text-zinc-950">No udhaari entries yet</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Track customer credit balances and due dates here
          </p>
          <button
            type="button"
            onClick={openModal}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <Plus className="h-4 w-4" />
            Add Udhaari
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500">
          No udhaari records match your search
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((entry) => {
            const settled = entry.status === 'Settled';
            return (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-base font-black text-zinc-950">
                      {entry.customerName}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        settled
                          ? 'bg-green-50 text-green-700'
                          : 'bg-red-50 text-red-600'
                      }`}
                    >
                      {settled ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {entry.status}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                    <span>Date: {entry.dueDate || formatDisplayDate(entry.createdAt)}</span>
                    {entry.phone && (
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {entry.phone}
                      </span>
                    )}
                    {entry.notes && <span>· {entry.notes}</span>}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-lg font-black ${
                      settled ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {formatINR(entry.amount)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleStatus(entry.id)}
                    className="rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
                  >
                    Mark {settled ? 'Pending' : 'Settled'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteUdhaari(entry.id)}
                    className="rounded-xl p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                    aria-label="Delete udhaari"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Udhaari Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Udhaari"
        subtitle="Record customer credit balance"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Customer Name *
            </label>
            <input
              required
              list="udhaari-customer-list"
              type="text"
              value={customerName}
              onChange={(e) => handleCustomerPick(e.target.value)}
              placeholder="e.g. Sneha Joshi"
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
            />
            <datalist id="udhaari-customer-list">
              {customers.map((c) => (
                <option key={c.id} value={c.name} />
              ))}
            </datalist>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Amount (₹) *
              </label>
              <input
                required
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Phone
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 ..."
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Items or payment promise details..."
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm outline-none focus:border-[#FF6B00]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#FF6B00] py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Save Udhaari
          </button>
        </form>
      </Modal>
    </div>
  );
}
