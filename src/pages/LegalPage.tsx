import React from 'react';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onNavigate: (page: string, param?: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-xs text-slate-700 leading-relaxed">
        <h1 className="text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>

        {type === 'privacy' ? (
          <>
            <p>
              At KAMLAVAS Home Care Pvt Ltd, we take user privacy and personal data protection seriously. This Privacy Policy details how we collect, store, and utilize your personal information.
            </p>
            <h3 className="font-extrabold text-slate-900 text-sm">1. Information We Collect</h3>
            <p>
              We collect your name, mobile number, delivery address, pincode, and payment method details solely to process quick-commerce deliveries and customer support requests.
            </p>
            <h3 className="font-extrabold text-slate-900 text-sm">2. Security & Payments</h3>
            <p>
              Payment credentials are encrypted and processed through RBI-certified payment aggregators (Razorpay / UPI). We never store raw credit card numbers or banking passwords.
            </p>
          </>
        ) : (
          <>
            <p>
              By accessing and purchasing products on the KAMLAVAS web platform, you agree to abide by the following Terms & Conditions.
            </p>
            <h3 className="font-extrabold text-slate-900 text-sm">1. Delivery Service Level</h3>
            <p>
              Express 30–60 minute delivery is subject to traffic conditions, weather events, and pincode coverage in participating metro cities.
            </p>
            <h3 className="font-extrabold text-slate-900 text-sm">2. Pricing & Offers</h3>
            <p>
              All prices shown are inclusive of GST in Indian Rupees (INR). Coupon discounts are non-transferable and subject to minimum order thresholds.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
