import { Link } from 'react-router-dom';
import SafeImage from './SafeImage';
import '../styles/cards.css';

function PackageCard({ pkg, grid, compact }) {
  const cardClass = grid
    ? 'package-card package-card--grid'
    : compact
      ? 'package-card package-card--slide'
      : 'package-card';

  return (
    <article className={cardClass}>
      <SafeImage src={pkg.image} alt={pkg.title} className="package-card-image" />
      <div className="package-card-body">
        <h3 className="package-card-title">{pkg.title}</h3>
        <p className="package-card-destination">{pkg.destination}</p>
        <p className="package-card-duration">{pkg.duration}</p>
        <p className="package-card-description">{pkg.description}</p>
        <p className="package-card-price">₹{pkg.price.toLocaleString('en-IN')}</p>
        <Link to="/booking" className="btn btn-primary">
          Book Now
        </Link>
      </div>
    </article>
  );
}

export default PackageCard;
