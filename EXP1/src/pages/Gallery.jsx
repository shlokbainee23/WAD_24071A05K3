import SafeImage from '../components/SafeImage';
import { galleryImages } from '../data/gallery';
import '../styles/gallery.css';

function Gallery() {
  return (
    <div className="page gallery-page">
      <section className="section">
        <h1>Photo Gallery</h1>
        <div className="gallery-grid">
          {galleryImages.map((item) => (
            <figure key={item.id} className="gallery-item">
              <SafeImage src={item.image} alt={item.title} />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Gallery;
