"use client";
import { useState, useEffect } from 'react';

export default function CodCheckoutForm({ product, selectedVariant }) {
  const [formData, setFormData] = useState({ name: '', phone: '', city: '', address: '', quantity: '1' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [currentStock, setCurrentStock] = useState(selectedVariant?.stock_quantity || 0);

  useEffect(() => {
    setCurrentStock(selectedVariant?.stock_quantity || 0);
    setStatus(null);
  }, [selectedVariant]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedVariant) return alert('يرجى اختيار المقاس أو اللون أولاً.');
    if (currentStock <= 0) return alert('عذراً، هذا المقاس أو اللون نفد من المخزن حالياً!');

    const qty = Math.max(1, Number(formData.quantity || 1));
    if (qty > currentStock) return alert('الكمية المطلوبة أكبر من المخزون المتاح.');

    setLoading(true);
    setStatus(null);

    const response = await fetch('/api/orders/secure-route', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer: { ...formData, quantity: qty },
        product_id: product.id,
        variant_sku: selectedVariant.sku,
        supplier_id: product.supplier_id,
        final_retail_price: product.final_retail_price
      })
    });

    const result = await response.json();
    setLoading(false);

    if (response.ok && result.success) {
      setStatus('success');
      setFormData({ name: '', phone: '', city: '', address: '', quantity: '1' });
      setCurrentStock(prev => Math.max(0, prev - qty));
    } else {
      setStatus('error');
    }
  };

  return (
    <div className="w-full p-6 bg-[#0B192C] border border-[#1A2F4C] rounded-2xl text-white shadow-xl mx-auto text-right" dir="rtl">
      <h3 className="text-[#D4AF37] text-lg font-bold text-center mb-4">🛒 أدخل معلوماتك للشراء السريع (الدفع عند الاستلام فابور)</h3>
      
      {currentStock < 5 && currentStock > 0 && (
        <div className="bg-red-900/20 border border-red-600 text-red-400 p-2 rounded text-center font-bold text-xs mb-4">
          ⚠️ باقي {currentStock} قطع فقط في المخزن! سارعي بالطلب قبل نفاد المخزون.
        </div>
      )}

      {currentStock === 0 ? (
        <button disabled className="w-full py-4 bg-gray-700 text-gray-400 font-bold rounded-xl cursor-not-allowed">نفدت الكمية المتاحة</button>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-3 rounded-lg bg-white text-black text-sm" placeholder="الاسم الكامل للزبون(ة)" />
          <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full p-3 rounded-lg bg-white text-black text-sm" placeholder="رقم الهاتف الشغال" />
          <input type="text" required value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="w-full p-3 rounded-lg bg-white text-black text-sm" placeholder="المدينة" />
          <input type="text" required value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full p-3 rounded-lg bg-white text-black text-sm" placeholder="العنوان السكني بالكامل" />
          
          <div>
            <label className="block text-xs text-gray-400 mb-1">الكمية المطلوبة *</label>
            <input type="number" min="1" max={currentStock} required value={formData.quantity} onChange={(e) => setFormData({...formData, quantity: e.target.value})} className="w-24 p-2 rounded-lg bg-white text-black text-sm" />
          </div>

          <button type="submit" disabled={loading} className="w-full py-4 bg-[#008080] hover:bg-[#006666] text-white font-bold rounded-xl text-md transition duration-300">
            {loading ? 'جاري إرسال وتأكيد طلبك...' : 'اضغط هنا لتأكيد الطلب الآن'}
          </button>
          
          {status === 'success' && <div className="p-3 bg-emerald-950 border border-emerald-500 text-emerald-400 rounded-lg text-center text-xs">✅ تم تسجيل طلبك بنجاح! سيتصل بك فريق الدعم لتأكيد الشحن.</div>}
          {status === 'error' && <div className="p-3 bg-rose-950 border border-rose-500 text-rose-400 rounded-lg text-center text-xs">❌ حدث خطأ، يرجى المحاولة مرة أخرى.</div>}
        </form>
      )}
    </div>
  );
}
