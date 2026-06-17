import { Link } from "react-router-dom";

function RouterDemo() {
  return (
    <div className="page">
      <h1>React Router Demo</h1>

      <p>
        React Router allows navigation between pages
        without reloading the website.
      </p>

      <div className="card">
        <h3>Try Navigation</h3>

        <p>Click the buttons below:</p>

        <Link className="btn-link" to="/">
          Go to Home
        </Link> {" "}

        <Link className="btn-link" to="/gallery">
          Go to Gallery
        </Link> {" "} 
      </div>
    </div>
  );
}

export default RouterDemo;