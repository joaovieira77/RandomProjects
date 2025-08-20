import React, { useState } from 'react';
import './App.css';

function generateRandomColor() {
  const hex = Math.floor(Math.random() * 16777215).toString(16);
  return '#' + hex.padStart(6, '0');
}

function App() {
  const [colors, setColors] = useState([]);

  const generatePalette = () => {
    const newColors = Array.from({ length: 5 }, () => generateRandomColor());
    setColors(newColors);
  };

  return (
    <div className="app">
      <h1>🎨 Color Palette Randomizer</h1>
      <button onClick={generatePalette}>Generate Palette</button>
      <div className="palette">
        {colors.map((color, index) => (
          <div
            key={index}
            className="color-box"
            style={{ backgroundColor: color }}
            onClick={() => navigator.clipboard.writeText(color)}
          >
            <span>{color}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
