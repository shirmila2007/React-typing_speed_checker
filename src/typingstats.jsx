import React from 'react';

export default function Typingstats({ wpm, accuracy, errors }) {
  return (
    <div>
      <p>WPM: <span>{wpm}</span></p>
      <p>Accuracy: <span>{accuracy.toFixed(2)}%</span></p>
      <p>Errors: <span>{errors}</span></p>
    </div>
  );
}
