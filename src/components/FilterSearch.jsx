function FilterSearch({
  search,
  setSearch,
  filter,
  setFilter,
}) {
  return (
    <div className='filter-search'>
      <input
        type='text'
        placeholder='Search expenses...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Entertainment</option>
        <option>Bills</option>
        <option>Health</option>
      </select>
    </div>
  )
}

export default FilterSearch
