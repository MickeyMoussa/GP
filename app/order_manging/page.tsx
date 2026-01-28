'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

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

type StockEntry = {
  id: string;
  total: number;
  remaining: number;
};

const STOCK_META: Record<string, { label: string; image?: string }> = {
  notebook: { label: 'Notebook', image: '/store_items/bookv2.png' },
  'phone-stickers': { label: 'Phone Stickers', image: '/store_items/brosh.png' },
  'sticker-pack-1': { label: 'Sticker Pack 1', image: '/store_items/stickerpack1.JPG' },
  pens: { label: 'Pens', image: '/store_items/pen.png' },
  cap: { label: 'Cap', image: '/store_items/cap.png' },
  mug: { label: 'Mug', image: '/store_items/mugv2.png' },
  'i5-stickers': { label: 'Sticker Pack 2', image: '/store_items/stickerpack2.JPG' },
  totebag: { label: 'Tote Bag', image: '/store_items/totbag.png' },
  brooch: { label: 'Brooch', image: '/store_items/brosh.png' },
};

export default function OrderMangingPage() {
  const [orderNumber, setOrderNumber] = useState('');
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [stock, setStock] = useState<StockEntry[]>([]);
  const [stockStatus, setStockStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [stockError, setStockError] = useState<string | null>(null);

  const pointsFormatter = useMemo(() => new Intl.NumberFormat('en-US'), []);

  const loadStock = async () => {
    setStockStatus('loading');
    setStockError(null);

    try {
      const response = await fetch('/api/store/stock');
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to load stock');
      }

      setStock(payload.stock ?? []);
      setStockStatus('idle');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load stock';
      setStockError(message);
      setStockStatus('error');
    }
  };

  useEffect(() => {
    loadStock();
  }, []);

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
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">Stock</p>
                    <p className="mt-1 text-sm text-white/70">Live availability for store items.</p>
                  </div>
                  <button
                    type="button"
                    onClick={loadStock}
                    className="h-10 rounded-full border border-white/15 bg-white/10 px-4 text-xs uppercase tracking-[0.2em] text-white/70"
                  >
                    Refresh
                  </button>
                </div>

                {stockStatus === 'loading' && (
                  <p className="mt-4 text-sm text-white/60">Loading stock...</p>
                )}
                {stockStatus === 'error' && (
                  <p className="mt-4 text-sm text-rose-300">{stockError}</p>
                )}

                {stockStatus !== 'loading' && stock.length > 0 && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {stock.map((entry) => {
                      const meta = STOCK_META[entry.id];
                      const label = meta?.label ?? entry.id;
                      const percent =
                        entry.total > 0
                          ? Math.round((entry.remaining / entry.total) * 100)
                          : 0;
                      return (
                        <div
                          key={entry.id}
                          className="rounded-xl border border-white/10 bg-black/40 p-4"
                        >
                          <div className="flex items-center gap-4">
                            {meta?.image ? (
                              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                                <Image
                                  src={meta.image}
                                  alt={label}
                                  fill
                                  className="object-contain p-2"
                                />
                              </div>
                            ) : null}
                            <div>
                              <p className="text-base font-semibold text-white">{label}</p>
                              <p className="mt-1 text-sm text-white/60">
                                Remaining: {pointsFormatter.format(entry.remaining)} /{' '}
                                {pointsFormatter.format(entry.total)} ({percent}%)
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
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
    </div>
  );
}
