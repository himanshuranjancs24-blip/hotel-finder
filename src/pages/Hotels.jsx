import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'


const HOTELS_PER_PAGE = 8

function Hotels() {
  
  const [allHotels, setAllHotels] = useState([])

  
  const [loading, setLoading] = useState(true)

  
  const [error, setError] = useState(null)

  
  const [currentPage, setCurrentPage] = useState(1)

 
  useEffect(() => {
    fetch('https://demohotelsapi.pythonanywhere.com/hotels/')
      .then((response) => response.json())
      .then((result) => {
       
        setAllHotels(result.data)
        setLoading(false)
      })
      .catch((err) => {
        console.log('Error fetching hotels:', err)
        setError('Hotels load nahi ho paaye. Please try again later.')
        setLoading(false)
      })
  }, [])

  
  const totalPages = Math.ceil(allHotels.length / HOTELS_PER_PAGE)

  
  const startIndex = (currentPage - 1) * HOTELS_PER_PAGE
  const endIndex = startIndex + HOTELS_PER_PAGE
  const hotelsToShow = allHotels.slice(startIndex, endIndex)


  function goToPage(pageNumber) {
    setCurrentPage(pageNumber)
    
    window.scrollTo(0, 0)
  }


  function renderPageNumbers() {
    const pages = []
    let start = Math.max(1, currentPage - 2)
    let end = Math.min(totalPages, start + 4)

    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    return pages
  }

  if (loading) {
    return <p className="status-text">Loading hotels... ⏳</p>
  }

  if (error) {
    return <p className="status-text error-text">{error}</p>
  }

  return (
    <div className="hotels-page">
      <h1>All Hotels</h1>
      <p>Total {allHotels.length} hotels mile hai</p>


      <div className="hotels-grid">
        {hotelsToShow.map((hotel) => (
          <div className="hotel-card" key={hotel.id}>
            <img src={hotel.thumbnail} alt={hotel.name} />
            <div className="hotel-card-body">
              <h3>{hotel.name}</h3>
              <p>📍 {hotel.location}</p>
              <p>⭐ {hotel.rating}</p>
              <p className="price">₹{hotel.price} / night</p>
              <Link to={`/hotels/${hotel.id}`} className="btn-secondary">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      
      <div className="pagination">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {renderPageNumbers().map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => goToPage(pageNum)}
            className={pageNum === currentPage ? 'active-page' : ''}
          >
            {pageNum}
          </button>
        ))}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Hotels
