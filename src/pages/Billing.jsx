import { useEffect, useState } from 'react';
import { FileText, Plus, Search, Trash2, Printer, CheckCircle2, Clock } from 'lucide-react';
import Modal from '../components/Modal';
import { calculateDocumentTotals, createId, formatDisplayDate, formatINR } from '../lib/format';

const EMPTY_ITEM = { name: '', qty: 1, price: 0 };

export default function Billing({
  invoices,
  openModalSignal,
  onCreateInvoice,
  onToggleStatus,
  onDeleteInvoice,
}) {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [previewInvoice, setPreviewInvoice] = useState(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [items, setItems] = useState([{ ...EMPTY_ITEM }]);
  const [gstRate, setGstRate] = useState(18);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    if (openModalSignal > 0) {
      setCustomerName('');
      setPhone('');
      setAddress('');
      setItems([{ ...EMPTY_ITEM }]);
      setGstRate(18);
      setDiscount(0);
      setModalOpen(true);
    }
  }, [openModalSignal]);

  const totalInvoiced = invoices.reduce((s, i) => s + (Number(i.total) || 0), 0);
  const totalPaid = invoices
    .filter((i) => i.status === 'Paid')
    .reduce((s, i) => s + (Number(i.total) || 0), 0);
  const totalPending = invoices
    .filter((i) => i.status !== 'Paid')
    .reduce((s, i) => s + (Number(i.total) || 0), 0);

  const filtered = invoices.filter((inv) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      inv.customerName.toLowerCase().includes(q) ||
      inv.invoiceNumber.toLowerCase().includes(q) ||
      (inv.phone || '').toLowerCase().includes(q)
    );
  });

  const totals = calculateDocumentTotals(items, gstRate, discount);
  const canSubmit =
    customerName.trim().length > 0 &&
    items.length > 0 &&
    items.every((it) => it.name.trim().length > 0 && Number(it.qty) > 0);

  const openModal = () => {
    setCustomerName('');
    setPhone('');
    setAddress('');
    setItems([{ ...EMPTY_ITEM }]);
    setGstRate(18);
    setDiscount(0);
    setModalOpen(true);
  };

  const updateItem = (idx, patch) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onCreateInvoice({
      id: createId('INV'),
      invoiceNumber: `INV-${String(invoices.length + 1).padStart(3, '0')}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      items: items.map((it) => ({
        name: it.name.trim(),
        qty: Number(it.qty) || 1,
        price: Number(it.price) || 0,
      })),
      gstRate: Number(gstRate) || 0,
      discount: Number(discount) || 0,
      subtotal: totals.subtotal,
      taxAmount: totals.taxAmount,
      total: totals.total,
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
            Billing
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {invoices.length} {invoices.length === 1 ? 'invoice' : 'invoices'}
          </p>
        </div>
        <button
          type="button"
          onClick={openModal}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Plus className="h-4 w-4" />
          New Invoice
        </button>
      </div>

      {/* 3 Summary KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-zinc-200 bg-white p-5">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
            TOTAL INVOICED
          </span>
          <div className="mt-2 text-2xl font-black text-zinc-950">
            {formatINR(totalInvoiced)}
          </div>
        </div>
        <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-5">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-green-600">
            PAID
          </span>
          <div className="mt-2 text-2xl font-black text-green-600">
            {formatINR(totalPaid)}
          </div>
        </div>
        <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/5 p-5">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-yellow-600">
            PENDING
          </span>
          <div className="mt-2 text-2xl font-black text-yellow-600">
            {formatINR(totalPending)}
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search invoices..."
          className="w-full rounded-2xl border border-zinc-200 bg-zinc-100/70 py-3 pr-4 pl-11 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-[#FF6B00] focus:bg-white"
        />
      </div>

      {/* Empty State or List */}
      {invoices.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-[#FF6B00]">
            <FileText className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-black text-zinc-950">No invoices yet</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Create your first invoice to start billing
          </p>
          <button
            type="button"
            onClick={openModal}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <Plus className="h-4 w-4" />
            New Invoice
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500">
          No invoices match &ldquo;{query}&rdquo;
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inv) => {
            const paid = inv.status === 'Paid';
            return (
              <div
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-black text-zinc-950">
                      {inv.invoiceNumber}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        paid
                          ? 'bg-green-50 text-green-700'
                          : 'bg-yellow-50 text-yellow-700'
                      }`}
                    >
                      {paid ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {inv.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-zinc-700">
                    {inv.customerName}
                    {inv.phone ? ` · ${inv.phone}` : ''}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {formatDisplayDate(inv.createdAt)} · {inv.items.length} item(s) · GST{' '}
                    {inv.gstRate}%
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-lg font-black text-zinc-950">
                      {formatINR(inv.total)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleStatus(inv.id)}
                    className="rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
                  >
                    Mark {paid ? 'Pending' : 'Paid'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewInvoice(inv)}
                    className="rounded-xl p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                    title="Print / View Invoice"
                    aria-label="View invoice"
                  >
                    <Printer className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteInvoice(inv.id)}
                    className="rounded-xl p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                    aria-label="Delete invoice"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* New Invoice Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="New Invoice"
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Customer Name *
            </label>
            <input
              required
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer or business name"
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
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 ..."
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="City / Street"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-700">Items *</label>
              <button
                type="button"
                onClick={() => setItems((prev) => [...prev, { ...EMPTY_ITEM }])}
                className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-bold text-zinc-800 hover:bg-zinc-200"
              >
                <Plus className="h-3 w-3" /> Add
              </button>
            </div>
            <div className="space-y-2">
              {items.map((it, idx) => (
                <div key={idx} className="grid grid-cols-12 items-center gap-2">
                  <input
                    required
                    type="text"
                    value={it.name}
                    onChange={(e) => updateItem(idx, { name: e.target.value })}
                    placeholder="Item name"
                    className="col-span-5 rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B00]"
                  />
                  <input
                    required
                    type="number"
                    min="1"
                    value={it.qty}
                    onChange={(e) => updateItem(idx, { qty: e.target.value })}
                    placeholder="Qty"
                    className="col-span-2 rounded-xl border border-zinc-200 px-2.5 py-2 text-sm outline-none focus:border-[#FF6B00]"
                  />
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={it.price}
                    onChange={(e) => updateItem(idx, { price: e.target.value })}
                    placeholder="Price"
                    className="col-span-3 rounded-xl border border-zinc-200 px-2.5 py-2 text-sm outline-none focus:border-[#FF6B00]"
                  />
                  <div className="col-span-2 flex items-center justify-end gap-1">
                    <span className="text-xs font-bold text-zinc-700">
                      {formatINR((Number(it.qty) || 0) * (Number(it.price) || 0))}
                    </span>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setItems((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="rounded-lg p-1 text-zinc-400 hover:text-red-500"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                GST Rate (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={gstRate}
                onChange={(e) => setGstRate(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Discount (₹)
              </label>
              <input
                type="number"
                min="0"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="space-y-1.5 rounded-2xl bg-zinc-50 p-4 text-sm">
            <div className="flex justify-between text-zinc-500">
              <span>Subtotal</span>
              <span>{formatINR(totals.subtotal)}</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>GST ({gstRate}%)</span>
              <span>{formatINR(totals.taxAmount)}</span>
            </div>
            <div className="flex justify-between border-t border-zinc-200 pt-2 font-black text-zinc-950">
              <span>Total</span>
              <span>{formatINR(totals.total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full rounded-2xl bg-[#FF6B00] py-3 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Create Invoice
          </button>
        </form>
      </Modal>

      {/* Printable Invoice Preview Modal */}
      <Modal
        open={Boolean(previewInvoice)}
        onClose={() => setPreviewInvoice(null)}
        title={previewInvoice ? `Invoice ${previewInvoice.invoiceNumber}` : ''}
        subtitle={previewInvoice ? formatDisplayDate(previewInvoice.createdAt) : ''}
      >
        {previewInvoice && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-zinc-50 p-4 text-sm">
              <p className="font-bold text-zinc-900">{previewInvoice.customerName}</p>
              {previewInvoice.phone && (
                <p className="text-zinc-600">{previewInvoice.phone}</p>
              )}
              {previewInvoice.address && (
                <p className="text-zinc-500">{previewInvoice.address}</p>
              )}
            </div>

            <table className="w-full text-sm">
              <thead className="border-b border-zinc-200 text-left text-xs text-zinc-400">
                <tr>
                  <th className="py-2">Item</th>
                  <th className="py-2 text-right">Qty</th>
                  <th className="py-2 text-right">Rate</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {previewInvoice.items.map((it, idx) => (
                  <tr key={idx}>
                    <td className="py-2 font-medium text-zinc-900">{it.name}</td>
                    <td className="py-2 text-right">{it.qty}</td>
                    <td className="py-2 text-right">{formatINR(it.price)}</td>
                    <td className="py-2 text-right font-semibold">
                      {formatINR(it.qty * it.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="space-y-1 border-t border-zinc-200 pt-3 text-sm">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span>{formatINR(previewInvoice.subtotal)}</span>
              </div>
              {previewInvoice.discount > 0 && (
                <div className="flex justify-between text-zinc-500">
                  <span>Discount</span>
                  <span>-{formatINR(previewInvoice.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-500">
                <span>GST ({previewInvoice.gstRate}%)</span>
                <span>{formatINR(previewInvoice.taxAmount)}</span>
              </div>
              <div className="flex justify-between pt-1 text-base font-black text-zinc-950">
                <span>Total</span>
                <span>{formatINR(previewInvoice.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-950 py-3 text-sm font-bold text-white hover:bg-zinc-800"
            >
              <Printer className="h-4 w-4" />
              Print Invoice
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
