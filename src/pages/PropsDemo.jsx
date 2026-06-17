import StudentCard from "../components/StudentCard";

function PropsDemo() {
  return (
    <div className="page">
      <h1>Components and Props</h1>

      <StudentCard
        name="Sudhir Kumar Sah"
        topic="React Router"
      />

      <StudentCard
        name="Shubham Kumar Singh"
        topic="useState"
      />
    </div>
  );
}

export default PropsDemo;