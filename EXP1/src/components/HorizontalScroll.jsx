import { useRef } from 'react';
import '../styles/slider.css';

function HorizontalScroll({ children, hint, variant }) {
  const trackRef = useRef(null);

  const slide = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = track.clientWidth * 0.75;
    track.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  return (
    <div className={`horizontal-scroll-wrap ${variant || ''}`}>
      <div className="scroll-toolbar">
        {hint && <p className="scroll-hint">{hint}</p>}
        <div className="scroll-buttons">
          <button type="button" className="scroll-btn" onClick={() => slide(-1)} aria-label="Slide left">
            ‹
          </button>
          <button type="button" className="scroll-btn" onClick={() => slide(1)} aria-label="Slide right">
            ›
          </button>
        </div>
      </div>
      <div className="horizontal-scroll" ref={trackRef}>
        {children}
      </div>
    </div>
  );
}

export default HorizontalScroll;
