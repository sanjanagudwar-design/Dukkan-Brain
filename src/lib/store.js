import { createId, formatINR, isToday } from './format';

const STORAGE_KEY = 'dukaan_brain_store_v1';

export const EMPTY_STORE = {
  products: [],
  invoices: [],
  orders: [],
  customers: [],
  udhaari: [],
};

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STORE;
    const parsed = JSON.parse(raw);
    return {
      products: Array.isArray(parsed.products) ? parsed.products : [],
      invoices: Array.isArray(parsed.invoices) ? parsed.invoices : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      customers: Array.isArray(parsed.customers) ? parsed.customers : [],
      udhaari: Array.isArray(parsed.udhaari) ? parsed.udhaari : [],
    };
  } catch {
    return EMPTY_STORE;
  }
}

export function saveStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota errors in restricted browsing contexts.
  }
}

export function createDemoStore() {
  const daysAgo = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString();
  };

  const products = [
    {
      id: createId('PRD'),
      name: 'Aashirvaad Atta 5kg',
      category: 'Groceries',
      sku: 'GRC-001',
      sellingPrice: 285,
      costPrice: 245,
      stock: 24,
      lowAlert: 10,
      unit: 'packets',
      description: 'Whole wheat flour 5kg pack',
    },
    {
      id: createId('PRD'),
      name: 'Fortune Sunflower Oil 1L',
      category: 'Oils',
      sku: 'OIL-004',
      sellingPrice: 155,
      costPrice: 132,
      stock: 6,
      lowAlert: 10,
      unit: 'liters',
      description: 'Refined sunflower cooking oil',
    },
    {
      id: createId('PRD'),
      name: 'Tata Tea Gold 500g',
      category: 'Beverages',
      sku: 'BEV-012',
      sellingPrice: 310,
      costPrice: 265,
      stock: 18,
      lowAlert: 8,
      unit: 'packets',
      description: 'Assam tea blend 500g',
    },
    {
      id: createId('PRD'),
      name: 'Amul Butter 500g',
      category: 'Dairy',
      sku: 'DRY-007',
      sellingPrice: 275,
      costPrice: 248,
      stock: 4,
      lowAlert: 10,
      unit: 'boxes',
      description: 'Pasteurised salted butter',
    },
    {
      id: createId('PRD'),
      name: 'Basmati Rice Premium',
      category: 'Grains',
      sku: 'GRN-019',
      sellingPrice: 120,
      costPrice: 95,
      stock: 45,
      lowAlert: 15,
      unit: 'kg',
      description: 'Long grain aged basmati rice',
    },
  ];

  const customers = [
    {
      id: createId('CST'),
      name: 'Rajesh Sharma',
      phone: '+91 98765 43210',
      email: 'rajesh.sharma@example.com',
      address: 'Shop 12, MG Road, Pune',
      notes: 'Regular monthly kirana buyer',
    },
    {
      id: createId('CST'),
      name: 'Priya Deshmukh',
      phone: '+91 98220 11223',
      email: 'priya.d@example.com',
      address: 'Kothrud, Pune',
      notes: 'Prefers UPI payments',
    },
    {
      id: createId('CST'),
      name: 'Sneha Joshi',
      phone: '+91 97654 88990',
      email: 'sneha.joshi@example.com',
      address: 'Shivaji Nagar, Pune',
      notes: 'Monthly udhaari account',
    },
  ];

  const orders = [
    {
      id: createId('ORD'),
      orderNumber: 'ORD-1001',
      customerName: 'Rajesh Sharma',
      items: [
        { productId: products[0].id, name: products[0].name, qty: 2, price: 285 },
        { productId: products[2].id, name: products[2].name, qty: 1, price: 310 },
      ],
      taxRate: 5,
      discount: 0,
      subtotal: 880,
      taxAmount: 44,
      total: 924,
      paymentMethod: 'UPI',
      status: 'Completed',
      createdAt: daysAgo(0),
    },
    {
      id: createId('ORD'),
      orderNumber: 'ORD-1002',
      customerName: 'Priya Deshmukh',
      items: [
        { productId: products[1].id, name: products[1].name, qty: 4, price: 155 },
        { productId: products[3].id, name: products[3].name, qty: 2, price: 275 },
      ],
      taxRate: 5,
      discount: 20,
      subtotal: 1170,
      taxAmount: 58,
      total: 1208,
      paymentMethod: 'Cash',
      status: 'Delivered',
      createdAt: daysAgo(1),
    },
    {
      id: createId('ORD'),
      orderNumber: 'ORD-1003',
      customerName: 'Sneha Joshi',
      items: [{ productId: products[4].id, name: products[4].name, qty: 10, price: 120 }],
      taxRate: 5,
      discount: 50,
      subtotal: 1200,
      taxAmount: 58,
      total: 1208,
      paymentMethod: 'Credit',
      status: 'Pending',
      createdAt: daysAgo(3),
    },
    {
      id: createId('ORD'),
      orderNumber: 'ORD-1004',
      customerName: 'Rajesh Sharma',
      items: [{ productId: products[2].id, name: products[2].name, qty: 3, price: 310 }],
      taxRate: 5,
      discount: 0,
      subtotal: 930,
      taxAmount: 47,
      total: 977,
      paymentMethod: 'Card',
      status: 'Processing',
      createdAt: daysAgo(5),
    },
  ];

  const invoices = [
    {
      id: createId('INV'),
      invoiceNumber: 'INV-2026-001',
      customerName: 'Rajesh Sharma',
      phone: '+91 98765 43210',
      address: 'Shop 12, MG Road, Pune',
      items: [
        { name: 'Aashirvaad Atta 5kg', qty: 2, price: 285 },
        { name: 'Tata Tea Gold 500g', qty: 1, price: 310 },
      ],
      gstRate: 5,
      discount: 0,
      subtotal: 880,
      taxAmount: 44,
      total: 924,
      status: 'Paid',
      createdAt: daysAgo(0),
    },
    {
      id: createId('INV'),
      invoiceNumber: 'INV-2026-002',
      customerName: 'Sneha Joshi',
      phone: '+91 97654 88990',
      address: 'Shivaji Nagar, Pune',
      items: [{ name: 'Basmati Rice Premium (10kg)', qty: 10, price: 120 }],
      gstRate: 5,
      discount: 50,
      subtotal: 1200,
      taxAmount: 58,
      total: 1208,
      status: 'Pending',
      createdAt: daysAgo(3),
    },
  ];

  const udhaari = [
    {
      id: createId('UDH'),
      customerName: 'Sneha Joshi',
      phone: '+91 97654 88990',
      amount: 1150,
      dueDate: daysAgo(2).slice(0, 10),
      notes: 'Monthly kirana groceries',
      status: 'Pending',
      createdAt: daysAgo(4),
    },
    {
      id: createId('UDH'),
      customerName: 'Pooja Singh',
      phone: '+91 98111 22334',
      amount: 550,
      dueDate: daysAgo(1).slice(0, 10),
      notes: 'Dairy & oil balance',
      status: 'Pending',
      createdAt: daysAgo(2),
    },
    {
      id: createId('UDH'),
      customerName: 'Rajesh Sharma',
      phone: '+91 98765 43210',
      amount: 800,
      dueDate: daysAgo(6).slice(0, 10),
      notes: 'Paid via UPI',
      status: 'Settled',
      createdAt: daysAgo(7),
    },
  ];

  return { products, invoices, orders, customers, udhaari };
}

export function getStoreMetrics(store) {
  const activeOrders = store.orders.filter((o) => o.status !== 'Cancelled');
  const todayOrders = activeOrders.filter((o) => isToday(o.createdAt));
  const todayRevenue = todayOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const totalRevenue = activeOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);

  const lowStockProducts = store.products.filter(
    (p) => Number(p.stock) <= Number(p.lowAlert ?? 10)
  );

  const completedOrders = store.orders.filter(
    (o) => o.status === 'Completed' || o.status === 'Delivered'
  );
  const completionRate =
    store.orders.length > 0
      ? Math.round((completedOrders.length / store.orders.length) * 100)
      : 0;
  const avgOrderValue =
    activeOrders.length > 0 ? Math.round(totalRevenue / activeOrders.length) : 0;

  const topProductsMap = new Map();
  for (const order of activeOrders) {
    for (const item of order.items || []) {
      const key = item.name || 'Item';
      const existing = topProductsMap.get(key) || { name: key, qty: 0, revenue: 0 };
      existing.qty += Number(item.qty) || 0;
      existing.revenue += (Number(item.qty) || 0) * (Number(item.price) || 0);
      topProductsMap.set(key, existing);
    }
  }
  const topProducts = [...topProductsMap.values()]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const pendingInvoices = store.invoices.filter((inv) => inv.status === 'Pending');
  const pendingAmount = pendingInvoices.reduce((s, i) => s + (Number(i.total) || 0), 0);

  const udhaariList = store.udhaari || [];
  const pendingUdhaari = udhaariList.filter((u) => u.status !== 'Settled');
  const pendingUdhaariAmount = pendingUdhaari.reduce(
    (s, u) => s + (Number(u.amount) || 0),
    0
  );

  const statusCountsMap = new Map();
  for (const order of store.orders) {
    const key = order.status || 'Pending';
    statusCountsMap.set(key, (statusCountsMap.get(key) || 0) + 1);
  }
  const orderStatusBreakdown = [...statusCountsMap.entries()].map(([name, value]) => ({
    name,
    value,
  }));

  return {
    activeOrders,
    todayOrders,
    todayRevenue,
    totalRevenue,
    lowStockProducts,
    completedOrders,
    completionRate,
    avgOrderValue,
    topProducts,
    pendingInvoices,
    pendingAmount,
    pendingUdhaari,
    pendingUdhaariAmount,
    orderStatusBreakdown,
  };
}

export function generateBusinessPredictions(store) {
  const m = getStoreMetrics(store);
  const insights = [];

  if (store.products.length === 0 && store.orders.length === 0) {
    return [
      'No inventory or sales history recorded yet. Add products and create your first order to unlock demand forecasts.',
      'Tip: Click "Load Sample Data" on the Dashboard to preview 7-day & 30-day revenue trends, Udhaari ledger, and stock alerts.',
    ];
  }

  if (m.lowStockProducts.length > 0) {
    const names = m.lowStockProducts
      .slice(0, 3)
      .map((p) => `${p.name} (${p.stock} ${p.unit})`)
      .join(', ');
    insights.push(
      `Restock Priority: ${m.lowStockProducts.length} item(s) are at or below alert level — ${names}. Reordering now prevents stockouts.`
    );
  } else if (store.products.length > 0) {
    insights.push('Inventory Health: All catalog items are comfortably above low-stock thresholds.');
  }

  if (m.topProducts.length > 0) {
    const best = m.topProducts[0];
    insights.push(
      `Top Performer: "${best.name}" leads with ${best.qty} units sold (${formatINR(best.revenue)}). Consider bundling or keeping a 20% safety buffer.`
    );
  }

  if (m.pendingUdhaari.length > 0) {
    insights.push(
      `Udhaari Recovery: ${formatINR(m.pendingUdhaariAmount)} is pending across ${m.pendingUdhaari.length} customer khata entry(ies). Following up with top balances improves cashflow.`
    );
  }

  if (m.pendingInvoices.length > 0) {
    insights.push(
      `Cashflow Alert: ${formatINR(m.pendingAmount)} is pending across ${m.pendingInvoices.length} unpaid invoice(s). Sending a UPI payment reminder can recover cash faster.`
    );
  }

  insights.push(
    `Sales Velocity: Average order value stands at ${formatINR(m.avgOrderValue)} with a ${m.completionRate}% fulfillment rate across ${store.orders.length} order(s).`
  );

  return insights;
}
