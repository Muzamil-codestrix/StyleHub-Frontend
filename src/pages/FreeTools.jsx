import { useState } from "react";

function FreeTools() {
  const [showTools, setShowTools] = useState(false);

  const tools = [
    { id: 1, title: "BMI Calculator" },
    { id: 2, title: "Age Calculator" },
    { id: 3, title: "Currency Converter" },
    { id: 4, title: "Password Generator" },
    { id: 5, title: "Unit Converter" },
  ];

  return (
    <div>
      <h1>Free Tools Page</h1>

      <button onClick={() => setShowTools(true)}>View Tools</button>

      {showTools && (
        <div>
          {tools.map((tool) => (
            <h3 key={tool.id}>{tool.title}</h3>
          ))}
        </div>
      )}
    </div>
  );
}

export default FreeTools;
