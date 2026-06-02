import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import SummaryCards from './components/SummaryCards'
import Charts from './components/Charts'
import FilterSearch from './components/FilterSearch'
import AIInsights from './components/AIInsights'
import './styles/app.css'

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedData = localStorage.getItem('expenses')
    return savedData ? JSON.parse(savedData) : []
  })

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [darkMode, setDarkMode] = useState(true)
  const [editData, setEditData] = useState(null)

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  // const addExpense = (expense) => {
  //   if (editData) {
  //     const updatedExpenses = expenses.map((item) =>
  //       item.id === editData.id ? expense : item
  //     )

  //     setExpenses(updatedExpenses)
  //     setEditData(null)
  //   } else {
  //     setExpenses([expense, ...expenses])
  //   }
  // }

  const deleteExpense = (id) => {
    const updated = expenses.filter((item) => item.id !== id)
    setExpenses(updated)
  }

  const editExpense = (expense) => {
    setEditData(expense)
  }

  const filteredExpenses = expenses.filter((item) => {
    const searchMatch = item.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const filterMatch =
      filter === 'All' || item.category === filter

    return searchMatch && filterMatch
  })


  const addExpense = (expense) => {
  if (editData) {
    const updatedExpenses = expenses.map((item) =>
      item.id === expense.id ? expense : item
    )

    setExpenses(updatedExpenses)
    setEditData(null)
  } else {
    setExpenses([expense, ...expenses])
  }
}

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className='container'>
        <SummaryCards expenses={expenses} />
        <AIInsights expenses={expenses} />

        <div className='dashboard-grid'>
          <ExpenseForm
            addExpense={addExpense}
            editData={editData}
          />

          <Charts expenses={expenses} />
        </div>

        <FilterSearch
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
        />

        <ExpenseList
          expenses={filteredExpenses}
          deleteExpense={deleteExpense}
          editExpense={editExpense}
        />
      </div>
    </div>
  )
}

export default App
