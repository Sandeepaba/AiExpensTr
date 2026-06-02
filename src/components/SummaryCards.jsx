import {
  FaMoneyBillWave,
  FaChartPie,
  FaCreditCard,
} from 'react-icons/fa'

function SummaryCards({ expenses }) {
  const totalAmount = expenses.reduce(
    (acc, item) => acc + item.amount,
    0
  )

  const totalTransactions = expenses.length

  const categories = {}

  expenses.forEach((item) => {
    categories[item.category] =
      (categories[item.category] || 0) + item.amount
  })

  const topCategory = Object.keys(categories).reduce(
    (a, b) =>
      categories[a] > categories[b] ? a : b,
    'No Data'
  )

  return (
    <div className='summary-grid'>
      <div className='summary-card'>
        <FaMoneyBillWave className='card-icon' />
        <h4>Total Expenses</h4>
        <h2>₹ {totalAmount}</h2>
      </div>

      <div className='summary-card'>
        <FaCreditCard className='card-icon' />
        <h4>Transactions</h4>
        <h2>{totalTransactions}</h2>
      </div>

      <div className='summary-card'>
        <FaChartPie className='card-icon' />
        <h4>Top Category</h4>
        <h2>{topCategory}</h2>
      </div>
    </div>
  )
}

export default SummaryCards
