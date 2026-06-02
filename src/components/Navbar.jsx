import { FaMoon, FaSun, FaWallet } from 'react-icons/fa'

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className='navbar'>
      <div className='logo-section'>
        <FaWallet />
        <h2>Expense Tracker AI</h2>
      </div>

      <button
        className='theme-btn'
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
    </nav>
  )
}

export default Navbar
