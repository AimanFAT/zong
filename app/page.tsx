'use client';
import { useState, useEffect } from 'react';

export default function Page() {
  const [color, setColor] = useState('white');
  const [text, setText] = useState('Your Text Here');
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/product?color=${color}&text=${encodeURIComponent(text)}`)
      .then(res => res.json())
      .then(setProduct);
  }, [color, text]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Print-on-Demand Customizer</h1>

      <div style={{ marginBottom: 10 }}>
        <label>Choose Color: </label>
        <select value={color} onChange={(e) => setColor(e.target.value)}>
          <option value="white">White</option>
          <option value="black">Black</option>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
        </select>
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>Enter Text: </label>
        <input value={text} onChange={(e) => setText(e.target.value)} />
      </div>

      {product && (
        <div style={{
          width: 200,
          height: 200,
          background: product.color,
          color: product.color === 'black' ? 'white' : 'black',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid #ccc'
        }}>
          {product.text}
        </div>
      )}
    </div>
  );
}
