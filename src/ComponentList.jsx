import { useState } from "react";
import componentsData from "./componentsData";

function ComponentList() {

  const [selected, setSelected] = useState(null);

  return (
    <div>

      <h3>Components</h3>

      {componentsData.map((comp) => (
        <div
          key={comp.id}
          onClick={() => setSelected(comp.id)}
          className={selected === comp.id ? "selected" : "item"}
        >
          {comp.name}
        </div>
      ))}

    </div>
  );
}

export default ComponentList;