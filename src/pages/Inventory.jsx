import { useEffect, useState } from 'react';
import { Package, Plus, Search, Pencil, Trash2, AlertTriangle } from 'lucide-react';
import Modal from '../components/Modal';
import { createId, formatINR } from '../lib/format';

const UNITS = ['pcs', 'kg', 'liters', 'meters', 'boxes', 'packets'];

const EMPTY_FORM = {
  name: '',
  category: '',
  sku: '',
  sellingPrice: '',
  costPrice: '',
  stock: '',
  lowAlert: '10',
  unit: 'pcs',
  description: '',
};

export default function Inventory({
  products,
  openModalSignal,
  onSaveProduct,
  onUpdateStock,
  onDeleteProduct,
}) {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (openModalSignal > 0) {
      setEditingId(null);
      setForm(EMPTY_FORM);
      setModalOpen(true);
    }
  }, [openModalSignal]);

  const filtered = products.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      (p.sku || '').toLowerCase().includes(q)
    );
  });

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category || '',
      sku: product.sku || '',
      sellingPrice: String(product.sellingPrice),
      costPrice: product.costPrice !== undefined ? String(product.costPrice) : '',
      stock: String(product.stock),
      lowAlert: String(product.lowAlert ?? 10),
      unit: product.unit || 'pcs',
      description: product.description || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.sellingPrice === '' || form.stock === '') return;

    onSaveProduct({
      id: editingId || createId('PRD'),
      name: form.name.trim(),
      category: form.category.trim(),
      sku: form.sku.trim(),
      sellingPrice: Number(form.sellingPrice) || 0,
      costPrice: form.costPrice === '' ? 0 : Number(form.costPrice) || 0,
      stock: Math.max(0, Number(form.stock) || 0),
      lowAlert: Math.max(0, Number(form.lowAlert) || 10),
      unit: form.unit || 'pcs',
      description: form.description.trim(),
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-950 lg:text-4xl">
            Inventory
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-2xl border border-zinc-200 bg-zinc-100/70 py-3 pr-4 pl-11 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-[#FF6B00] focus:bg-white"
        />
      </div>

      {/* Empty State or List */}
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-[#FF6B00]">
            <Package className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-black text-zinc-950">No products yet</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Add your first product to start managing inventory
          </p>
          <button
            type="button"
            onClick={openAdd}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500">
          No products match &ldquo;{query}&rdquo;
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-100 bg-zinc-50/70 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                <tr>
                  <th className="px-6 py-3.5">Product</th>
                  <th className="px-4 py-3.5">SKU / Category</th>
                  <th className="px-4 py-3.5">Selling Price</th>
                  <th className="px-4 py-3.5">Stock</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filtered.map((p) => {
                  const isLow = Number(p.stock) <= Number(p.lowAlert ?? 10);
                  return (
                    <tr key={p.id} className="hover:bg-zinc-50/60">
                      <td className="px-6 py-4">
                        <p className="font-bold text-zinc-900">{p.name}</p>
                        {p.description && (
                          <p className="text-xs text-zinc-400">{p.description}</p>
                        )}
                      </td>
                      <td className="px-4 py-4 text-xs text-zinc-500">
                        <div>{p.sku || '—'}</div>
                        <div className="text-zinc-400">{p.category || 'General'}</div>
                      </td>
                      <td className="px-4 py-4 font-bold text-zinc-900">
                        {formatINR(p.sellingPrice)}
                        <span className="ml-1 text-xs font-normal text-zinc-400">
                          / {p.unit}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateStock(p.id, -1)}
                            className="h-7 w-7 rounded-lg border border-zinc-200 text-xs font-bold text-zinc-600 hover:bg-zinc-100"
                            aria-label="Decrease stock"
                          >
                            -
                          </button>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                              isLow
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-zinc-100 text-zinc-800'
                            }`}
                          >
                            {isLow && <AlertTriangle className="h-3 w-3" />}
                            {p.stock} {p.unit}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateStock(p.id, 1)}
                            className="h-7 w-7 rounded-lg border border-zinc-200 text-xs font-bold text-zinc-600 hover:bg-zinc-100"
                            aria-label="Increase stock"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(p)}
                            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800"
                            aria-label="Edit product"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(p.id)}
                            className="rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                            aria-label="Delete product"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Product' : 'Add Product'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Product Name *
            </label>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Basmati Rice 5kg"
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Category
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Groceries"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                SKU
              </label>
              <input
                type="text"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                placeholder="SKU-001"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Selling Price *
              </label>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={form.sellingPrice}
                onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })}
                placeholder="0.00"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Cost Price
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.costPrice}
                onChange={(e) => setForm({ ...form, costPrice: e.target.value })}
                placeholder="0.00"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Stock *
              </label>
              <input
                required
                type="number"
                min="0"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                placeholder="0"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Low Alert
              </label>
              <input
                type="number"
                min="0"
                value={form.lowAlert}
                onChange={(e) => setForm({ ...form, lowAlert: e.target.value })}
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Unit
              </label>
              <select
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FF6B00]"
              >
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Description
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Optional notes..."
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm outline-none focus:border-[#FF6B00]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#FF6B00] py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            {editingId ? 'Save Changes' : 'Add Product'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
