import { useState } from 'react';
import { Search, Plus, Minus, Trash2, CreditCard, Receipt, Printer, X } from 'lucide-react';

// Mock Data
const mockServices = [
  { id: '1', name: 'Men Haircut', price: 500, category: 'Hair' },
  { id: '2', name: 'Women Haircut', price: 1200, category: 'Hair' },
  { id: '3', name: 'Beard Trim', price: 300, category: 'Grooming' },
  { id: '4', name: 'Facial Deluxe', price: 1500, category: 'Spa' },
  { id: '5', name: 'Hair Color', price: 2500, category: 'Hair' },
  { id: '6', name: 'Manicure', price: 800, category: 'Nails' },
];

const POSPage = () => {
  const [cart, setCart] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);

  const addToCart = (service: any) => {
    const existingItem = cart.find(item => item.id === service.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === service.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...service, quantity: 1, discount: 0 }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subTotal * 0.18; // 18% GST mock
  const total = subTotal + tax;

  const filteredServices = mockServices.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleCheckout = () => {
    setShowCheckout(false);
    setShowReceipt(true);
  };

  const closeReceipt = () => {
    setShowReceipt(false);
    setCart([]);
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6 relative">
      
      {/* Services Grid (Left Side) */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        {/* Search & Filter */}
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search services or products..." 
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {['All', 'Hair', 'Grooming', 'Spa', 'Nails'].map(cat => (
              <button key={cat} className="px-4 py-1.5 rounded-full border border-gray-200 text-sm font-medium hover:bg-indigo-50 hover:text-indigo-600 whitespace-nowrap">
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filteredServices.map(service => (
              <button 
                key={service.id}
                onClick={() => addToCart(service)}
                className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-left hover:border-indigo-500 hover:shadow-md transition group"
              >
                <div className="text-xs font-bold text-indigo-600 mb-1">{service.category}</div>
                <div className="font-bold text-gray-900 mb-2 group-hover:text-indigo-700">{service.name}</div>
                <div className="text-gray-600 font-medium">₹{service.price}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cart (Right Side) */}
      <div className="w-96 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-800">Current Order</h2>
          <p className="text-sm text-gray-500">Walk-in Customer</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <Receipt className="w-12 h-12 mb-2 opacity-50" />
              <p>Cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex justify-between items-center border-b border-gray-50 pb-4">
                <div className="flex-1">
                  <p className="font-bold text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-500">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center bg-gray-100 rounded-lg">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-indigo-600"><Minus className="w-4 h-4" /></button>
                    <span className="w-8 text-center font-medium text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-indigo-600"><Plus className="w-4 h-4" /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Totals & Checkout */}
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-medium">₹{subTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>GST (18%)</span>
              <span className="font-medium">₹{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-900 text-xl font-bold pt-2 border-t border-gray-200">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
          
          <button 
            disabled={cart.length === 0}
            onClick={() => setShowCheckout(true)}
            className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-lg shadow-indigo-200"
          >
            <CreditCard className="w-5 h-5" />
            Checkout Now
          </button>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-900">Select Payment Method</h2>
              <button onClick={() => setShowCheckout(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 mb-1">Amount to pay</p>
                <p className="text-4xl font-extrabold text-gray-900">₹{total.toFixed(2)}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={handleCheckout} className="py-4 border-2 border-gray-200 rounded-xl font-bold text-gray-700 hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 transition">Cash</button>
                <button onClick={handleCheckout} className="py-4 border-2 border-gray-200 rounded-xl font-bold text-gray-700 hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 transition">Card (POS)</button>
                <button onClick={handleCheckout} className="py-4 border-2 border-gray-200 rounded-xl font-bold text-gray-700 hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 transition">UPI / QR</button>
                <button onClick={handleCheckout} className="py-4 border-2 border-gray-200 rounded-xl font-bold text-gray-700 hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 transition">Split Payment</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal (Thermal Mock) */}
      {showReceipt && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-sm overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-100">
              <h2 className="font-bold text-gray-800">Print Receipt</h2>
              <button onClick={closeReceipt} className="text-gray-500 hover:text-gray-800"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="p-6 bg-white overflow-y-auto flex-1 font-mono text-sm" id="thermal-receipt">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold uppercase">Luxe Hair Studio</h2>
                <p>123 Style Street, Fashion City</p>
                <p>Tel: +91 9876543210</p>
                <p className="mt-2">GSTIN: 22AAAAA0000A1Z5</p>
              </div>
              
              <div className="border-t border-b border-dashed border-gray-400 py-2 mb-4">
                <div className="flex justify-between"><p>Date: {new Date().toLocaleDateString()}</p><p>Time: {new Date().toLocaleTimeString()}</p></div>
                <p>Invoice: INV-{Date.now().toString().slice(-6)}</p>
                <p>Cashier: Super Admin</p>
              </div>

              <div className="mb-4">
                <div className="flex justify-between font-bold border-b border-gray-300 pb-1 mb-2">
                  <span className="w-1/2">Item</span>
                  <span className="w-1/4 text-center">Qty</span>
                  <span className="w-1/4 text-right">Total</span>
                </div>
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between mb-1">
                    <span className="w-1/2 truncate pr-2">{item.name}</span>
                    <span className="w-1/4 text-center">{item.quantity}</span>
                    <span className="w-1/4 text-right">{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed border-gray-400 pt-2 mb-6">
                <div className="flex justify-between"><span>Subtotal:</span><span>₹{subTotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>CGST (9%):</span><span>₹{(tax/2).toFixed(2)}</span></div>
                <div className="flex justify-between"><span>SGST (9%):</span><span>₹{(tax/2).toFixed(2)}</span></div>
                <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t border-gray-800">
                  <span>TOTAL:</span><span>₹{total.toFixed(2)}</span>
                </div>
              </div>

              <div className="text-center text-xs space-y-1">
                <p>*** PAID VIA CASH ***</p>
                <p className="mt-4 font-bold">Thank you for your visit!</p>
                <p>Please visit again.</p>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-4">
              <button onClick={closeReceipt} className="flex-1 py-2 bg-gray-200 text-gray-800 font-bold rounded hover:bg-gray-300">Done</button>
              <button className="flex-1 py-2 bg-indigo-600 text-white font-bold rounded hover:bg-indigo-700 flex items-center justify-center gap-2">
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default POSPage;
