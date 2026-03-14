import { useState } from "react";

function DiagramViewer({ image }) {

  const [zoom, setZoom] = useState(1);

  const zoomIn = () => setZoom(zoom + 0.2);
  const zoomOut = () => setZoom(zoom - 0.2);
  const reset = () => setZoom(1);

  return (
    <div>
      

      <div className="buttons">
        <button onClick={zoomIn}>Zoom In</button>
        <button onClick={zoomOut}>Zoom Out</button>
        <button onClick={reset}>Reset</button>
      </div>

    <div className="image-container">
        {image && (
          <img
            src={image}
            alt="diagram"
            className="diagram"
            style={{ transform: `scale(${zoom})` }}
          />
        )}
      </div>
          
    </div>
  );
}

export default DiagramViewer;