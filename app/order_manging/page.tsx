'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { STORE_ITEMS } from '@/lib/storeCatalog';

type StoreOrder = {
  order_id: string;
  order_number: string;
  status: string;
  total_points: number;
  items: Array<{ id: string; name: string; points: number; quantity: number }>;
  created_at: string;
  delivered_at?: string | null;
  email?: string | null;
  visitor_id: number;
};

type StoreItemVisibility = {
  item_id: string;
  is_visible: boolean | null;
};

export default function OrderMangingPage() {
  const [orderNumber, setOrderNumber] = useState('');
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [itemVisibility, setItemVisibility] = useState<Record<string, boolean>>({});
  const [itemsStatus, setItemsStatus] = useState<'idle' | 'loading' | 'saving' | 'error'>(
    'idle'
  );
  const [itemsError, setItemsError] = useState<string | null>(null);
  const [savingItemId, setSavingItemId] = useState<string | null>(null);
  const [itemsOpen, setItemsOpen] = useState(false);

  const pointsFormatter = useMemo(() => new Intl.NumberFormat('en-US'), []);

  const loadItemVisibility = useCallback(async () => {
    setItemsStatus('loading');
    setItemsError(null);

    try {
      const response = await fetch('/api/store/items');
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to load items');
      }

      const entries = Array.isArray(payload?.items) ? payload.items : [];
      const mapped: Record<string, boolean> = {};

      for (const entry of entries as StoreItemVisibility[]) {
        const id = typeof entry?.item_id === 'string' ? entry.item_id : null;
        if (!id) continue;
        mapped[id] = entry?.is_visible === false ? false : true;
      }

      setItemVisibility(mapped);
      setItemsStatus('idle');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load items';
      setItemsError(message);
      setItemsStatus('error');
    }
  }, []);

  useEffect(() => {
    void loadItemVisibility();
  }, [loadItemVisibility]);

  const handleToggleItemVisibility = async (itemId: string, nextVisible: boolean) => {
    setItemsStatus('saving');
    setItemsError(null);
    setSavingItemId(itemId);

    try {
      const response = await fetch('/api/store/admin/items', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId, isVisible: nextVisible }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to update item');
      }

      setItemVisibility((prev) => ({ ...prev, [itemId]: nextVisible }));
      setItemsStatus('idle');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update item';
      setItemsError(message);
      setItemsStatus('error');
    } finally {
      setSavingItemId(null);
    }
  };

  const fetchOrders = async (search?: string) => {
    setStatus('loading');
    setError(null);

    try {
      const query = search ? `?orderNumber=${encodeURIComponent(search)}` : '';
      const response = await fetch(`/api/store/admin/orders${query}`);
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to load orders');
      }

      setOrders(payload.orders ?? []);
      setStatus('idle');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load orders';
      setError(message);
      setStatus('error');
    }
  };

  const markDelivered = async (order: StoreOrder) => {
    try {
      const response = await fetch('/api/store/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber: order.order_number, status: 'delivered' }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to update order');
      }

      setOrders((prev) =>
        prev.map((entry) =>
          entry.order_number === order.order_number && payload.order
            ? payload.order
            : entry
        )
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update order';
      setError(message);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen relative text-white bg-subtle-glow overflow-hidden">
      <div className="fixed inset-0 bg-main-gradient z-0" />

      <div className="relative z-10 w-full">
        <Header />

        <main className="w-full pt-24 pb-20">
          <section className="mx-auto w-full max-w-6xl px-4">
            <div className="rounded-[28px] border border-white/10 bg-black/50 p-8 sm:p-12 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.8)] backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-black tracking-[0.18em]">Order Management</h1>
                  <p className="mt-3 text-sm text-white/70">
                    Search by order number and mark deliveries.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <input
                    value={orderNumber}
                    onChange={(event) => setOrderNumber(event.target.value)}
                    placeholder="Order number"
                    className="h-11 rounded-full border border-white/15 bg-white/10 px-4 text-sm text-white outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => fetchOrders(orderNumber.trim())}
                    className="h-11 rounded-full bg-gradient-to-r from-[#ec0144] via-[#ff1a6b] to-[#cb01b6] px-5 text-xs font-semibold uppercase tracking-[0.2em] text-white"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => fetchOrders()}
                    className="h-11 rounded-full border border-white/15 bg-white/10 px-5 text-xs uppercase tracking-[0.2em] text-white/70"
                  >
                    Recent
                  </button>
                  <button
                    type="button"
                    onClick={() => setItemsOpen(true)}
                    className="h-11 rounded-full border border-white/15 bg-white/10 px-5 text-xs uppercase tracking-[0.2em] text-white/70"
                  >
                    Manage items
                  </button>
                </div>
              </div>

              {status === 'loading' && (
                <p className="mt-6 text-sm text-white/60">Loading orders...</p>
              )}
              {status === 'error' && (
                <p className="mt-6 text-sm text-rose-300">{error}</p>
              )}

              <div className="mt-6 space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.order_id}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                          {order.order_number}
                        </p>
                        <p className="mt-1 text-sm text-white/70">
                          {new Date(order.created_at).toLocaleString()}
                        </p>
                        <p className="mt-1 text-xs text-white/50">
                          Visitor ID: {order.visitor_id}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-white/70">
                          {order.status}
                        </span>
                        {order.status !== 'delivered' && (
                          <button
                            type="button"
                            onClick={() => markDelivered(order)}
                            className="rounded-full bg-emerald-500/80 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white"
                          >
                            Delivered
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="mt-4 text-sm text-white">
                      Total: {pointsFormatter.format(order.total_points)} pts
                    </div>
                    <div className="mt-4 space-y-2 text-sm text-white/70">
                      {order.items?.map((item) => (
                        <div key={`${order.order_id}-${item.id}`} className="flex justify-between">
                          <span>
                            {item.name} × {item.quantity}
                          </span>
                          <span>
                            {pointsFormatter.format(item.points * item.quantity)} pts
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </section>
        </main>

        <Footer />
        <ScrollToTop />
      </div>

      {itemsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10">
          <button
            type="button"
            onClick={() => setItemsOpen(false)}
            className="absolute inset-0 bg-black/70"
            aria-label="Close items manager"
          />
          <div className="relative w-full max-w-3xl overflow-hidden rounded-[32px] border border-white/15 bg-[linear-gradient(140deg,rgba(18,14,24,0.98),rgba(10,8,14,0.98))] p-6 sm:p-10 shadow-[0_45px_120px_-55px_rgba(236,1,68,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black tracking-[0.18em]">Store Items</h2>
                <p className="mt-2 text-sm text-white/70">
                  Toggle items to hide them from the shop.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void loadItemVisibility()}
                  className="h-10 rounded-full border border-white/15 bg-white/10 px-4 text-[10px] uppercase tracking-[0.2em] text-white/70"
                >
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => setItemsOpen(false)}
                  className="h-10 rounded-full border border-white/15 bg-white/10 px-4 text-[10px] uppercase tracking-[0.2em] text-white/70"
                >
                  Close
                </button>
              </div>
            </div>

            {itemsStatus === 'loading' && (
              <p className="mt-6 text-sm text-white/60">Loading items...</p>
            )}
            {itemsStatus === 'error' && (
              <p className="mt-6 text-sm text-rose-300">{itemsError}</p>
            )}

            <div className="mt-6 space-y-3">
              {STORE_ITEMS.map((item) => {
                const isVisible = itemVisibility[item.id] ?? true;
                const isBusy = itemsStatus === 'saving' && savingItemId === item.id;

                return (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{item.name}</p>
                      <p className="mt-1 text-xs text-white/60">
                        {pointsFormatter.format(item.points)} pts
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.25em] ${
                          isVisible
                            ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
                            : 'border-rose-400/40 bg-rose-500/10 text-rose-200'
                        }`}
                      >
                        {isVisible ? 'Visible' : 'Hidden'}
                      </span>
                      <button
                        type="button"
                        disabled={isBusy || !isVisible}
                        onClick={() => void handleToggleItemVisibility(item.id, false)}
                        className="rounded-full bg-rose-500/80 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white transition disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Hide
                      </button>
                      <button
                        type="button"
                        disabled={isBusy || isVisible}
                        onClick={() => void handleToggleItemVisibility(item.id, true)}
                        className="rounded-full bg-emerald-500/80 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white transition disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Show
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
