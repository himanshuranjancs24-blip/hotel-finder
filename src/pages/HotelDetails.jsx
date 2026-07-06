import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'


function HotelDetails() {
  
  const { id } = useParams()

  const [hotel, setHotel] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://demohotelsapi.pythonanywhere.com/hotels/${id}/`)
      .then((response) => response.json())
      .then((result) => {
        setHotel(result.data)
        setLoading(false)
      })
      .catch((err) => {
        console.log('Error fetching hotel details:', err)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return <p className="status-text">Loading hotel details... ⏳</p>
  }

  if (!hotel) {
    return <p className="status-text error-text">Hotel nahi mila.</p>
  }

  return (
    <div className="details-page">
      <Link to="/hotels" className="back-link">← Back to all hotels</Link>

      <h1>{hotel.name}</h1>
      <img src={hotel.thumbnail} alt={hotel.name} className="details-main-img" />

      <p>📍 Location: {hotel.location}</p>
      <p>⭐ Rating: {hotel.rating}</p>
      <p className="price">💰 Price: ₹{hotel.price} / night</p>
      <p className="description">{hotel.description}</p>

 
      {hotel.photos && (
        <div className="photo-gallery">
          <h3>More Photos</h3>
          <div className="gallery-grid">
            {hotel.photos.slice(0, 6).map((photoUrl, index) => (
              <img key={index} src={photoUrl} alt={`${hotel.name} photo ${index + 1}`} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default HotelDetails
