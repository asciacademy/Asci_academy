'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';
import { confirmCoursePass, startCoursePass } from '@/lib/pass-actions';

type RazorpayResponse = { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string };
type RazorpayCtor = new (opts: Record<string, unknown>) => { open: () => void; on: (e: string, cb: () => void) => void };

function loadCheckout(): Promise<RazorpayCtor> {
  const w = window as unknown as { Razorpay?: RazorpayCtor };
  if (w.Razorpay) return Promise.resolve(w.Razorpay);
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => (w.Razorpay ? resolve(w.Razorpay) : reject(new Error('Checkout failed to load')));
    s.onerror = () => reject(new Error('Checkout failed to load'));
    document.head.appendChild(s);
  });
}

export default function BuyPassButton({ courseId, label, className = '' }: { courseId: string; label: string; className?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: 'error' | 'ok'; text: string } | null>(null);

  const buy = async () => {
    setBusy(true);
    setMessage(null);
    const { order, error } = await startCoursePass(courseId);
    if (!order) {
      setBusy(false);
      return setMessage({ tone: 'error', text: error ?? 'Could not start the payment.' });
    }
    try {
      const Razorpay = await loadCheckout();
      const rzp = new Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: 'INR',
        name: 'ASCI Academy',
        description: `Course Pass · ${order.courseTitle}`,
        prefill: { name: order.name, email: order.email },
        theme: { color: '#0D6EFD' },
        handler: async (r: RazorpayResponse) => {
          const res = await confirmCoursePass(r.razorpay_order_id, r.razorpay_payment_id, r.razorpay_signature);
          setBusy(false);
          if (res.error) setMessage({ tone: 'error', text: res.error });
          else {
            setMessage({ tone: 'ok', text: 'Course Pass unlocked.' });
            router.refresh();
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on('payment.failed', () => setMessage({ tone: 'error', text: 'The payment did not go through. You have not been charged.' }));
      rzp.open();
    } catch (e) {
      setBusy(false);
      setMessage({ tone: 'error', text: (e as Error).message });
    }
  };

  return (
    <div>
      <button type="button" onClick={buy} disabled={busy}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D6EFD] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#0B5ED7] disabled:opacity-60 ${className}`}>
        <Lock className="h-4 w-4" /> {busy ? 'Opening checkout…' : label}
      </button>
      {message && (
        <p role={message.tone === 'error' ? 'alert' : 'status'} className={`mt-2 text-[13px] font-semibold ${message.tone === 'error' ? 'text-[#b91c1c]' : 'text-mint-dark'}`}>
          {message.text}
        </p>
      )}
    </div>
  );
}
