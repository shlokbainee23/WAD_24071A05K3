import { useState } from 'react';
import { IMAGES } from '../data/images';

function SafeImage({ src, alt, className }) {
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = () => {
    if (imgSrc !== IMAGES.fallback) {
      setImgSrc(IMAGES.fallback);
    }
  };

  return <img src={imgSrc} alt={alt} className={className} onError={handleError} loading="lazy" />;
}

export default SafeImage;
