import React, { useEffect, useState } from 'react';

import Typingstats from './typingstats.jsx';
import Typinginput from './typinginput.jsx';

export default function App() {
  const sampletext = "The quick brown fox jumps over the lazy dog.";
  const [input, setInput] = useState("");
  const [starttime, setStarttime] = useState(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [errors, setErrors] = useState(0);

  useEffect(() => {
    if (input.length === 1 && !starttime) {
      setStarttime(Date.now());
    }

    if (input.length >= sampletext.length && starttime) {
      const endtime = Date.now();
      const timetaken = (endtime - starttime) / 60000;
      const words = sampletext.split(" ").length;
      const calculatedWpm = timetaken > 0 ? Math.round(words / timetaken) : 0;
      setWpm(calculatedWpm);
      calculateAccuracy();
    } else {
      calculateAccuracy();
    }
  }, [input]);

  function calculateAccuracy() {
    let errorcount = 0;
    for (let i = 0; i < input.length; i++) {
      if (input[i] !== sampletext[i]) errorcount++;
    }
    setErrors(errorcount);
    setAccuracy(Math.max(0, 100 - (errorcount / sampletext.length) * 100));
  }

  return (
    <div>
      <h1>Typing Speed Checker</h1>
      <p>{sampletext}</p>
      <Typinginput input={input} setInput={setInput} />
      <Typingstats wpm={wpm} accuracy={accuracy} errors={errors} />
    </div>
  );
}
