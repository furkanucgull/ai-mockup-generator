import { useState } from "react";
import ImageUpload from "./components/ImageUpload";
import ImagePreview from "./components/ImagePreview";
import GenerateButton from "./components/GenerateButton";
import MockupSelectDropdown from "./components/MockupSelectDropdown";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [mockupType, setMockupType] = useState<string>("");
  return (
    <div style={{ padding: 40 }}>
      <h1>Mockup Generator</h1>

      <ImageUpload onSelect={setFile} />

      {file && <ImagePreview file={file} />}
      <MockupSelectDropdown
        mockupType={mockupType}
        setMockupType={setMockupType} />

      <GenerateButton
        mockupType={mockupType}
        onClick={() => {
          console.log("Generate clicked", mockupType);
        }}
      />
    </div>
  );
}

export default App;
