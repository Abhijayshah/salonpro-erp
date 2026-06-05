import { Search, Plus, DollarSign, Download } from 'lucide-react';

const mockStaff = [
  { id: '1', name: 'Sarah Connor', role: 'Senior Stylist', baseSalary: 3000, commission: 450, totalSales: 4500, status: 'Active' },
  { id: '2', name: 'Michael Chang', role: 'Barber', baseSalary: 2500, commission: 200, totalSales: 2000, status: 'Active' },
  { id: '3', name: 'Jessica Alba', role: 'Nail Technician', baseSalary: 2000, commission: 300, totalSales: 3000, status: 'On Leave' },
];

const StaffPayrollPage = () => {
  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Total Payroll (This Month)</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">$8,450</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Total Commissions</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">$950</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Next Payout Date</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">Dec 01, 2025</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header & Controls */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search staff..." 
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white w-64"
            />
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50">
              <Download className="w-4 h-4" />
              <span>Export Payroll</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
              <Plus className="w-4 h-4" />
              <span>Add Staff</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 text-sm">
              <tr>
                <th className="px-6 py-4 font-semibold">Staff Name</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold text-right">Base Salary</th>
                <th className="px-6 py-4 font-semibold text-right">Commission</th>
                <th className="px-6 py-4 font-semibold text-right">Net Pay (Est)</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockStaff.map((staff) => (
                <tr key={staff.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{staff.name}</td>
                  <td className="px-6 py-4 text-gray-600">{staff.role}</td>
                  <td className="px-6 py-4 text-right text-gray-600">${staff.baseSalary}</td>
                  <td className="px-6 py-4 text-right text-green-600 font-medium">+${staff.commission}</td>
                  <td className="px-6 py-4 text-right font-bold text-gray-900">${staff.baseSalary + staff.commission}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      staff.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                    }`}>
                      {staff.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-indigo-600 hover:text-indigo-800 font-medium text-sm flex items-center justify-center gap-1 w-full">
                      <DollarSign className="w-4 h-4" /> Pay
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffPayrollPage;
