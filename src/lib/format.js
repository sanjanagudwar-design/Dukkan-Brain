/**
 * Format a numeric value in Indian Rupees without unnecessary decimal places.
 */
export function formatINR(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: num % 1 === 0 ? 0 : 2,
  }).format(num);
}

/**
 * Generate a short readable ID with an optional prefix.
 */
export function createId(prefix = 'id') {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  const ts = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${ts}${rand}`;
}

/**
 * Return local YYYY-MM-DD key for a Date or ISO timestamp.
 */
export function toDateKey(input) {
  const date = input ? new Date(input) : new Date();
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isToday(isoDate) {
  if (!isoDate) return false;
  return toDateKey(isoDate) === toDateKey(new Date());
}

export function formatDisplayDate(isoDate) {
  if (!isoDate) return '';
  return new Date(isoDate).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Build a continuous N-day revenue series from orders + paid invoices.
 */
export function buildRevenueSeries(orders, days = 7) {
  const buckets = [];
  const byDay = new Map();

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const key = toDateKey(d);
    const label =
      days <= 7
        ? d.toLocaleDateString('en-US', { weekday: 'short' })
        : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    const entry = { key, label, revenue: 0, orders: 0 };
    buckets.push(entry);
    byDay.set(key, entry);
  }

  for (const order of orders) {
    if (order.status === 'Cancelled') continue;
    const key = toDateKey(order.createdAt);
    const target = byDay.get(key);
    if (target) {
      target.revenue += Number(order.total) || 0;
      target.orders += 1;
    }
  }

  return buckets;
}

/**
 * Compute subtotal, tax/GST amount, and net total after discount.
 */
export function calculateDocumentTotals(items, taxRatePercent = 18, discount = 0) {
  const subtotal = items.reduce(
    (sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0),
    0
  );
  const discountedBase = Math.max(0, subtotal - (Number(discount) || 0));
  const taxAmount = Math.round((discountedBase * (Number(taxRatePercent) || 0)) / 100);
  const total = Math.max(0, discountedBase + taxAmount);
  return { subtotal, taxAmount, total };
}
