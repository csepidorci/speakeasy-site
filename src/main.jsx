import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

const App = () => {
  return (
    <div className="p-10 text-center text-xl">
      <h1 className="text-4xl font-bold text-blue-600">Speak Easy Nyelvstúdió</h1>
      <p className="mt-4">Gyerekcsoportok, egyéni és páros angolórák Tökölön</p>
      <p className="mt-2">Írj a <strong>dora.cseperkalo@gmail.com</strong> címen!</p>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
