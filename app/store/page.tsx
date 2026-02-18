'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { supabase } from '@/lib/supabase';
import { STOCK_LIMITS, STORE_ITEMS } from '@/lib/storeCatalog';
import { useTranslation } from '@/hooks/useLanguage';

import type { StoreItem } from '@/lib/storeCatalog';

type CartLine = {
  item: StoreItem;
  quantity: number;
};

type OrderReceipt = {
  orderNumber: string;
  pointsAfter: number;
};

type StoreOrderSummary = {
  order_id: string;
  order_number: string;
  status: string;
  total_points: number;
  items: Array<{ id: string; name: string; points: number; quantity: number; image?: string }>;
  created_at: string;
};

const phoneStickerShowcase = [
  { id: 'dahi', label: 'Dahi', src: '/store_items/dahi.png' },
  { id: 'playstation', label: 'PlayStation', src: '/store_items/playstation.png' },
  { id: 'sword', label: 'Sword', src: '/store_items/sword.png' },
  { id: 'rock', label: 'Rock', src: '/store_items/rock.png' },
  { id: 'gplus', label: 'G+', src: '/store_items/brosh.png' },
];

const EMPTY_CART: Record<string, number> = {};
const FORCE_OUT_OF_STOCK = true;

export default function StorePage() {
  const { language } = useTranslation();
  const isArabic = language === 'ar';
  const fontFamily = isArabic ? 'font-mokhtar' : 'font-sinter';
  const copy = {
    badge: isArabic ? 'استبدل بالنقاط' : 'Redeem with points',
    title: isArabic ? 'المتجر' : 'Store',
    subtitle: isArabic
      ? 'اختر جائزتك، تحقّق من النقاط، ثم استبدلها. اضغط على أي عنصر لعرضه بشكل أوضح.'
      : 'Pick your reward, check the points, and redeem. Tap any item to see it up close.',
    pointsLabel: isArabic ? 'نقاطك' : 'Your Points',
    viewOrders: isArabic ? 'عرض الطلبات' : 'View orders',
    checkout: isArabic ? 'إتمام الطلب' : 'Checkout',
    cart: isArabic ? 'السلة' : 'Cart',
    cartEmpty: isArabic
      ? 'سلتك فارغة. أضف عناصر للبدء.'
      : 'Your cart is empty. Add items to start building your order.',
    total: isArabic ? 'الإجمالي' : 'Total',
    available: isArabic ? 'المتاح' : 'Available',
    stockLeft: isArabic ? 'المتبقي' : 'In stock',
    outOfStock: isArabic ? 'نفدت الكمية' : 'Out of stock',
    insufficient: isArabic ? 'نقاطك غير كافية لهذا الطلب.' : 'You do not have enough points for this order.',
    tapToView: isArabic ? 'اضغط للمشاهدة' : 'Tap to view',
    item: isArabic ? 'منتج' : 'Item',
    add: isArabic ? 'أضف' : 'Add',
    rewardItem: isArabic ? 'منتج المكافأة' : 'Reward item',
    redeemHint: isArabic
      ? 'استبدل هذا المنتج بنقاطك. اسأل الفريق للتأكد من التوفر.'
      : 'Redeem this item with your points balance. Ask the team to confirm availability.',
    addToCart: isArabic ? 'أضف للسلة' : 'Add to cart',
    orderConfirmed: isArabic
      ? 'تم تأكيد الطلب. رقم طلبك'
      : 'Order confirmed. Your order number is',
    confirmTitle: isArabic ? 'تأكيد الطلب' : 'Confirm your order',
    confirmPrompt: isArabic ? 'هل أنت متأكد من دفع' : 'Are you sure you want to pay',
    cancel: isArabic ? 'إلغاء' : 'Cancel',
    yesPay: isArabic ? 'نعم، ادفع' : 'Yes, pay',
    loading: isArabic ? 'جاري التحميل...' : 'Loading...',
    pointsWord: isArabic ? 'نقطة' : 'points',
    pointsShort: isArabic ? 'النقاط' : 'Points',
    pointsUnavailable: isArabic ? 'النقاط غير متاحة' : 'Points unavailable',
    itemsWord: isArabic ? 'عناصر' : 'items',
    lineTotal: isArabic ? 'إجمالي البند' : 'Line total',
    ordersTitle: isArabic ? 'الطلبات' : 'Orders',
    ordersHint: isArabic ? 'اعرض أرقام طلباتك' : 'View your order numbers',
    orderNumber: isArabic ? 'رقم الطلب' : 'Order number',
    cancelOrder: isArabic ? 'إلغاء الطلب' : 'Cancel order',
    viewOrder: isArabic ? 'عرض الطلب' : 'View order',
    cancelConfirm: isArabic ? 'هل تريد إلغاء الطلب؟' : 'Cancel this order?',
    confirmAction: isArabic ? 'تأكيد' : 'Confirm',
    cancelFailed: isArabic ? 'تعذر إلغاء الطلب.' : 'Could not cancel the order.',
    cancelSuccess: isArabic ? 'تم إلغاء الطلب.' : 'Order canceled.',
    noOrders: isArabic ? 'لا توجد طلبات حتى الآن.' : 'No orders yet.',
    close: isArabic ? 'إغلاق' : 'Close',
    chooseSticker: isArabic ? 'اختر الملصق' : 'Choose a sticker',
    selectedSticker: isArabic ? 'الملصق المختار' : 'Selected sticker',
    chooseStickerPrompt: isArabic ? 'يرجى اختيار ملصق أولاً.' : 'Please choose a sticker first.',
  };
  const [selectedItem, setSelectedItem] = useState<StoreItem | null>(null);
  const [selectedPhoneSticker, setSelectedPhoneSticker] = useState<string | null>(null);
  const [cart, setCart] = useState<Record<string, number>>(EMPTY_CART);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [orderReceipt, setOrderReceipt] = useState<OrderReceipt | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [orders, setOrders] = useState<StoreOrderSummary[]>([]);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [ordersStatus, setOrdersStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [orderQrMap, setOrderQrMap] = useState<Record<string, string>>({});
  const [openOrderMenuId, setOpenOrderMenuId] = useState<string | null>(null);
  const [cancelOrderTarget, setCancelOrderTarget] = useState<StoreOrderSummary | null>(null);
  const [visitorId, setVisitorId] = useState<number | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [currentPoints, setCurrentPoints] = useState<number | null>(null);
  const [pointsStatus, setPointsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [stockLevels, setStockLevels] = useState<
    Record<string, { total: number; remaining: number }>
  >({});
  const [itemVisibility, setItemVisibility] = useState<Record<string, boolean>>({});
  const [visibilityReady, setVisibilityReady] = useState(false);

  const pointsFormatter = useMemo(() => new Intl.NumberFormat('en-US'), []);
  const getRemainingStock = useCallback(
    (itemId: string) => {
      const entry = stockLevels[itemId];
      if (entry) return entry.remaining;
      const fallback = STOCK_LIMITS[itemId];
      return typeof fallback === 'number' ? fallback : null;
    },
    [stockLevels]
  );
  const isItemOutOfStock = useCallback(
    (itemId: string) => {
      if (FORCE_OUT_OF_STOCK) return true;
      const remaining = getRemainingStock(itemId);
      return typeof remaining === 'number' ? remaining <= 0 : false;
    },
    [getRemainingStock]
  );

  const visibleStoreItems = useMemo(
    () => STORE_ITEMS.filter((item) => itemVisibility[item.id] !== false),
    [itemVisibility]
  );

  const cartLines = useMemo<CartLine[]>(() => {
    return Object.entries(cart)
      .map(([id, quantity]) => {
        const item = visibleStoreItems.find((entry) => entry.id === id);
        if (!item || quantity <= 0) return null;
        return { item, quantity };
      })
      .filter((value): value is CartLine => Boolean(value));
  }, [cart, visibleStoreItems]);

  const totalPoints = useMemo(() => {
    return cartLines.reduce((total, line) => total + line.item.points * line.quantity, 0);
  }, [cartLines]);

  const canAfford =
    currentPoints !== null ? currentPoints >= totalPoints : false;
  const canCheckout =
    visitorId !== null &&
    cartLines.length > 0 &&
    checkoutStatus !== 'loading' &&
    canAfford;
  const selectedPhoneStickerOption =
    selectedItem?.id === 'phone-stickers'
      ? phoneStickerShowcase.find((option) => option.id === selectedPhoneSticker) ?? null
      : null;
  const selectedOutOfStock = selectedItem ? isItemOutOfStock(selectedItem.id) : false;

  useEffect(() => {
    if (selectedItem?.id === 'phone-stickers') {
      setSelectedPhoneSticker(phoneStickerShowcase[0]?.id ?? null);
    } else {
      setSelectedPhoneSticker(null);
    }
  }, [selectedItem]);

  const handleAddSelectedItem = () => {
    if (!selectedItem) return;
    if (selectedItem.id === 'phone-stickers' && !selectedPhoneSticker) {
      setToastMessage(copy.chooseStickerPrompt);
      return;
    }
    addToCart(selectedItem);
  };

  useEffect(() => {
    const storageKey = 'gamingplus-account';
    const readAccount = () => {
      if (typeof window === 'undefined') return;
      const stored = window.localStorage.getItem(storageKey);
      if (!stored) {
        setVisitorId(null);
        setEmail(null);
        return;
      }
      try {
        const parsed = JSON.parse(stored) as {
          visitorId?: number | string | null;
          email?: string | null;
        };
        const rawId = parsed?.visitorId;
        const numericId =
          typeof rawId === 'number' ? rawId : rawId ? Number(rawId) : null;
        setVisitorId(Number.isFinite(numericId) ? numericId : null);
        setEmail(parsed?.email ?? null);
      } catch (error) {
        console.error('Failed to read account info', error);
        setVisitorId(null);
        setEmail(null);
      }
    };

    readAccount();
    window.addEventListener('gamingplus-account-updated', readAccount);
    return () => {
      window.removeEventListener('gamingplus-account-updated', readAccount);
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;

    const loadPoints = async () => {
      if (!email && !visitorId) {
        setCurrentPoints(null);
        return;
      }

      setPointsStatus('loading');

      try {
        let resolvedVisitorId = visitorId;

        if (!resolvedVisitorId && email) {
          const { data, error } = await supabase
            .from('visitors')
            .select('visitor_id')
            .eq('email', email)
            .limit(1);

          if (!error) {
            const fetchedId = data?.[0]?.visitor_id;
            resolvedVisitorId = typeof fetchedId === 'number' ? fetchedId : null;
            if (resolvedVisitorId && !isCancelled) {
              setVisitorId(resolvedVisitorId);
            }
          }
        }

        if (!resolvedVisitorId) {
          if (!isCancelled) {
            setCurrentPoints(null);
            setPointsStatus('idle');
          }
          return;
        }

        const { data, error } = await supabase
          .from('pointtable')
          .select('current_points')
          .eq('visitor_id', resolvedVisitorId)
          .limit(1);

        if (error) {
          if (!isCancelled) {
            setPointsStatus('error');
          }
          return;
        }

        const points =
          typeof data?.[0]?.current_points === 'number'
            ? data[0].current_points
            : null;

        if (!isCancelled) {
          setCurrentPoints(points);
          setPointsStatus('idle');
        }
      } catch (error) {
        console.error('Failed to load points', error);
        if (!isCancelled) {
          setPointsStatus('error');
        }
      }
    };

    loadPoints();

    return () => {
      isCancelled = true;
    };
  }, [email, visitorId]);

  useEffect(() => {
    let isCancelled = false;

    const loadStock = async () => {
      try {
        const response = await fetch('/api/store/stock');
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload?.error || 'Failed to load stock');
        }

        const entries = Array.isArray(payload?.stock) ? payload.stock : [];
        const mapped: Record<string, { total: number; remaining: number }> = {};

        for (const entry of entries) {
          const id = typeof entry?.id === 'string' ? entry.id : null;
          if (!id) continue;
          const total = Number(entry?.total ?? 0);
          const remaining = Number(entry?.remaining ?? 0);
          mapped[id] = {
            total: Number.isFinite(total) ? total : 0,
            remaining: Number.isFinite(remaining) ? remaining : 0,
          };
        }

        if (!isCancelled) {
          setStockLevels(mapped);
        }
      } catch (error) {
        if (!isCancelled) {
          console.error('Failed to load stock', error);
        }
      }
    };

    loadStock();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;

    const loadVisibility = async () => {
      try {
        const response = await fetch('/api/store/items');
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload?.error || 'Failed to load item visibility');
        }

        const entries = Array.isArray(payload?.items) ? payload.items : [];
        const mapped: Record<string, boolean> = {};

        for (const entry of entries) {
          const id = typeof entry?.item_id === 'string' ? entry.item_id : null;
          if (!id) continue;
          mapped[id] = entry?.is_visible === false ? false : true;
        }

        if (!isCancelled) {
          setItemVisibility(mapped);
          setVisibilityReady(true);
        }
      } catch (error) {
        if (!isCancelled) {
          console.error('Failed to load store item visibility', error);
          setItemVisibility({});
          setVisibilityReady(true);
        }
      }
    };

    loadVisibility();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!visibilityReady) return;
    setCart((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const id of Object.keys(next)) {
        if (itemVisibility[id] === false) {
          delete next[id];
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [itemVisibility, visibilityReady]);

  useEffect(() => {
    if (!visibilityReady || !selectedItem) return;
    if (itemVisibility[selectedItem.id] === false) {
      setSelectedItem(null);
    }
  }, [itemVisibility, selectedItem, visibilityReady]);

  useEffect(() => {
    if (!visitorId) {
      setOrders([]);
      return;
    }
    let isCancelled = false;

    const loadOrders = async () => {
      setOrdersStatus('loading');
      try {
        const response = await fetch(`/api/store/orders?visitorId=${visitorId}`);
        const payload = await response.json();
        if (!response.ok) {
          throw new Error(payload?.error || 'Failed to load orders');
        }
        if (!isCancelled) {
          setOrders(payload.orders ?? []);
          setOrdersStatus('idle');
        }
      } catch (error) {
        if (!isCancelled) {
          console.error('Failed to load orders', error);
          setOrdersStatus('error');
        }
      }
    };

    loadOrders();

    return () => {
      isCancelled = true;
    };
  }, [visitorId]);

  useEffect(() => {
    if (!selectedItem && !checkoutOpen && !ordersOpen) {
      document.body.style.overflow = '';
      return;
    }

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
        setCheckoutOpen(false);
        setOrdersOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedItem, checkoutOpen, ordersOpen]);

  const toggleOrderDetails = useCallback((orderId: string) => {
    setExpandedOrderId((prev) => (prev === orderId ? null : orderId));
  }, []);

  const performCancelOrder = useCallback(
    async (order: StoreOrderSummary) => {
      const isDelivered = order.status?.toLowerCase() === 'delivered';
      if (isDelivered) return;
      try {
        const response = await fetch('/api/store/orders/cancel', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: order.order_id, visitorId }),
        });
        const payload = (await response.json()) as { error?: string; pointsAfter?: number };
        if (!response.ok) {
          throw new Error(payload?.error || copy.cancelFailed);
        }
        setOrders((prev) => prev.filter((entry) => entry.order_id !== order.order_id));
        if (expandedOrderId === order.order_id) {
          setExpandedOrderId(null);
        }
        setToastMessage(copy.cancelSuccess);
        if (typeof payload.pointsAfter === 'number') {
          setCurrentPoints(payload.pointsAfter);
        }
      } catch (error) {
        console.error('Cancel order failed', error);
        setToastMessage(copy.cancelFailed);
      }
    },
    [copy.cancelFailed, copy.cancelSuccess, expandedOrderId, visitorId]
  );

  const ensureOrderQr = useCallback(
    async (order: StoreOrderSummary) => {
      if (orderQrMap[order.order_id]) return;
      try {
        const { default: QRCode } = await import('qrcode');
        const dataUrl = await QRCode.toDataURL(order.order_number, {
          width: 180,
          margin: 1,
          errorCorrectionLevel: 'M',
          color: {
            dark: '#ffffff',
            light: '#0b0a12',
          },
        });
        setOrderQrMap((prev) => ({ ...prev, [order.order_id]: dataUrl }));
      } catch (error) {
        console.error('Failed to generate order QR', error);
      }
    },
    [orderQrMap]
  );

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = (item: StoreItem, quantity = 1) => {
    if (isItemOutOfStock(item.id)) {
      setToastMessage(copy.outOfStock);
      return;
    }
    setCart((prev) => {
      const currentQty = prev[item.id] ?? 0;
      return {
        ...prev,
        [item.id]: currentQty + quantity,
      };
    });

    setToastMessage(isArabic ? 'تمت إضافة العنصر إلى السلة.' : 'Added to cart.');
  };

  const updateQuantity = (itemId: string, nextQuantity: number) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (nextQuantity <= 0) {
        delete updated[itemId];
      } else {
        updated[itemId] = nextQuantity;
      }
      return updated;
    });
  };

  const handleCheckout = async () => {
    if (!visitorId || cartLines.length === 0) return;

    if (currentPoints !== null && totalPoints > currentPoints) {
      setCheckoutStatus('error');
      setCheckoutError(copy.insufficient);
      return;
    }

    setCheckoutStatus('loading');
    setCheckoutError(null);

    try {
      const response = await fetch('/api/store/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitorId,
          email,
          items: cartLines.map((line) => ({
            id: line.item.id,
            quantity: line.quantity,
          })),
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to place order');
      }

      setOrderReceipt({
        orderNumber: payload.orderNumber,
        pointsAfter: payload.pointsAfter,
      });
      setCurrentPoints(payload.pointsAfter ?? currentPoints);
      setStockLevels((prev) => {
        if (!Object.keys(prev).length) return prev;
        const updated = { ...prev };
        for (const line of cartLines) {
          const entry = updated[line.item.id];
          if (!entry) continue;
          updated[line.item.id] = {
            ...entry,
            remaining: Math.max(0, entry.remaining - line.quantity),
          };
        }
        return updated;
      });
      setCart(EMPTY_CART);
      setCheckoutOpen(false);
      setCheckoutStatus('idle');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Checkout failed';
      setCheckoutError(message);
      setCheckoutStatus('error');
    }
  };

  return (
    <div
      className={`min-h-screen relative text-white overflow-hidden ${fontFamily}`}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="relative z-10 w-full">
        <Header />

        <main className="w-full pt-24 pb-20">
          <section className="mx-auto w-full max-w-6xl px-4">
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-8 sm:p-12 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ec0144]/60 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_25%,rgba(203,1,182,0.18),transparent_55%)]" />
              <div
                className={`relative z-10 flex flex-col gap-6 sm:items-center sm:justify-between ${
                  isArabic ? 'sm:flex-row-reverse sm:text-right' : 'sm:flex-row sm:text-left'
                }`}
              >
                <div className={isArabic ? 'text-right' : 'text-left'}>
                  <h1
                    className={`mt-4 text-3xl sm:text-5xl font-black ${isArabic ? '' : 'tracking-[0.2em]'}`}
                    style={
                      isArabic
                        ? undefined
                        : { fontFamily: '"PixelAE", "Sinter", sans-serif' }
                    }
                  >
                    {copy.title}
                  </h1>
                  <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/70">
                    {copy.subtitle}
                  </p>
                </div>
                <div
                  className={`flex flex-col gap-4 ${
                    isArabic ? 'items-end sm:items-start' : 'items-start sm:items-end'
                  }`}
                >
                  <div
                    className={`relative flex items-center gap-4 rounded-2xl border border-white/12 bg-gradient-to-br from-[#24101d]/95 via-[#160b14]/98 to-[#0f070d]/98 px-5 py-3 shadow-[0_20px_60px_-32px_rgba(236,1,68,0.45)] backdrop-blur-sm ${
                      isArabic ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_20%_20%,rgba(236,1,68,0.2),transparent_55%)]" />
                    <div
                      className={`relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] uppercase text-white/80 ${
                        isArabic ? 'tracking-[0.16em]' : 'tracking-[0.28em]'
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-[#ec0144] shadow-[0_0_10px_rgba(236,1,68,0.9)]" />
                      {copy.pointsLabel}
                    </div>
                  <div className="relative flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black tracking-[0.08em] text-white drop-shadow-[0_6px_18px_rgba(236,1,68,0.35)]">
                      {pointsStatus === 'loading' && copy.loading}
                      {pointsStatus !== 'loading' && currentPoints !== null
                        ? pointsFormatter.format(currentPoints)
                        : pointsStatus !== 'loading' && '—'}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">
                      {copy.pointsShort}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {orders.length > 0 && (
            <button
              type="button"
              onClick={() => setOrdersOpen(true)}
              className={`mt-6 w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-white/80 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.7)] backdrop-blur-sm transition hover:border-white/30 ${
                isArabic ? 'text-right' : 'text-left'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{copy.ordersTitle}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                  {orders.length}
                </span>
              </div>
              <p className="mt-1 text-xs text-white/60">{copy.ordersHint}</p>
            </button>
          )}

          {orderReceipt && (
            <div
              className={`mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-6 py-4 text-sm text-emerald-100 ${
                  isArabic ? 'text-right' : 'text-left'
                }`}
              >
                {copy.orderConfirmed}{' '}
                <span className="font-semibold">{orderReceipt.orderNumber}</span>.
              </div>
            )}

            <div className="mt-10 grid gap-8 lg:grid-cols-[2.2fr_1fr]">
              <div className="grid gap-4 sm:gap-5 grid-cols-2 sm:grid-cols-2">
                {visibleStoreItems.map((item) => {
                  const isOutOfStock = isItemOutOfStock(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          setSelectedItem(item);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      className={`group relative flex h-full w-full ${
                        isArabic ? 'text-right' : 'text-left'
                      }`}
                    >
                      <div className="pointer-events-none absolute right-4 top-3 z-20 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 shadow-[0_10px_24px_-18px_rgba(0,0,0,0.7)] backdrop-blur">
                        {pointsFormatter.format(item.points)} {copy.pointsWord}
                      </div>
                      {isOutOfStock && (
                        <div className="pointer-events-none absolute left-4 top-3 z-20 rounded-full border border-rose-300/30 bg-rose-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-100 shadow-[0_10px_24px_-18px_rgba(0,0,0,0.7)] backdrop-blur">
                          {copy.outOfStock}
                        </div>
                      )}
                      <div
                        className={`absolute -inset-px rounded-[28px] bg-gradient-to-br ${item.accent} opacity-55 blur-2xl transition-opacity duration-300 group-hover:opacity-90`}
                        aria-hidden="true"
                      />
                      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#2b1322]/95 via-[#180b15]/98 to-[#0f070d]/98 p-5 shadow-[0_25px_70px_-45px_rgba(236,1,68,0.35)] backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ec0144]/60 to-transparent" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(236,1,68,0.18),transparent_55%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(203,1,182,0.16),transparent_55%)]" />
                        <div className="relative z-10 mt-5 flex-1 rounded-2xl p-4">
                          {item.image ? (
                            <div className="relative h-40 w-full">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className={`object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.7)] ${
                                  item.id === 'notebook'
                                    ? 'scale-150'
                                    : item.id === 'mug'
                                    ? 'scale-90'
                                    : ''
                                }`}
                              />
                            </div>
                          ) : (
                            <div className="flex h-40 w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg font-bold text-white/70">
                              {item.name
                                .split(' ')
                                .map((word) => word[0])
                                .join('')}
                            </div>
                          )}
                        </div>
                        <div className="relative z-10 mt-5 flex items-center justify-between">
                          <div className={isArabic ? 'text-right' : 'text-left'}>
                            <h3 className="text-lg font-semibold text-white">
                              {item.name}
                            </h3>
                            <p
                              className={`mt-1 text-xs uppercase text-white/50 ${
                                isArabic ? 'tracking-[0.16em]' : 'tracking-[0.2em]'
                              }`}
                            >
                              {copy.tapToView}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              if (item.id === 'phone-stickers') {
                                setSelectedItem(item);
                                return;
                              }
                              addToCart(item);
                            }}
                            disabled={isOutOfStock}
                            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isOutOfStock ? copy.outOfStock : copy.add}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className={`relative h-fit overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#2b1322]/95 via-[#180b15]/98 to-[#0f070d]/98 p-6 shadow-[0_25px_70px_-45px_rgba(236,1,68,0.35)] backdrop-blur-sm lg:sticky lg:top-28 ${
                  isArabic ? 'text-right' : 'text-left'
                }`}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ec0144]/60 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(236,1,68,0.18),transparent_55%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(203,1,182,0.16),transparent_55%)]" />
                <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">{copy.cart}</h2>
                  <span
                    className={`text-xs uppercase text-white/50 ${
                      isArabic ? 'tracking-[0.16em]' : 'tracking-[0.3em]'
                    }`}
                  >
                    {cartLines.length} {copy.itemsWord}
                  </span>
                </div>

                {cartLines.length === 0 ? (
                  <p className="mt-6 text-sm text-white/60">{copy.cartEmpty}</p>
                ) : (
                  <div className="mt-6 space-y-4">
                    {cartLines.map((line) => {
                      return (
                        <div
                          key={line.item.id}
                          className="rounded-2xl border border-white/10 bg-black/30 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-semibold text-white">
                                {line.item.name}
                              </p>
                              <p className="text-xs text-white/50">
                                {pointsFormatter.format(line.item.points)} {copy.pointsWord}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(line.item.id, line.quantity - 1)
                                }
                                className="h-8 w-8 rounded-full border border-white/10 bg-white/10 text-white"
                              >
                                −
                              </button>
                              <span className="min-w-[32px] text-center text-sm">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(line.item.id, line.quantity + 1)
                                }
                                className="h-8 w-8 rounded-full border border-white/10 bg-white/10 text-white disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <div className="mt-3 text-xs text-white/60">
                            {copy.lineTotal}:{' '}
                            <span className="text-white">
                              {pointsFormatter.format(
                                line.item.points * line.quantity
                              )}{' '}
                              {copy.pointsWord}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4 shadow-[0_16px_45px_-30px_rgba(0,0,0,0.6)]">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">{copy.total}</span>
                    <span className="font-semibold">
                      {pointsFormatter.format(totalPoints)} {copy.pointsWord}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-white/50">
                    {currentPoints !== null
                      ? `${copy.available}: ${pointsFormatter.format(currentPoints)} ${copy.pointsWord}`
                      : copy.pointsUnavailable}
                  </div>
                  {currentPoints !== null && totalPoints > currentPoints && (
                    <p className="mt-2 text-xs text-rose-300">{copy.insufficient}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setCheckoutOpen(true)}
                  disabled={!canCheckout}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#ec0144] via-[#ff1a6b] to-[#cb01b6] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-[0_20px_50px_-25px_rgba(236,1,68,0.7)] transition hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {copy.checkout}
                </button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <ScrollToTop />
      </div>

      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          />
          <div
            className={`relative w-full max-w-3xl overflow-hidden rounded-[32px] border border-[#2a1f2f]/80 bg-[linear-gradient(135deg,rgba(22,18,30,0.98),rgba(10,8,16,0.98))] p-6 sm:p-10 shadow-[0_45px_120px_-55px_rgba(236,1,68,0.35)] ${
              isArabic ? 'text-right' : 'text-left'
            }`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(236,1,68,0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(203,1,182,0.16),transparent_55%)]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/50 to-transparent" />
            <div className="relative z-10 grid gap-8 sm:grid-cols-[1.2fr_0.8fr] sm:items-center">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="absolute right-4 top-2 z-10 text-5xl leading-none font-bold text-white/85 transition hover:text-white"
                  aria-label="Close"
                >
                  ×
                </button>
                {selectedItem.id === 'phone-stickers' ? (
                  <div>
                    <p
                      className={`mb-3 text-xs uppercase text-white/60 ${
                        isArabic ? 'tracking-[0.16em]' : 'tracking-[0.3em]'
                      }`}
                    >
                      {copy.chooseSticker}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {phoneStickerShowcase.map((sticker, index) => {
                        const isSelected = selectedPhoneSticker === sticker.id;
                        return (
                          <button
                            key={sticker.id}
                            type="button"
                            onClick={() => setSelectedPhoneSticker(sticker.id)}
                            aria-pressed={isSelected}
                            className={`group relative w-full overflow-hidden rounded-xl border bg-black/20 p-2 transition ${
                              index === phoneStickerShowcase.length - 1
                                ? 'col-span-2 h-20 sm:h-24'
                                : 'h-24 sm:h-28'
                            } ${
                              isSelected
                                ? 'border-[#ec0144]/60 ring-2 ring-[#ec0144]/40'
                                : 'border-white/10 hover:border-white/30'
                            }`}
                          >
                            <Image
                              src={sticker.src}
                              alt={sticker.label}
                              fill
                              className="object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.65)]"
                            />
                            <span className="absolute bottom-2 right-2 rounded-full border border-white/10 bg-black/40 px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] text-white/70">
                              {sticker.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : selectedItem.image ? (
                  <div className="relative h-64 w-full">
                    <Image
                      src={selectedItem.image}
                      alt={selectedItem.name}
                      fill
                      className={`object-contain drop-shadow-[0_25px_55px_rgba(0,0,0,0.8)] ${
                        selectedItem.id === 'notebook'
                          ? 'scale-150'
                          : selectedItem.id === 'mug'
                          ? 'scale-90'
                          : ''
                      }`}
                    />
                  </div>
                ) : (
                  <div className="flex h-64 w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 text-3xl font-bold text-white/70">
                    {selectedItem.name
                      .split(' ')
                      .map((word) => word[0])
                      .join('')}
                  </div>
                )}
              </div>
              <div className={isArabic ? 'text-right' : 'text-left'}>
                <p
                  className={`text-xs uppercase text-white/60 ${
                    isArabic ? 'tracking-[0.16em]' : 'tracking-[0.35em]'
                  }`}
                >
                  {copy.rewardItem}
                </p>
                <h2 className="mt-3 text-3xl font-black text-white">
                  {selectedItem.name}
                </h2>
                <p className="mt-4 text-sm text-white/70">{copy.redeemHint}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {selectedPhoneStickerOption ? (
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs text-white/70">
                      <span
                        className={`uppercase text-white/50 ${
                          isArabic ? 'tracking-[0.16em]' : 'tracking-[0.3em]'
                        }`}
                      >
                        {copy.selectedSticker}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {selectedPhoneStickerOption.label}
                      </span>
                    </div>
                  ) : null}
                  <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-[linear-gradient(135deg,rgba(236,1,68,0.2),rgba(255,255,255,0.08))] px-5 py-2 shadow-[0_16px_40px_-25px_rgba(236,1,68,0.4)]">
                    <span className="h-2 w-2 rounded-full bg-[#ec0144] shadow-[0_0_12px_rgba(236,1,68,0.9)]" />
                    <span
                      className={`text-xs uppercase text-white/70 ${
                        isArabic ? 'tracking-[0.16em]' : 'tracking-[0.3em]'
                      }`}
                    >
                      {copy.pointsShort}
                    </span>
                    <span className="text-lg font-black text-white">
                      {pointsFormatter.format(selectedItem.points)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAddSelectedItem}
                  disabled={
                    selectedOutOfStock ||
                    (selectedItem.id === 'phone-stickers' && !selectedPhoneSticker)
                  }
                  className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#ec0144] via-[#ff1a6b] to-[#cb01b6] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-[0_20px_50px_-25px_rgba(236,1,68,0.7)] transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {selectedOutOfStock ? copy.outOfStock : copy.addToCart}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={() => setCheckoutOpen(false)}
          />
          <div
            className={`relative w-full max-w-3xl overflow-hidden rounded-[32px] border border-white/15 bg-[linear-gradient(140deg,rgba(16,14,24,0.98),rgba(8,8,14,0.98))] p-6 sm:p-10 shadow-[0_45px_120px_-55px_rgba(0,0,0,0.9)] ${
              isArabic ? 'text-right' : 'text-left'
            }`}
          >
            <button
              type="button"
              onClick={() => setCheckoutOpen(false)}
              className="absolute right-3 top-3 text-5xl leading-none font-bold text-white/85 transition hover:text-white"
              aria-label="Close"
            >
              ×
            </button>
            <h2 className="text-2xl font-black">{copy.confirmTitle}</h2>
            <p className="mt-2 text-sm text-white/70">
              {copy.confirmPrompt}{' '}
              <span className="font-semibold text-white">
                {pointsFormatter.format(totalPoints)} {copy.pointsWord}
              </span>
              ?
            </p>

            <div className="mt-6 space-y-3">
              {cartLines.map((line) => (
                <div
                  key={line.item.id}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {line.item.name}
                    </p>
                    <p className="text-xs text-white/50">
                      {line.quantity} × {pointsFormatter.format(line.item.points)}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">
                    {pointsFormatter.format(line.item.points * line.quantity)} {copy.pointsWord}
                  </span>
                </div>
              ))}
            </div>

            {!canAfford && currentPoints !== null && (
              <p className="mt-4 text-sm text-rose-300">{copy.insufficient}</p>
            )}

            {checkoutError && (
              <p className="mt-4 text-sm text-rose-300">{checkoutError}</p>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="rounded-full border border-white/15 bg-white/10 px-6 py-3 text-xs uppercase tracking-[0.3em] text-white/70"
              >
                {copy.cancel}
              </button>
              <button
                type="button"
                onClick={handleCheckout}
                disabled={!canCheckout}
                className="rounded-full bg-gradient-to-r from-[#ec0144] via-[#ff1a6b] to-[#cb01b6] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-[0_20px_50px_-25px_rgba(236,1,68,0.7)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {checkoutStatus === 'loading'
                  ? isArabic
                    ? 'جارٍ المعالجة...'
                    : 'Processing...'
                  : copy.yesPay}
              </button>
            </div>
          </div>
        </div>
      )}

      {ordersOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setOrdersOpen(false)}
          />
          <div
            className={`relative w-full max-w-2xl overflow-visible rounded-[36px] border border-[#2a1f2f]/80 bg-[linear-gradient(135deg,rgba(24,18,34,0.98),rgba(10,8,16,0.98))] p-6 sm:p-10 shadow-[0_45px_120px_-55px_rgba(236,1,68,0.35)] ${
              isArabic ? 'text-right' : 'text-left'
            }`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(236,1,68,0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(203,1,182,0.16),transparent_55%)]" />
            <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/50 to-transparent" />
            <button
              type="button"
              onClick={() => setOrdersOpen(false)}
              className="absolute right-3 top-3 text-5xl leading-none font-bold text-white/85 transition hover:text-white"
              aria-label={copy.close}
            >
              ×
            </button>
            <div className="relative z-10">
              <h2 className="text-2xl font-black">{copy.ordersTitle}</h2>
              <p className="mt-2 text-sm text-white/70">{copy.ordersHint}</p>
            </div>

            <div className="relative z-10 mt-6 space-y-3">
              {ordersStatus === 'loading' && (
                <p className="text-sm text-white/60">{copy.loading}</p>
              )}
              {ordersStatus !== 'loading' && orders.length === 0 && (
                <p className="text-sm text-white/60">{copy.noOrders}</p>
              )}
              {orders.map((order) => {
                const isExpanded = expandedOrderId === order.order_id;
                return (
                  <div
                    key={order.order_id}
                    className="relative overflow-visible rounded-[24px] border border-white/10 bg-[linear-gradient(120deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] px-5 py-3 shadow-[0_12px_35px_-25px_rgba(0,0,0,0.7)]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                          {copy.orderNumber}: {order.order_number}
                        </p>
                        <p className="mt-1 text-xs text-white/50">
                          {new Date(order.created_at).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {order.status?.toLowerCase() !== 'delivered' ? (
                          <button
                            type="button"
                            onClick={() => {
                              void ensureOrderQr(order);
                              toggleOrderDetails(order.order_id);
                            }}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/70 transition hover:text-white"
                            aria-label="Show order QR"
                          >
                            <Image
                              src="/icons8-qr-100.png"
                              alt=""
                              width={20}
                              height={20}
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          </button>
                        ) : (
                          <span className="text-[10px] uppercase tracking-[0.3em] text-emerald-200">
                            Delivered
                          </span>
                        )}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenOrderMenuId((prev) =>
                                prev === order.order_id ? null : order.order_id
                              )
                            }
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/70 transition hover:text-white"
                            aria-label="Order actions"
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
                              <path
                                fill="currentColor"
                                d="M12 5.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5Zm0 8.25a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5Zm0 8.25a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5Z"
                              />
                            </svg>
                          </button>
                          {openOrderMenuId === order.order_id && (
                            <div className="absolute right-0 top-11 z-30 min-w-[180px] overflow-hidden rounded-2xl border border-white/15 bg-[#140c18] shadow-[0_18px_45px_-25px_rgba(0,0,0,0.7)]">
                              <button
                                type="button"
                                onClick={() => {
                                  toggleOrderDetails(order.order_id);
                                  setOpenOrderMenuId(null);
                                }}
                                className="flex w-full items-center gap-2 px-4 py-3 text-left text-xs uppercase tracking-[0.2em] text-white/80 hover:bg-white/10"
                              >
                                {copy.viewOrder}
                              </button>
                              {order.status?.toLowerCase() !== 'delivered' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCancelOrderTarget(order);
                                    setOpenOrderMenuId(null);
                                  }}
                                  className="flex w-full items-center gap-2 px-4 py-3 text-left text-xs uppercase tracking-[0.2em] text-rose-200 hover:bg-white/10"
                                >
                                  {copy.cancelOrder}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    {isExpanded && (
                      <div className="mt-4 grid gap-4 rounded-xl border border-white/10 bg-black/30 px-4 py-3">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                              {copy.orderNumber}
                            </p>
                            <p className="mt-2 text-sm font-semibold text-white">
                              {order.order_number}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                              {copy.pointsWord}
                            </p>
                            <p className="mt-2 text-sm font-semibold text-white">
                              {pointsFormatter.format(order.total_points)}
                            </p>
                          </div>
                        </div>
                        {order.items?.length > 0 && (
                          <div className="border-t border-white/10 pt-3 text-left">
                            <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">
                              {copy.itemsWord}
                            </p>
                            <div className="mt-2 grid gap-2 text-xs text-white/70">
                              {order.items.map((item) => (
                                <div
                                  key={`${order.order_id}-${item.id}`}
                                  className="flex items-center justify-between"
                                >
                                  <span className="truncate">
                                    {item.quantity} × {item.name}
                                  </span>
                                  <span className="text-white/60">
                                    {pointsFormatter.format(item.points * item.quantity)}{' '}
                                    {copy.pointsWord}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {cancelOrderTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-10">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={() => setCancelOrderTarget(null)}
          />
          <div className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(140deg,rgba(18,14,24,0.98),rgba(10,8,14,0.98))] p-6 shadow-[0_35px_90px_-45px_rgba(0,0,0,0.85)]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/50 to-transparent" />
            <h3 className="text-lg font-semibold text-white">{copy.cancelConfirm}</h3>
            <p className="mt-3 text-sm text-white/70">
              {copy.orderNumber}: {cancelOrderTarget.order_number}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setCancelOrderTarget(null)}
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-xs uppercase tracking-[0.3em] text-white/70 hover:bg-white/10"
              >
                {copy.cancel}
              </button>
              <button
                type="button"
                onClick={async () => {
                  const target = cancelOrderTarget;
                  setCancelOrderTarget(null);
                  if (target) {
                    await performCancelOrder(target);
                  }
                }}
                className="rounded-full bg-gradient-to-r from-[#ec0144] via-[#ff1a6b] to-[#cb01b6] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-[0_20px_50px_-25px_rgba(236,1,68,0.7)]"
              >
                {copy.confirmAction}
              </button>
            </div>
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <div className="rounded-full border border-white/15 bg-black/70 px-5 py-3 text-xs uppercase tracking-[0.25em] text-white/80 shadow-[0_18px_40px_-20px_rgba(236,1,68,0.6)] backdrop-blur-sm">
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}
