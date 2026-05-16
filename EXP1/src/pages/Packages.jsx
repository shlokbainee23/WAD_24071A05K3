import PackageCard from '../components/PackageCard';
import { tourPackages } from '../data/packages';
import '../styles/pages.css';

function Packages() {
  return (
    <div className="page packages-page">
      <section className="section packages-section">
        <header className="packages-header">
          <h1>Tour Packages</h1>
          <p className="packages-subtitle">{tourPackages.length} packages available across India</p>
        </header>
        <div className="packages-grid packages-grid--all">
          {tourPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} grid />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Packages;
