import { TrendingUp, Users, CalendarCheck, IndianRupee } from 'lucide-react';

const OwnerDashboardPage = () => {
  const stats = [
    { title: "Today's Revenue", value: '₹12,450', icon: IndianRupee, color: 'bg-green-500' },
    { title: "Appointments Today", value: '24', icon: CalendarCheck, color: 'bg-blue-500' },
    { title: "New Customers", value: '5', icon: Users, color: 'bg-purple-500' },
    { title: "Weekly Growth", value: '+12.5%', icon: TrendingUp, color: 'bg-indigo-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4 border border-gray-100">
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-800">Upcoming Appointments</h3>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">View Calendar</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                    C
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Customer Name</p>
                    <p className="text-sm text-gray-500">Haircut & Styling • with Stylist Name</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">10:30 AM</p>
                  <p className="text-sm text-gray-500">Today</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full py-3 px-4 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">
              New Appointment
            </button>
            <button className="w-full py-3 px-4 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">
              New POS Sale
            </button>
            <button className="w-full py-3 px-4 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">
              Add Customer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboardPage;
