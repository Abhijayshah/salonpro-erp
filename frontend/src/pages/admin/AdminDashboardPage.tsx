import { Users, Store, CreditCard, AlertCircle } from 'lucide-react';

const AdminDashboardPage = () => {
  const stats = [
    { title: 'Total Salons', value: '1,248', icon: Store, color: 'bg-blue-500' },
    { title: 'Active Subscriptions', value: '984', icon: CreditCard, color: 'bg-green-500' },
    { title: 'Total Users', value: '45,211', icon: Users, color: 'bg-purple-500' },
    { title: 'Open Tickets', value: '23', icon: AlertCircle, color: 'bg-red-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4">
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-white`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts / Data Tables Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-xl shadow-sm p-6 h-96 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Revenue Growth</h3>
          <div className="flex items-center justify-center h-full text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
            [Revenue Chart Placeholder]
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 h-96 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Subscription Types</h3>
          <div className="flex items-center justify-center h-full text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
            [Pie Chart Placeholder]
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
