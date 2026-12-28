import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  INDIAN_STATES,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
  STANDARD_SHIPPING_FEE,
  formatINR,
} from '../data/catalog';
import type { BagItem, PlacedOrder } from '../types';
import { BrandImage } from './BrandImage';

interface CheckoutModalProps {
  open: boolean;
  items: BagItem[];
  promoApplied: boolean;
  onClose: () => void;
  onPlaceOrder: (order: PlacedOrder) => void;
}

export function CheckoutModal({
  open,
  items,
  promoApplied,
  onClose,
  onPlaceOrder,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [pinCode, setPinCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!open) {
      setConfirmedOrder(null);
      setFormError('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
  const discountedSubtotal = subtotal - discount;
  const shipping =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = discountedSubtotal + shipping;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pinCode.trim().length < 6 || !/^\d{6}$/.test(pinCode.trim())) {
      setFormError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setFormError('');

    const orderNum = Math.floor(1000 + Math.random() * 9000);
    const order: PlacedOrder = {
      orderId: `VYR-${new Date().getFullYear()}-${orderNum}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      items: [...items],
      subtotal,
      discount,
      shipping,
      total,
      paymentMethod,
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      state,
      pinCode: pinCode.trim(),
      status: 'Confirmed',
    };

    setConfirmedOrder(order);
    onPlaceOrder(order);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-jet-black/65 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div
        className="bg-pure-white border border-outline-variant rounded-sm w-full max-w-4xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-[22px] font-medium text-jet-black">
            {confirmedOrder ? 'Order Confirmed' : 'Express Checkout'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm hover:bg-off-white text-jet-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          {confirmedOrder ? (
            <div className="max-w-xl mx-auto text-center space-y-6 py-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-success/10 text-success flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-mono font-medium uppercase tracking-[0.12em] text-secondary-ink">
                  Order #{confirmedOrder.orderId}
                </p>
                <h3 className="font-headline text-[28px] font-medium text-jet-black">
                  Thank you, {confirmedOrder.customerName}
                </h3>
                <p className="text-sm text-charcoal-grey">
                  Your order is confirmed and preparing for express dispatch to{' '}
                  {confirmedOrder.city}, {confirmedOrder.state}.
                </p>
              </div>

              <div className="bg-off-white border border-outline-variant rounded-sm p-5 text-left space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary-ink">Payment Method</span>
                  <span className="font-semibold text-jet-black">
                    {confirmedOrder.paymentMethod === 'COD'
                      ? 'Cash on Delivery'
                      : confirmedOrder.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-ink">Items</span>
                  <span className="font-semibold text-jet-black tabular-nums">
                    {confirmedOrder.items.reduce((s, i) => s + i.qty, 0)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-outline-variant">
                  <span className="font-semibold text-jet-black">Total Amount</span>
                  <span className="font-semibold text-jet-black tabular-nums">
                    {formatINR(confirmedOrder.total)}
                  </span>
                </div>
                <p className="text-xs text-secondary-ink pt-1">
                  Delivering to: {confirmedOrder.address}, {confirmedOrder.city},{' '}
                  {confirmedOrder.state} — {confirmedOrder.pinCode}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="bg-jet-black text-pure-white px-8 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal-grey transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-jet-black">
                    Shipping Address
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-charcoal-grey">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Arjun Mehta"
                        className="w-full bg-pure-white border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm text-jet-black focus:border-jet-black focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-charcoal-grey">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98200 00000"
                        className="w-full bg-pure-white border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm text-jet-black focus:border-jet-black focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-charcoal-grey">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="arjun@example.com"
                      className="w-full bg-pure-white border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm text-jet-black focus:border-jet-black focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-charcoal-grey">
                      Street Address &amp; Landmark
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat 4B, Pali Hill Road, Bandra West"
                      className="w-full bg-pure-white border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm text-jet-black focus:border-jet-black focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-charcoal-grey">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Mumbai"
                        className="w-full bg-pure-white border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm text-jet-black focus:border-jet-black focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-charcoal-grey">
                        State
                      </label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full bg-pure-white border border-outline-variant rounded-sm px-3 py-2.5 text-sm text-jet-black focus:border-jet-black focus:outline-none"
                      >
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-charcoal-grey">
                        PIN Code
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                        placeholder="400050"
                        className="w-full bg-pure-white border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm text-jet-black font-mono tabular-nums focus:border-jet-black focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-jet-black">
                    Payment Method
                  </h3>
                  <div className="grid grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'UPI', label: 'UPI' },
                        { id: 'Card', label: 'Card' },
                        { id: 'COD', label: 'Cash on Delivery' },
                      ] as const
                    ).map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`px-3 py-3 rounded-sm text-xs font-semibold border transition-colors ${
                          paymentMethod === method.id
                            ? 'bg-jet-black text-pure-white border-jet-black'
                            : 'bg-pure-white text-jet-black border-outline-variant hover:border-jet-black'
                        }`}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-secondary-ink">
                    {paymentMethod === 'COD'
                      ? 'Pay with cash or UPI upon delivery. Orders are verified via SMS.'
                      : 'Demo storefront checkout — no real payment is charged.'}
                  </p>
                </div>

                {formError && <p className="text-xs text-error">{formError}</p>}
              </div>

              <div className="lg:col-span-5 bg-off-white border border-outline-variant rounded-sm p-5 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-jet-black">
                    Order Summary
                  </h3>
                  <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                    {items.map((item) => (
                      <div
                        key={`${item.id}-${item.size}-${item.color}`}
                        className="flex items-center gap-3"
                      >
                        <div className="w-12 h-14 shrink-0 overflow-hidden rounded-sm border border-outline-variant bg-pure-white">
                          <BrandImage
                            src={item.img}
                            alt={item.name}
                            positionClass={item.imgPositionClass}
                            className="w-full h-full"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-jet-black truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-secondary-ink">
                            Size {item.size} · Qty {item.qty}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-jet-black tabular-nums">
                          {formatINR(item.price * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 border-t border-outline-variant pt-4">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-charcoal-grey">
                      <span>Subtotal</span>
                      <span className="tabular-nums">{formatINR(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-success">
                        <span>Promo ({PROMO_CODE})</span>
                        <span className="tabular-nums">−{formatINR(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-charcoal-grey">
                      <span>Express Shipping</span>
                      <span className="tabular-nums">
                        {shipping === 0 ? 'Free' : formatINR(shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-outline-variant font-semibold text-base text-jet-black">
                      <span>Total Payable</span>
                      <span className="tabular-nums">{formatINR(total)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={items.length === 0}
                    className="w-full bg-jet-black text-pure-white py-3.5 px-6 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal-grey disabled:opacity-40 transition-colors"
                  >
                    Place Order · {formatINR(total)}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
