import "../styles/Resources.css";
import ResourceCard from "../components/ResourceCard";

export default function Resources() {
  const resources = [
    {
      title: "React Course",
      desc: "Learn React from scratch",
      image: "/react.jpg",
    },
    {
      title: "JavaScript Mastery",
      desc: "Become a JS expert",
      image: "/javascript.jpg",
    },
    {
      title: "Firebase Bootcamp",
      desc: "Authentication & Database",
      image: "/firebase.jpg",
    },
  ];

  return (
    <div className="resources">
      <h1>Learning Resources</h1>

      <div className="resource-grid">
        {resources.map((item, index) => (
          <ResourceCard
            key={index}
            title={item.title}
            desc={item.desc}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}
