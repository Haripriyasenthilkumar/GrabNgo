import React, { useEffect, useState } from "react";

const CloudinaryUploadWidget = ({ setImage }) => {
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    if (window.cloudinary) {
      setScriptLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://upload-widget.cloudinary.com/global/all.js';
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (!scriptLoaded) return;

    const cloudinaryConfig = {
      cloudName: "dzskicmny",
      uploadPreset: "rajasri",
      sources: ["local", "url"],
      multiple: false,
      cropping: true,
    };

    const uploadWidget = window.cloudinary.createUploadWidget(
      cloudinaryConfig,
      (error, result) => {
        if (!error && result.event === "success") {
          setImage(result.info.secure_url);
          console.log("Image uploaded:", result.info.secure_url);
        } else if (error) {
          console.error("Cloudinary Upload Error:", error);
        }
      }
    );

    const button = document.getElementById("uploadImageBtn");
    if (button) {
      button.addEventListener("click", (e) => {
        e.preventDefault();
        uploadWidget.open();
      });
    }

    return () => {
      if (button) {
        button.removeEventListener("click", () => {
          uploadWidget.open();
        });
      }
    };
  }, [scriptLoaded, setImage]);

  return (
    <div className="mb-4">
      <button
        type="button"
        id="uploadImageBtn"
        className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        disabled={!scriptLoaded}
      >
        {scriptLoaded ? "Upload Image" : "Loading..."}
      </button>
    </div>
  );
};

export default CloudinaryUploadWidget;
