import "../styles/ResourceCard.css";

function ResourceCard({ title, desc, image }) {
  return (
    <div className="resource-card">
      <img src={image} alt={title} />

      <h3>{title}</h3>

      <p>{desc}</p>

      <button>View Course</button>
    </div>
  );
}

export default ResourceCard;
