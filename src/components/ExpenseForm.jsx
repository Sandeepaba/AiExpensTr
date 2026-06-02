import { useEffect, useState } from 'react'

function ExpenseForm({ addExpense, editData }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')

  useEffect(() => {
    if (editData) {
      setTitle(editData.title)
      setAmount(editData.amount)
      setCategory(editData.category)
    } else {
      setTitle('')
      setAmount('')
      setCategory('Food')
    }
  }, [editData])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title || !amount) {
      alert('Please fill all fields')
      return
    }

    const expense = {
      id: editData ? editData.id : Date.now(),
      title,
      amount: Number(amount),
      category,
      date: new Date().toLocaleDateString(),
    }

    addExpense(expense)

    setTitle('')
    setAmount('')
    setCategory('Food')
  }

  return (
    <div className='glass-card'>
      <h3>
        {editData ? 'Update Expense ✏️' : 'Add New Expense 💸'}
      </h3>

      <form onSubmit={handleSubmit} className='expense-form'>
        <input
          type='text'
          placeholder='Expense Title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type='number'
          placeholder='Expense Amount'
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Entertainment</option>
          <option>Bills</option>
          <option>Health</option>
        </select>

        <button type='submit'>
          {editData ? 'Update Expense' : 'Add Expense'}
        </button>
      </form>
    </div>
  )
}

export default ExpenseForm