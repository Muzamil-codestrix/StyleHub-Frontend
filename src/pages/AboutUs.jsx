import { useState } from "react";

function AboutUs() {
  const [showTeam, setShowTeam] = useState(false);

  const teamMembers = [
    { id: 1, title: "Founder & CEO" },
    { id: 2, title: "Frontend Developer" },
    { id: 3, title: "Backend Developer" },
    { id: 4, title: "UI/UX Designer" },
    { id: 5, title: "Digital Marketing Manager" },
  ];

  return (
    <div>
      <h1>About Us</h1>

      <button onClick={() => setShowTeam(true)}>Meet Our Team</button>

      {showTeam && (
        <div>
          {teamMembers.map((member) => (
            <h3 key={member.id}>{member.title}</h3>
          ))}
        </div>
      )}
    </div>
  );
}

export default AboutUs;
