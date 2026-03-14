import { useState } from "react";
import "./App.css";

import UploadImage from "./UploadImage.jsx";
import DiagramViewer from "./DiagramViewer.jsx";
import ComponentList from "./ComponentList.jsx";

function App() {
  const [image, setImage] = useState(null);

  return (
    <div>

      {/* Header */}
      <header className="header">
        <h1>Diagram Dashboard</h1>
        <p>Upload and analyze circuit diagrams</p>
      </header>

      <div className="container">

        {/* Sidebar */}
        <div className="sidebar">
          <ComponentList />
        </div>

        {/* Main Section */}
        <div className="main">

          <div className="upload-section">
            <h2>Upload Diagram</h2>
            <UploadImage setImage={setImage} />
          </div>

          <div className="viewer-section">
            <h2>Diagram Viewer</h2>
            <DiagramViewer image={image} />
          </div>

        </div>

      </div>

    </div>
  );
}

export default App;