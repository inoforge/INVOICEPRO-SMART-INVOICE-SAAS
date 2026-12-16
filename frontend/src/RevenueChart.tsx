import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const revenueData = [
  { month: 'Jan', revenue: 12 },
  { month: 'Feb', revenue: 18 },
  { month: 'Mar', revenue: 16 },
  { month: 'Apr', revenue: 21 },
  { month: 'May', revenue: 24 },
  { month: 'Jun', revenue: 19 },
  { month: 'Jul', revenue: 28 },
]

export default function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={revenueData}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" stroke="#8b93a7" />
        <YAxis stroke="#8b93a7" />
        <Tooltip />
        <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
