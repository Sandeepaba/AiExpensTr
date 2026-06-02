function AIInsights({ expenses }) {
  const total = expenses.reduce(
    (acc, item) => acc + item.amount,
    0
  )

  const highestExpense = expenses.reduce(
    (max, item) =>
      item.amount > max.amount ? item : max,
    { amount: 0 }
  )

  const foodExpenses = expenses
    .filter((item) => item.category === 'Food')
    .reduce((acc, item) => acc + item.amount, 0)

  return (
    <div className='glass-card ai-card'>
      <h2>🤖 AI Spending Insights</h2>

      <div className='ai-insights'>
        <div className='ai-box'>
          <h4>Total Spending</h4>
          <p>₹ {total}</p>
        </div>

        <div className='ai-box'>
          <h4>Highest Expense</h4>
          <p>
            {highestExpense.title || 'No Data'} - ₹
            {highestExpense.amount}
          </p>
        </div>

        <div className='ai-box'>
          <h4>Food Spending</h4>
          <p>₹ {foodExpenses}</p>
        </div>

        <div className='ai-box'>
          <h4>AI Suggestion</h4>
          <p>
            {foodExpenses > 5000
              ? 'Reduce food expenses this month 🍔'
              : 'Your spending looks balanced ✅'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default AIInsights