import reactImg from "../assets/react.png";
import routerImg from "../assets/router.png";
import hooksImg from "../assets/hooks.png";

function Gallery() {
  return (
    <div className="page">
      <h1>React Gallery</h1>

      <div className="gallery">

        <div className="image-card">
          <img src={reactImg} alt="React" />
          <p>React</p>
        </div>

        <div className="image-card">
          <img src={routerImg} alt="Router" />
          <p>React Router</p>
        </div>

        <div className="image-card">
          <img src={hooksImg} alt="Hooks" />
          <p>React Hooks</p>
        </div>

      </div>
    </div>
  );
}

export default Gallery;