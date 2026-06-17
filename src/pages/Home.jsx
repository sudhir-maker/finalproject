function Home() {
  return (
    <div className="page">

      <h1>React Learning Portfolio</h1>

      <p className="intro">
        This website demonstrates all React topics
        learned during the semester.
      </p>

      <div className="card">
        <h2>Topics Covered</h2>

        <ul>
          <li>React Router</li>
          <li>Components & Props</li>
          <li>useState</li>
          <li>useEffect</li>
          <li>localStorage</li>
          <li>Theme Switching</li>
          <li>Image Importing</li>
        </ul>
      </div>

    </div>
  );
}

export default Home;