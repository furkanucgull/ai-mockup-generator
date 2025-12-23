import { useState } from "react";
import ImageUpload from "./components/ImageUpload";
import ImagePreview from "./components/ImagePreview";
import GenerateButton from "./components/GenerateButton";
import MockupSelectDropdown from "./components/MockupSelectDropdown";
import { generateMockup } from "./services/mockupService";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [mockupType, setMockupType] = useState<string>("");
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!file || !mockupType) return;

    setLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const res = await generateMockup({
        mockupType,
        image: file,
      });

      setResultImage(res.imageUrl);
    } catch (err) {
      console.log(err);
      setError("Something went wrong while generating mockup",);
    } finally {
      setLoading(false);
    }
  };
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
        loading={loading}
        disabledReason={
          !mockupType
            ? "Please select a mockup type"
            : loading
              ? "Mockup is being generated"
              : ""
        }
        onClick={handleGenerate}
      />


      {loading && <p>Generating mockup...</p>}

      {loading && <p className="text-blue-500">Generating mockup...</p>}

      {error && <p className="text-red-500">{error}</p>}

      {resultImage && (
        <img
          src={resultImage}
          alt="Generated Mockup"
          className="mt-4 max-w-md rounded-xl"
        />
      )}


    </div>
  );
}

export default App;
