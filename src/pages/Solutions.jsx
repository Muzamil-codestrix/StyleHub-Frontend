import { useState } from "react";

function Solutions() {
  const [showSolutions, setShowSolutions] = useState(false);

  const solutions = [
    { id: 1, title: "Business Growth Strategy" },
    { id: 2, title: "Digital Marketing Solutions" },
    { id: 3, title: "Website Development Services" },
    { id: 4, title: "Cloud Computing Solutions" },
    { id: 5, title: "Data Analytics Consulting" },
  ];

  return (
    <div>
      <h1>Solutions Page</h1>

      <button onClick={() => setShowSolutions(true)}>View Solutions</button>

      {showSolutions && (
        <div>
          {solutions.map((solution) => (
            <h3 key={solution.id}>{solution.title}</h3>
          ))}
        </div>
      )}
    </div>
  );
}

export default Solutions;
