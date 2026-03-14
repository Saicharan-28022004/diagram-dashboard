import React from "react";

function UploadImage({ setImage }) {

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <input type="file" accept="image/png, image/jpeg" onChange={handleUpload}/>
    </div>
  );
}

export default UploadImage;