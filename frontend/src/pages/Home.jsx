import ImageSlider from "./ImageSlider";

const Home = () => {

  return (
    <div className="home-container">
      <section className="slider-section">
        <h1>Bienvenue sur Arbres en Images</h1>
      </section>

      <section className="latest-uploads">
        <h2>Dernières contributions</h2>
        <ImageSlider endpoint="/api/trees/latest" />
      </section>
    </div>
  );
};

export default Home;
