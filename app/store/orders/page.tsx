'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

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
};

export default function StoreOrdersPage() {
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [visitorId, setVisitorId] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const pointsFormatter = useMemo(() => new Intl.NumberFormat('en-US'), []);

  useEffect(() => {
    const storageKey = 'gamingplus-account';
    const readAccount = () => {
      if (typeof window === 'undefined') return;
      const stored = window.localStorage.getItem(storageKey);
      if (!stored) {
        setVisitorId(null);
        return;
      }
      try {
        const parsed = JSON.parse(stored) as { visitorId?: number | string | null };
        const rawId = parsed?.visitorId;
        const numericId =
          typeof rawId === 'number' ? rawId : rawId ? Number(rawId) : null;
        setVisitorId(Number.isFinite(numericId) ? numericId : null);
      } catch (error) {
        console.error('Failed to read account info', error);
        setVisitorId(null);
      }
    };

    readAccount();
    window.addEventListener('gamingplus-account-updated', readAccount);
    return () => {
      window.removeEventListener('gamingplus-account-updated', readAccount);
    };
  }, []);

  useEffect(() => {
    if (!visitorId) return;
    let isCancelled = false;

    const loadOrders = async () => {
      setStatus('loading');
      setError(null);

      try {
        const response = await fetch(`/api/store/orders?visitorId=${visitorId}`);
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload?.error || 'Failed to load orders');
        }

        if (!isCancelled) {
          setOrders(payload.orders ?? []);
          setStatus('idle');
        }
      } catch (error) {
        if (!isCancelled) {
          const message = error instanceof Error ? error.message : 'Failed to load orders';
          setError(message);
          setStatus('error');
        }
      }
    };

    loadOrders();

    return () => {
      isCancelled = true;
    };
  }, [visitorId]);

  return (
    <div className="min-h-screen relative text-white bg-subtle-glow overflow-hidden">
      <div className="fixed inset-0 bg-main-gradient z-0" />

      <div className="relative z-10 w-full">
        <Header />

        <main className="w-full pt-24 pb-20">
          <section className="mx-auto w-full max-w-5xl px-4">
            <div className="rounded-[28px] border border-white/10 bg-black/40 p-8 sm:p-12 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.8)] backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-black tracking-[0.18em]">My Orders</h1>
                  <p className="mt-3 text-sm text-white/70">
                    Track your redemptions and check delivery status.
                  </p>
                </div>
                <Link
                  href="/store"
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-white/70 transition hover:text-white"
                >
                  Back to store
                </Link>
              </div>

              {!visitorId && (
                <p className="mt-6 text-sm text-white/60">
                  Sign in to see your orders.
                </p>
              )}

              {status === 'loading' && (
                <p className="mt-6 text-sm text-white/60">Loading orders...</p>
              )}

              {status === 'error' && (
                <p className="mt-6 text-sm text-rose-300">{error}</p>
              )}

              {status !== 'loading' && visitorId && orders.length === 0 && (
                <p className="mt-6 text-sm text-white/60">No orders yet.</p>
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
                          Order {order.order_number}
                        </p>
                        <p className="mt-1 text-sm text-white/70">
                          {new Date(order.created_at).toLocaleString()}
                        </p>
                      </div>
                      <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-white/70">
                        {order.status}
                      </span>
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
