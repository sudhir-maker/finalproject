function StudentCard({ name, topic }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Favorite Topic: {topic}</p>
    </div>
  );
}

export default StudentCard;