import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  Users, ShoppingCart, TrendingUp, TrendingDown, DollarSign,
} from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 4500 },
  { month: "Feb", revenue: 5200 },
  { month: "Mar", revenue: 8800 },
  { month: "Apr", revenue: 6500 },
  { month: "May", revenue: 7200 },
  { month: "Jun", revenue: 6800 },
  { month: "Jul", revenue: 7500 },
  { month: "Aug", revenue: 8200 },
  { month: "Sep", revenue: 9500 },
  { month: "Oct", revenue: 8900 },
  { month: "Nov", revenue: 10200 },
  { month: "Dec", revenue: 11500 },
];

const weeklySalesData = [
  { day: "Mon", sales: 320 },
  { day: "Tue", sales: 450 },
  { day: "Wed", sales: 380 },
  { day: "Thu", sales: 520 },
  { day: "Fri", sales: 610 },
  { day: "Sat", sales: 480 },
  { day: "Sun", sales: 290 },
];

const orders = [
  { id: "#3210", name: "Olivia Martin", email: "olivia@email.com", status: "Completed", amount: "$316.00", avatar: "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGhlYWRzaG90JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczMjE3MDIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "#3209", name: "Jackson Lee", email: "jackson@email.com", status: "Processing", amount: "$242.00", avatar: "https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBoZWFkc2hvdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc3MzE0NDkwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "#3208", name: "Isabella Nguyen", email: "isabella@email.com", status: "Completed", amount: "$837.00", avatar: "https://images.unsplash.com/photo-1762522921456-cdfe882d36c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwaGVhZHNob3R8ZW58MXx8fHwxNzczMjE5MDQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "#3207", name: "William Chen", email: "william@email.com", status: "Cancelled", amount: "$124.00", avatar: "https://images.unsplash.com/photo-1738566061505-556830f8b8f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbiUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzE5MTc0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "#3206", name: "Sofia Davis", email: "sofia@email.com", status: "Processing", amount: "$495.00", avatar: "https://images.unsplash.com/photo-1712168567859-e24cbc155219?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXRpbmElMjB3b21hbiUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc3MzEyNDUzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Completed: { bg: "bg-[#d0fae5]", text: "text-[#007a55]" },
  Processing: { bg: "bg-[#fef3c6]", text: "text-[#bb4d00]" },
  Cancelled: { bg: "bg-[#ffe2e2]", text: "text-[#c10007]" },
};

function StatCard({ title, value, change, positive, icon: Icon }: {
  title: string; value: string; change: string; positive: boolean; icon: React.ElementType;
}) {
  return (
    <div className="bg-white rounded-[14px] border border-black/10 p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">{title}</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">{value}</p>
        </div>
        <div className="w-11 h-11 bg-[#ececf0] rounded-full flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#717182]" />
        </div>
      </div>
      <div className="flex items-center gap-1">
        {positive ? (
          <TrendingUp className="w-4 h-4 text-[#096]" />
        ) : (
          <TrendingDown className="w-4 h-4 text-[#fb2c36]" />
        )}
        <span className={`text-[13px] tracking-[-0.08px] ${positive ? "text-[#096]" : "text-[#fb2c36]"}`}>
          {change}
        </span>
        <span className="text-[13px] text-[#717182] tracking-[-0.08px]">from last month</span>
      </div>
    </div>
  );
}

export function OverviewContent() {
  return (
    <div className="max-w-[1260px] space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Revenue" value="$45,231" change="+20.1%" positive icon={DollarSign} />
        <StatCard title="Total Users" value="2,350" change="+15.3%" positive icon={Users} />
        <StatCard title="Total Orders" value="1,247" change="+12.5%" positive icon={ShoppingCart} />
        <StatCard title="Conversion Rate" value="3.24%" change="-2.1%" positive={false} icon={TrendingUp} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_0.5fr] gap-4">
        {/* Revenue Overview */}
        <div className="bg-white rounded-[14px] border border-black/10 p-6">
          <div className="mb-6">
            <p className="text-[16px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Revenue Overview</p>
            <p className="text-[16px] text-[#717182] tracking-[-0.31px]">Monthly revenue for the current year</p>
          </div>
          <div className="h-[260px] min-h-[260px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={200} minHeight={200}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient-overview" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F54900" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#F54900" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#717182" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#717182" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: "1px solid rgba(0,0,0,0.1)", fontSize: 13 }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="#F54900" strokeWidth={2} fill="url(#revenueGradient-overview)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Sales */}
        <div className="bg-white rounded-[14px] border border-black/10 p-6">
          <div className="mb-6">
            <p className="text-[16px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Weekly Sales</p>
            <p className="text-[16px] text-[#717182] tracking-[-0.31px]">Sales performance this week</p>
          </div>
          <div className="h-[260px] min-h-[260px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={200} minHeight={200}>
              <BarChart data={weeklySalesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" horizontal={true} vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#717182" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#717182" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: "1px solid rgba(0,0,0,0.1)", fontSize: 13 }}
                  formatter={(value: number) => [value, "Sales"]}
                />
                <Bar dataKey="sales" fill="#009689" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-[14px] border border-black/10">
        <div className="p-6 pb-4">
          <p className="text-[16px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Recent Orders</p>
          <p className="text-[16px] text-[#717182] tracking-[-0.31px]">Latest transactions from your store</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-black/10">
                <th className="text-left text-[13px] font-bold text-[#717182] tracking-[-0.08px] px-6 pb-3">Order</th>
                <th className="text-left text-[13px] font-bold text-[#717182] tracking-[-0.08px] px-6 pb-3">Customer</th>
                <th className="text-left text-[13px] font-bold text-[#717182] tracking-[-0.08px] px-6 pb-3">Status</th>
                <th className="text-right text-[13px] font-bold text-[#717182] tracking-[-0.08px] px-6 pb-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-black/10 last:border-b-0">
                  <td className="px-6 py-4">
                    <span className="text-[13px] text-[#717182] tracking-[-0.08px]">{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={order.avatar} alt={order.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <p className="text-[14px] text-[#0a0a0a] tracking-[-0.15px]">{order.name}</p>
                        <p className="text-[12px] text-[#717182]">{order.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[12px] ${statusColors[order.status].bg} ${statusColors[order.status].text}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-[14px] text-[#0a0a0a] tracking-[-0.15px]">{order.amount}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}