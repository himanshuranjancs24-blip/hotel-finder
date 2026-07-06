import { Link } from 'react-router-dom'


function Home() {
  return (
    <div className="home-page">
      <div className="home-content">
        <h1>Find Your Perfect Stay</h1>
        <p>
          Hum aapke liye best hotels dhundte hai, sasti price aur acchi
          rating ke sath. Neeche button dabao aur sare hotels dekho.
        </p>

  
        <Link to="/hotels" className="btn-primary">
          Browse Hotels
        </Link>
      </div>

      
      <div className="home-features">
        <div className="feature-card">
          <h3>500+ Hotels</h3>
          <p>Har city mein hotels available hai</p>
        </div>
        <div className="feature-card">
          <h3>Best Prices</h3>
          <p>Budget se lekar luxury tak, sab kuch</p>
        </div>
        <div className="feature-card">
          <h3>Verified Ratings</h3>
          <p>Real ratings dekh kar hotel choose karo</p>
        </div>
      </div>
    </div>
  )
}

export default Home
