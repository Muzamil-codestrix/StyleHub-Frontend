import { useParams } from "react-router-dom";
import cardsData from "../data/cardsData";

function PersonDetails() {
  const { id } = useParams();

  const person = cardsData.find((p) => String(p.id) === String(id));

  if (!person) {
    return <h1>No Data Found</h1>;
  }

  return (
    <div className="profile-card">
      <h1>{person.name}</h1>

      <p>
        <strong>ID:</strong>
        <span className="value">{person.id}</span>
      </p>
      <p>
        <strong>Age:</strong>
        <span className="value">{person.age}</span>
      </p>
      <p>
        <strong> City:</strong>
        <span className="value">{person.city}</span>
      </p>
      <p>
        <strong>Profession:</strong>
        <span className="value">{person.profession}</span>
      </p>
      <p>
        <strong>Education: </strong>
        <span className="value">{person.education}</span>
      </p>
      <p>
        <strong>Email:</strong> {person.email}
      </p>
      <p>
        <strong>Phone:</strong>
        {person.phone}
      </p>
      <p>
        <strong> Experience:</strong> {person.experience}
      </p>
      <p>
        <strong>Skills:</strong> {person.skills.join(", ")}
      </p>
      <p>
        <strong>Hobbies:</strong> {person.hobbies.join(", ")}
      </p>
      <p>
        <strong>Bio:</strong> {person.bio}
      </p>
    </div>
  );
}

export default PersonDetails;
