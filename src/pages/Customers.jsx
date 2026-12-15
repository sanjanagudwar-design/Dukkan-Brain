import { useEffect, useState } from 'react';
import { Users, Plus, Search, Pencil, Trash2, Phone, Mail, MapPin } from 'lucide-react';
import Modal from '../components/Modal';
import { createId, formatINR } from '../lib/format';

const EMPTY_CUSTOMER = {
  name: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
};

export default function Customers({
  customers,
  orders,
  openModalSignal,
  onSaveCustomer,
  onDeleteCustomer,
}) {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CUSTOMER);

  useEffect(() => {
    if (openModalSignal > 0) {
      setEditingId(null);
      setForm(EMPTY_CUSTOMER);
      setModalOpen(true);
    }
  }, [openModalSignal]);

  const filtered = customers.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      (c.phone || '').toLowerCase().includes(q) ||
      (c.email || '').toLowerCase().includes(q)
    );
  });

  const getCustomerStats = (name) => {
    const matched = orders.filter(
      (o) =>
        o.status !== 'Cancelled' &&
        o.customerName.trim().toLowerCase() === name.trim().toLowerCase()
    );
    const spend = matched.reduce((s, o) => s + (Number(o.total) || 0), 0);
    return { count: matched.length, spend };
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_CUSTOMER);
    setModalOpen(true);
  };

  const openEdit = (customer) => {
    setEditingId(customer.id);
    setForm({
      name: customer.name,
      phone: customer.phone || '',
      email: customer.email || '',
      address: customer.address || '',
      notes: customer.notes || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSaveCustomer({
      id: editingId || createId('CST'),
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      notes: form.notes.trim(),
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-950 lg:text-4xl">
            Customers
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {customers.length} {customers.length === 1 ? 'customer' : 'customers'}
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Plus className="h-4 w-4" />
          Add Customer
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search customers..."
          className="w-full rounded-2xl border border-zinc-200 bg-zinc-100/70 py-3 pr-4 pl-11 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-[#FF6B00] focus:bg-white"
        />
      </div>

      {/* Empty State or Cards */}
      {customers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-[#FF6B00]">
            <Users className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-black text-zinc-950">No customers yet</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Add your first customer to build your customer base
          </p>
          <button
            type="button"
            onClick={openAdd}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <Plus className="h-4 w-4" />
            Add Customer
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500">
          No customers match &ldquo;{query}&rdquo;
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((c) => {
            const stats = getCustomerStats(c.name);
            return (
              <div
                key={c.id}
                className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-black text-zinc-950">{c.name}</h3>
                      <p className="text-xs font-semibold text-[#FF6B00]">
                        {stats.count} orders · {formatINR(stats.spend)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(c)}
                        className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800"
                        aria-label="Edit customer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteCustomer(c.id)}
                        className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete customer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 space-y-1 text-xs text-zinc-500">
                    {c.phone && (
                      <p className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-zinc-400" />
                        {c.phone}
                      </p>
                    )}
                    {c.email && (
                      <p className="flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-zinc-400" />
                        {c.email}
                      </p>
                    )}
                    {c.address && (
                      <p className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                        {c.address}
                      </p>
                    )}
                  </div>
                </div>

                {c.notes && (
                  <p className="mt-3 border-t border-zinc-100 pt-3 text-xs text-zinc-400">
                    {c.notes}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Customer Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Customer' : 'Add Customer'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Name *
            </label>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Customer full name"
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Phone
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 ..."
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Address
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Address"
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Notes
            </label>
            <textarea
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Payment preferences, credit terms..."
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm outline-none focus:border-[#FF6B00]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#FF6B00] py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            {editingId ? 'Save Changes' : 'Add Customer'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
