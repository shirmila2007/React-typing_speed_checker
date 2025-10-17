import React from 'react';

export default function Typinginput({ input, setInput }) {
  return (
    <div>
      <textarea
        rows="4"
        placeholder="Start typing here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </div>
  );
}
