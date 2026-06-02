import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Bar,
  CartesianGrid,
} from 'recharts'

const COLORS = [
  '#06b6d4',
  '#8b5cf6',
  '#22c55e',
  '#f59e0b',
  '#ef4444',
]

function Charts({ expenses }) {
  const chartData = []

  expenses.forEach((item) => {
    const existing = chartData.find(
      (data) => data.name === item.category
    )

    if (existing) {
      existing.value += item.amount
    } else {
      chartData.push({
        name: item.category,
        value: item.amount,
      })
    }
  })

  return (
    <div className='chart-wrapper'>
      <div className='glass-card'>
        <h3>Expense Distribution</h3>

        <ResponsiveContainer width='100%' height={280}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey='value'
              outerRadius={100}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className='glass-card'>
        <h3>Analytics Overview</h3>

        <ResponsiveContainer width='100%' height={280}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='name' />
            <YAxis />
            <Tooltip />
            <Bar dataKey='value' fill='#8b5cf6' />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Charts
