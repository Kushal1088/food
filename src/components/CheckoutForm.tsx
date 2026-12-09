import React, { useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import type { CustomerDetails, OrderType, PaymentMethod } from '../types';

interface CheckoutFormProps {
  initialDetails: CustomerDetails;
  isOpenNow: boolean;
  onOrderTypeChange: (type: OrderType) => void;
  onBack: () => void;
  onSubmit: (details: CustomerDetails) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  tableNumber?: string;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({
  initialDetails,
  isOpenNow,
  onOrderTypeChange,
  onBack,
  onSubmit,
}) => {
  const [form, setForm] = useState<CustomerDetails>(initialDetails);
  const [errors, setErrors] = useState<FormErrors>({});

  const updateField = <K extends keyof CustomerDetails>(
    key: K,
    value: CustomerDetails[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleOrderType = (type: OrderType) => {
    updateField('orderType', type);
    onOrderTypeChange(type);
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Apna sahi naam likho (kam se kam 2 akshar).';
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      nextErrors.phone = '10 digit ka sahi Indian mobile number daalo (6-9 se shuru).';
    }
    if (form.orderType === 'Delivery' && form.address.trim().length < 6) {
      nextErrors.address = 'Poora delivery address likho taaki rider aasani se pahunche.';
    }
    if (form.orderType === 'Dine-in' && form.tableNumber.trim().length < 1) {
      nextErrors.tableNumber = 'Apna table number likho.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {!isOpenNow && (
        <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-900/30 border border-marigold text-xs sm:text-sm text-amber-950 dark:text-amber-200 font-medium">
          Abhi band hai, order 11 baje subah confirm hoga.
        </div>
      )}

      <div>
        <span className="block text-sm font-semibold mb-1.5">Order Type</span>
        <div className="grid grid-cols-3 gap-2">
          {(['Delivery', 'Pickup', 'Dine-in'] as OrderType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => handleOrderType(type)}
              className={`min-h-[44px] rounded-xl font-heading font-bold text-sm border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise ${
                form.orderType === type
                  ? 'bg-chilli text-white border-chilli shadow-sm'
                  : 'bg-white dark:bg-[#33221c] border-amber-200 dark:border-[#4b332b] text-dhaba-ink dark:text-[#f8efe8]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="customer-name" className="block text-sm font-semibold mb-1">
          Aapka Naam *
        </label>
        <input
          id="customer-name"
          type="text"
          value={form.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Jaise: Rahul Sharma"
          className="w-full min-h-[44px] px-3.5 rounded-xl border border-amber-300 dark:border-[#4b332b] bg-white dark:bg-[#33221c] text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        />
        {errors.name && <p className="mt-1 text-xs text-chilli dark:text-chilli-bright">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="customer-phone" className="block text-sm font-semibold mb-1">
          Mobile Number (10 digits) *
        </label>
        <input
          id="customer-phone"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={form.phone}
          onChange={(e) => updateField('phone', e.target.value.replace(/\D/g, ''))}
          placeholder="9876543210"
          className="w-full min-h-[44px] px-3.5 rounded-xl border border-amber-300 dark:border-[#4b332b] bg-white dark:bg-[#33221c] text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        />
        {errors.phone && <p className="mt-1 text-xs text-chilli dark:text-chilli-bright">{errors.phone}</p>}
      </div>

      {form.orderType === 'Delivery' && (
        <>
          <div>
            <label htmlFor="customer-address" className="block text-sm font-semibold mb-1">
              Delivery Address *
            </label>
            <textarea
              id="customer-address"
              rows={2}
              value={form.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="House no, gali, sector / colony"
              className="w-full p-3 rounded-xl border border-amber-300 dark:border-[#4b332b] bg-white dark:bg-[#33221c] text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
            />
            {errors.address && (
              <p className="mt-1 text-xs text-chilli dark:text-chilli-bright">{errors.address}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="customer-landmark" className="block text-sm font-semibold mb-1">
                Landmark (Optional)
              </label>
              <input
                id="customer-landmark"
                type="text"
                value={form.landmark}
                onChange={(e) => updateField('landmark', e.target.value)}
                placeholder="Mandir / Petrol pump ke paas"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-amber-300 dark:border-[#4b332b] bg-white dark:bg-[#33221c] text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              />
            </div>
            <div>
              <label htmlFor="customer-location" className="block text-sm font-semibold mb-1">
                Google Maps Link (Optional)
              </label>
              <input
                id="customer-location"
                type="url"
                value={form.locationLink}
                onChange={(e) => updateField('locationLink', e.target.value)}
                placeholder="https://maps.google.com/..."
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-amber-300 dark:border-[#4b332b] bg-white dark:bg-[#33221c] text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              />
            </div>
          </div>
        </>
      )}

      {form.orderType === 'Dine-in' && (
        <div>
          <label htmlFor="table-number" className="block text-sm font-semibold mb-1">
            Table Number *
          </label>
          <input
            id="table-number"
            type="text"
            value={form.tableNumber}
            onChange={(e) => updateField('tableNumber', e.target.value)}
            placeholder="Jaise: Table 4"
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-amber-300 dark:border-[#4b332b] bg-white dark:bg-[#33221c] text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
          />
          {errors.tableNumber && (
            <p className="mt-1 text-xs text-chilli dark:text-chilli-bright">{errors.tableNumber}</p>
          )}
        </div>
      )}

      <div>
        <label htmlFor="customer-note" className="block text-sm font-semibold mb-1">
          Koi khaas baat? (Optional)
        </label>
        <input
          id="customer-note"
          type="text"
          value={form.note}
          onChange={(e) => updateField('note', e.target.value)}
          placeholder="Kam teekha, extra onion, bina lehsun..."
          className="w-full min-h-[44px] px-3.5 rounded-xl border border-amber-300 dark:border-[#4b332b] bg-white dark:bg-[#33221c] text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        />
      </div>

      <div>
        <span className="block text-sm font-semibold mb-1.5">Payment Mode</span>
        <div className="grid grid-cols-2 gap-2">
          {(['Cash', 'UPI'] as PaymentMethod[]).map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => updateField('paymentMethod', method)}
              className={`min-h-[44px] rounded-xl font-heading font-bold text-sm border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise ${
                form.paymentMethod === method
                  ? 'bg-turquoise text-white border-turquoise shadow-sm'
                  : 'bg-white dark:bg-[#33221c] border-amber-200 dark:border-[#4b332b] text-dhaba-ink dark:text-[#f8efe8]'
              }`}
            >
              {method === 'Cash' ? 'Cash on Delivery / Counter' : 'UPI (GPay / PhonePe)'}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 flex gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[48px] px-4 rounded-xl border-2 border-amber-300 dark:border-[#4b332b] font-heading font-bold text-sm flex items-center gap-1.5 hover:bg-amber-50 dark:hover:bg-[#33221c] focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          type="submit"
          className="flex-1 min-h-[48px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-base shadow-[0_4px_0_0_#065f46] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
        >
          <MessageCircle className="w-5 h-5" />
          Order WhatsApp pe bhejo
        </button>
      </div>
    </form>
  );
};
