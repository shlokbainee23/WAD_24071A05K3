import { Link } from 'react-router-dom';
import PackageCard from '../components/PackageCard';
import { featuredPackages, tourPackages } from '../data/packages';
import '../styles/home.css';
import '../styles/pages.css';

function Home() {
  return (
    <div className="page home-page">
      <section className="home-hero">
        <div className="home-hero-text">
          <p className="home-hero-tag">Plan your next trip</p>
          <h1>Safar Tourism App</h1>
          <p className="home-hero-desc">
            Book beaches, mountains, cities, and adventure tours across India — simple and fast.
          </p>
          <div className="home-hero-actions">
            <Link to="/packages" className="btn btn-primary">
              Browse Packages
            </Link>
            <Link to="/booking" className="btn btn-secondary">
              Book Now
            </Link>
          </div>
        </div>

        <div className="home-stats">
          <div className="home-stat-card">
            <strong>{tourPackages.length}</strong>
            <span>Tour Packages</span>
          </div>
          <div className="home-stat-card">
            <strong>9</strong>
            <span>Gallery Photos</span>
          </div>
          <div className="home-stat-card">
            <strong>Easy</strong>
            <span>Online Booking</span>
          </div>
        </div>
      </section>

      <section className="home-featured">
        <div className="home-featured-header">
          <h2>Popular Packages</h2>
          <Link to="/packages" className="home-view-all">
            View all →
          </Link>
        </div>
        <div className="packages-grid packages-grid--home">
          {featuredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} grid />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
