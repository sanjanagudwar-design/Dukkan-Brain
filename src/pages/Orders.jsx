import { useEffect, useState } from 'react';
import { ShoppingCart, Plus, Search, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';
import { calculateDocumentTotals, createId, formatDisplayDate, formatINR } from '../lib/format';

const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Completed',
  'Delivered',
  'Cancelled',
];

const PAYMENT_METHODS = ['Cash', 'UPI', 'Card', 'Credit'];

export default function Orders({
  orders,
  products,
  customers,
  openModalSignal,
  onCreateOrder,
  onUpdateStatus,
  onDeleteOrder,
}) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [modalOpen, setModalOpen] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [items, setItems] = useState([{ productId: '', name: '', qty: 1, price: 0 }]);
  const [taxRate, setTaxRate] = useState(18);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  useEffect(() => {
    if (openModalSignal > 0) {
      const first = products[0];
      setCustomerName('');
      setItems([
        first
          ? {
              productId: first.id,
              name: first.name,
              qty: 1,
              price: first.sellingPrice,
            }
          : { productId: '', name: '', qty: 1, price: 0 },
      ]);
      setTaxRate(18);
      setDiscount(0);
      setPaymentMethod('Cash');
      setModalOpen(true);
    }
  }, [openModalSignal, products]);

  const filtered = orders.filter((order) => {
    const matchesStatus =
      statusFilter === 'All Status' || order.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      order.customerName.toLowerCase().includes(q) ||
      order.orderNumber.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const totals = calculateDocumentTotals(items, taxRate, discount);
  const canSubmit =
    customerName.trim().length > 0 &&
    items.length > 0 &&
    items.every((it) => it.name.trim().length > 0 && Number(it.qty) > 0);

  const openModal = () => {
    const first = products[0];
    setCustomerName('');
    setItems([
      first
        ? {
            productId: first.id,
            name: first.name,
            qty: 1,
            price: first.sellingPrice,
          }
        : { productId: '', name: '', qty: 1, price: 0 },
    ]);
    setTaxRate(18);
    setDiscount(0);
    setPaymentMethod('Cash');
    setModalOpen(true);
  };

  const handleSelectProduct = (idx, productId) => {
    const match = products.find((p) => p.id === productId);
    setItems((prev) =>
      prev.map((it, i) =>
        i === idx
          ? match
            ? { ...it, productId: match.id, name: match.name, price: match.sellingPrice }
            : { ...it, productId: '', name: '' }
          : it
      )
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onCreateOrder({
      id: createId('ORD'),
      orderNumber: `ORD-${1001 + orders.length}`,
      customerName: customerName.trim(),
      items: items.map((it) => ({
        productId: it.productId,
        name: it.name.trim(),
        qty: Number(it.qty) || 1,
        price: Number(it.price) || 0,
      })),
      taxRate: Number(taxRate) || 0,
      discount: Number(discount) || 0,
      subtotal: totals.subtotal,
      taxAmount: totals.taxAmount,
      total: totals.total,
      paymentMethod,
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
            Orders
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {orders.length} {orders.length === 1 ? 'order' : 'orders'}
          </p>
        </div>
        <button
          type="button"
          onClick={openModal}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Plus className="h-4 w-4" />
          New Order
        </button>
      </div>

      {/* Search + Status Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search orders..."
            className="w-full rounded-2xl border border-zinc-200 bg-zinc-100/70 py-3 pr-4 pl-11 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-[#FF6B00] focus:bg-white"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 outline-none focus:border-[#FF6B00]"
        >
          <option value="All Status">All Status</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Empty State or List */}
      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-[#FF6B00]">
            <ShoppingCart className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-black text-zinc-950">No orders yet</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Create your first order to start tracking
          </p>
          <button
            type="button"
            onClick={openModal}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <Plus className="h-4 w-4" />
            New Order
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500">
          No orders match your filter
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-black text-zinc-950">
                    {order.orderNumber}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-600">
                    {order.paymentMethod}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-zinc-800">
                  {order.customerName}
                </p>
                <p className="text-xs text-zinc-400">
                  {formatDisplayDate(order.createdAt)} ·{' '}
                  {order.items.map((i) => `${i.name} ×${i.qty}`).join(', ')}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-lg font-black text-zinc-950">
                  {formatINR(order.total)}
                </span>
                <select
                  value={order.status}
                  onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-bold text-zinc-800 outline-none focus:border-[#FF6B00]"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onDeleteOrder(order.id)}
                  className="rounded-xl p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                  aria-label="Delete order"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Order Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="New Order"
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Customer Name *
            </label>
            <input
              required
              list="customer-list"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Select or enter customer name"
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
            />
            <datalist id="customer-list">
              {customers.map((c) => (
                <option key={c.id} value={c.name} />
              ))}
            </datalist>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-700">Items *</label>
              <button
                type="button"
                onClick={() =>
                  setItems((prev) => [
                    ...prev,
                    { productId: '', name: '', qty: 1, price: 0 },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-bold text-zinc-800 hover:bg-zinc-200"
              >
                <Plus className="h-3 w-3" /> Add Item
              </button>
            </div>

            <div className="space-y-2">
              {items.map((it, idx) => (
                <div key={idx} className="grid grid-cols-12 items-center gap-2">
                  {products.length > 0 ? (
                    <select
                      value={it.productId}
                      onChange={(e) => handleSelectProduct(idx, e.target.value)}
                      className="col-span-6 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#FF6B00]"
                    >
                      <option value="">Select product...</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatINR(p.sellingPrice)})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      required
                      type="text"
                      value={it.name}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, name: e.target.value } : row
                          )
                        )
                      }
                      placeholder="Product name"
                      className="col-span-4 rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B00]"
                    />
                  )}

                  {products.length === 0 && (
                    <input
                      required
                      type="number"
                      min="0"
                      value={it.price}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, price: e.target.value } : row
                          )
                        )
                      }
                      placeholder="Price"
                      className="col-span-3 rounded-xl border border-zinc-200 px-2.5 py-2 text-sm outline-none focus:border-[#FF6B00]"
                    />
                  )}

                  <input
                    required
                    type="number"
                    min="1"
                    value={it.qty}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((row, i) =>
                          i === idx ? { ...row, qty: e.target.value } : row
                        )
                      )
                    }
                    className={`${products.length > 0 ? 'col-span-3' : 'col-span-2'} rounded-xl border border-zinc-200 px-2.5 py-2 text-sm outline-none focus:border-[#FF6B00]`}
                  />

                  <div className="col-span-3 flex items-center justify-end gap-1">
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
                        aria-label="Remove order item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Tax Rate (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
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
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Payment
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              >
                {PAYMENT_METHODS.map((pm) => (
                  <option key={pm} value={pm}>
                    {pm}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5 rounded-2xl bg-zinc-50 p-4 text-sm">
            <div className="flex justify-between text-zinc-500">
              <span>Subtotal</span>
              <span>{formatINR(totals.subtotal)}</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>Tax ({taxRate}%)</span>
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
            Create Order
          </button>
        </form>
      </Modal>
    </div>
  );
}
