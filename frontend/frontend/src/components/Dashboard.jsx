import React from 'react';

const Dashboard = () => {
  // Dummy Data for the view
  const stats = [
    { label: 'Total Revenue', value: '$54,239', trend: '+12.5%', isPositive: true },
    { label: 'Active Users', value: '1,892', trend: '+8.2%', isPositive: true },
    { label: 'Bounce Rate', value: '42.3%', trend: '-2.1%', isPositive: false }, // Negative trend typically good for bounce rate, but handled generically here
    { label: 'Server Uptime', value: '99.9%', trend: '+0.1%', isPositive: true },
  ];

  const recentOrders = [
    { id: '#TRX-9801', customer: 'Alice Freeman', amount: '$120.00', status: 'Completed', date: 'Oct 24, 2023' },
    { id: '#TRX-9802', customer: 'Martin Smith', amount: '$350.50', status: 'Processing', date: 'Oct 24, 2023' },
    { id: '#TRX-9803', customer: 'Josephine Lee', amount: '$85.00', status: 'Failed', date: 'Oct 23, 2023' },
    { id: '#TRX-9804', customer: 'Robert Chen', amount: '$920.00', status: 'Completed', date: 'Oct 23, 2023' },
    { id: '#TRX-9805', customer: 'Emily Davis', amount: '$45.00', status: 'Completed', date: 'Oct 22, 2023' },
  ];

  // Data for the CSS-only Bar Chart
  const chartData = [40, 65, 30, 85, 50, 95, 60, 45, 75, 55, 80, 40];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* --- Header --- */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Nexus Analytics</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">admin@nexus.com</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden">
               {/* Placeholder Avatar */}
               <div className="w-full h-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">A</div>
            </div>
          </div>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Page Title & Actions */}
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
            <p className="mt-1 text-sm text-gray-500">Here is what’s happening with your projects today.</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-3">
             <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
               Download Report
             </button>
             <button className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 transition-colors shadow-sm">
               Create New
             </button>
          </div>
        </div>

        {/* 1. Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-500">{stat.label}</h3>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.isPositive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {stat.trend}
                </span>
              </div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* 2. Charts & Focus Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Custom CSS Bar Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Revenue Analytics</h3>
              <select className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2">
                <option>Last 12 Months</option>
                <option>Last 30 Days</option>
                <option>Last 7 Days</option>
              </select>
            </div>
            
            {/* Chart Container */}
            <div className="h-64 flex items-end justify-between gap-2 sm:gap-4 mt-8">
              {chartData.map((height, i) => (
                <div key={i} className="w-full flex flex-col items-center group">
                    {/* Tooltip (Hover) */}
                    <div className="mb-2 opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-gray-800 text-white px-2 py-1 rounded pointer-events-none">
                      {height}%
                    </div>
                    {/* Bar */}
                    <div 
                      className="w-full bg-indigo-100 rounded-t-sm relative group-hover:bg-indigo-200 transition-all duration-300"
                      style={{ height: `${height}%` }}
                    >
                      <div 
                        className="absolute bottom-0 w-full bg-indigo-500 rounded-t-sm transition-all duration-500"
                        style={{ height: `${height * 0.6}%` }} // Inner darker bar
                      ></div>
                    </div>
                    {/* Label */}
                    <span className="text-xs text-gray-400 mt-2 font-medium">M{i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Side Card: Project Status */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Project Distribution</h3>
            <div className="space-y-6">
              {[
                { name: 'Mobile App Development', progress: 75, color: 'bg-indigo-600' },
                { name: 'Marketing Campaign', progress: 45, color: 'bg-blue-500' },
                { name: 'Database Migration', progress: 90, color: 'bg-emerald-500' },
                { name: 'UI/UX Redesign', progress: 30, color: 'bg-orange-500' },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    <span className="text-sm font-medium text-gray-500">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${item.color}`} 
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100">
                <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 font-medium hover:border-indigo-500 hover:text-indigo-600 transition-colors">
                    + Add New Project
                </button>
            </div>
          </div>
        </div>

        {/* 3. Recent Transactions Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="Search transactions..." 
                    className="pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-full md:w-64"
                />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-gray-900 font-semibold uppercase text-xs tracking-wider">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-indigo-600">{order.id}</td>
                    <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{order.customer}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{order.date}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${order.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                          order.status === 'Processing' ? 'bg-blue-100 text-blue-800' : 
                          'bg-red-100 text-red-800'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                        <button className="text-indigo-600 hover:text-indigo-900 font-medium text-sm">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-200 bg-gray-50 text-center">
            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">View All Transactions</button>
          </div>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;