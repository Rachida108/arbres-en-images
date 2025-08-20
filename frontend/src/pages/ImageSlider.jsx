import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;

const ImageSlider = ({ images: propImages = null, endpoint = null }) => {
  const [images, setImages] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (propImages) {
      setImages(propImages);
    } else if (endpoint) {
      const fetchImages = async () => {
        try {
          const res = await fetch(`${API_BASE}${endpoint}`);
          const data = await res.json();
          setImages(data);
        } catch (err) {
          console.error("❌ Erreur lors du chargement des images :", err);
        }
      };
      fetchImages();
    }
  }, [propImages, endpoint]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  if (images.length === 0) return null;

  const currentImage = images[current];
  const speciesId = currentImage.id;

  return (
    <div className="slider-container">
      <button className="arrow left" onClick={prevSlide}>
        ‹
      </button>
      <div className="slider-frame">
        
         {speciesId ? (
          <Link to={`/species/${speciesId}`}>
            <img
              src={`${API_BASE}${currentImage.image_url}`}
              alt={`tree-${current}`}
              className="slider-image"
            />
            <div className="slider-overlay">
              <p className="latin-name">{currentImage.latin_name}</p>
              <p className="common-name">{currentImage.common_name}</p>
            </div>
          </Link>
        ) : (
          <>
            <img
              src={`${API_BASE}${currentImage.image_url}`}
              alt={`tree-${current}`}
              className="slider-image"
            />
            <div className="slider-overlay">
              <p className="latin-name">{currentImage.latin_name}</p>
              <p className="common-name">{currentImage.common_name}</p>
            </div>
          </>
        )}
      </div>

      <button className="arrow right" onClick={nextSlide}>
        ›
      </button>
    </div>
  );
};

export default ImageSlider;
