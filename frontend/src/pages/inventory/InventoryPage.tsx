import { Search, Plus, Filter, AlertTriangle, Package } from 'lucide-react';

const mockInventory = [
  { id: '1', name: 'Argan Oil Shampoo', category: 'Hair Care', stock: 45, minStock: 10, price: 25, status: 'In Stock' },
  { id: '2', name: 'Keratin Hair Mask', category: 'Hair Care', stock: 5, minStock: 15, price: 40, status: 'Low Stock' },
  { id: '3', name: 'Professional Hair Dryer', category: 'Equipment', stock: 0, minStock: 2, price: 150, status: 'Out of Stock' },
  { id: '4', name: 'Beard Trimmer Pro', category: 'Equipment', stock: 12, minStock: 5, price: 80, status: 'In Stock' },
];

const InventoryPage = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header & Controls */}
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search inventory..." 
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white w-64"
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
            <Plus className="w-4 h-4" />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-4 font-semibold">Item Name</th>
              <th className="px-6 py-4 font-semibold">Category</th>
              <th className="px-6 py-4 font-semibold text-center">Stock Level</th>
              <th className="px-6 py-4 font-semibold text-right">Price</th>
              <th className="px-6 py-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {mockInventory.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                      <Package className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-gray-900">{item.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{item.category}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`font-bold ${item.stock <= item.minStock ? 'text-red-600' : 'text-gray-900'}`}>
                    {item.stock}
                  </span>
                  <span className="text-gray-400 text-xs ml-1">/ {item.minStock}</span>
                </td>
                <td className="px-6 py-4 text-right font-medium text-gray-900">${item.price}</td>
                <td className="px-6 py-4">
                  <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold w-fit ${
                    item.status === 'In Stock' ? 'bg-green-50 text-green-700' : 
                    item.status === 'Low Stock' ? 'bg-yellow-50 text-yellow-700' : 
                    'bg-red-50 text-red-700'
                  }`}>
                    {item.status !== 'In Stock' && <AlertTriangle className="w-3 h-3" />}
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryPage;
