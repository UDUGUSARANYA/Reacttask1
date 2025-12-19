import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      {/* Heading */}
      <h3>Welcome to My React App</h3>

      {/* Image */}
      <img
        src="https://miro.medium.com/v2/resize:fit:1400/1*x0d41ns8PTQZz4a3VbMrBg.png" width="500"
        alt="sample"
        style={{ margin: "20px" }}
      />

      {/* Button */}
      <br />
      <button
        onClick={() => alert("Button Clicked!")}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Click Me
      </button>

    </div>
  );
}

export default App;

