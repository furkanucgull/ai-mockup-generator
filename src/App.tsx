import { useState } from "react";

function App() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <div style={{ padding: 40 }}>
      <h1>Mockup Generator</h1>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const selected = e.target.files?.[0];
          if (selected) setFile(selected);
        }}
      />

      {file && (
        <div style={{ marginTop: 20 }}>
          <p>{file.name}</p>
          <img
            src={URL.createObjectURL(file)}
            alt="preview"
            width={300}
          />
        </div>
      )}
    </div>
  );
}

export default App;
