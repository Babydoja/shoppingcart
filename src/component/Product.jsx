import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Filter, ShoppingCart } from 'lucide-react'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [filterCategory, setFilterCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortType, setSortType] = useState('default')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products')
        if (!res.ok) throw new Error('Failed to fetch products')
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        setError(err.message)
        console.error('Error fetching data:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  // Filter by category
  let filtered = [...products]
  if (filterCategory !== 'All') {
    filtered = filtered.filter(
      item => item.category.toLowerCase() === filterCategory.toLowerCase()
    )
  }

  // Filter by search term
  if (searchTerm.trim() !== '') {
    filtered = filtered.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  // Sort by price
  if (sortType === 'low') {
    filtered.sort((a, b) => a.price - b.price)
  } else if (sortType === 'high') {
    filtered.sort((a, b) => b.price - a.price)
  }

  // --- UI RENDERING ---
  if (loading) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <p className='text-lg font-semibold text-gray-600'>Loading products...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <p className='text-lg font-semibold text-red-500'>
          Failed to load products: {error}
        </p>
      </div>
    )
  }

  return (
    <div>
      {/* HEADER */}
      <div className='flex justify-between px-[140px] py-[50px] items-center'>
        <h1 className='font-bold md:text-4xl text-2xl'>
          Explore Our <span className='text-[#DB4444]'>Products</span>
        </h1>
      </div>

      {/* FILTER BAR */}
      <div className='mx-[140px] px-[10px] flex flex-wrap justify-between shadow bg-white rounded-md min-h-[10vh] items-center'>
        {/* Filter buttons */}
        <div className='flex flex-wrap gap-5 items-center'>
          <Filter className='text-[#DB4444]' />
          <button onClick={() => setFilterCategory('All')}>All</button>
          <button onClick={() => setFilterCategory("men's clothing")}>Men's clothing</button>
          <button onClick={() => setFilterCategory("women's clothing")}>Women's clothing</button>
          <button onClick={() => setFilterCategory('jewelery')}>Jewelry</button>
          <button onClick={() => setFilterCategory('electronics')}>Electronics</button>
        </div>

        {/* Search input */}
        <div className='mt-3 sm:mt-0'>
          <input
            type='text'
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder='Search product here'
            className='border border-[#DB4444] py-2 rounded-sm px-4 outline-none w-[200px]'
          />
        </div>

        {/* Sort dropdown */}
        <div className='mt-3 sm:mt-0'>
          <select
            value={sortType}
            onChange={e => setSortType(e.target.value)}
            className='border border-[#DB4444] py-2 rounded-sm px-4 outline-none w-[180px]'
          >
            <option value='default'>Sort by default</option>
            <option value='low'>Low to high</option>
            <option value='high'>High to low</option>
          </select>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-8'>
        {filtered.length === 0 ? (
          <div className='col-span-full text-center text-gray-500 font-medium'>
            No products found.
          </div>
        ) : (
          filtered.map(item => (
            <Link
              to={`/single/${item.id}`}
              key={item.id}
              className='rounded-2xl transition flex flex-col hover:shadow-lg hover:scale-105 duration-200 bg-white'
            >
              <div className='relative'>
                <div className='bg-gray-100 w-full flex justify-center items-center'>
                  <img
                    src={item.image}
                    alt={item.title}
                    className='w-40 h-40 object-contain mx-auto p-3'
                  />
                </div>
                <p className='text-white absolute top-2 left-2 bg-[#DB4444] rounded-full text-xs px-2 py-1'>
                  {item.category}
                </p>
              </div>

              <div className='mt-4 flex flex-col flex-grow p-4'>
                <h2 className='font-semibold text-black text-lg truncate'>{item.title}</h2>
                <p className='text-gray-600 text-sm mt-2 line-clamp-3'>{item.description}</p>

                <div className='flex justify-between items-center my-3'>
                  <span className='text-2xl font-bold text-[#DB4444]'>
                    ${item.price.toFixed(2)}
                  </span>
                  <button className='bg-[#DB4444] hover:bg-[#db4444de] text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-transform duration-200 hover:scale-105'>
                    <ShoppingCart className='w-4 h-4' />
                    Add to Cart
                  </button>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

      {/* VIEW ALL BUTTON */}
      <div className='flex justify-center items-center pb-10'>
        <button className='bg-[#DB4444] text-white py-2 px-10 rounded-sm hover:bg-[#db4444de] transition-colors'>
          View All Products
        </button>
      </div>
    </div>
  )
}
