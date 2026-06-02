import { FaTrash, FaEdit } from 'react-icons/fa'

function ExpenseList({
  expenses,
  deleteExpense,
  editExpense,
}) {
  return (
    <div className='glass-card expense-list'>
      <h3>Recent Transactions</h3>

      {expenses.length === 0 ? (
        <p className='empty-text'>No Expenses Added</p>
      ) : (
        expenses.map((item) => (
          <div className='expense-item' key={item.id}>
            <div>
              <h4>{item.title}</h4>
              <p>{item.category}</p>
            </div>

            <div className='expense-actions'>
              <h3>₹ {item.amount}</h3>

              <button
                className='edit-btn'
                onClick={() => editExpense(item)}
              >
                <FaEdit />
              </button>

              <button
                className='delete-btn'
                onClick={() => deleteExpense(item.id)}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default ExpenseList
