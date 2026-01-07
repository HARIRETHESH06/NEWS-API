import { useState } from 'react';
import './App.css';
import News from './components/News';

function App() {
  // state to store selected category
  const [category, setCategory] = useState("general");

  return (
    <div className="App">
      <h1>News App</h1>

      <button className="general" onClick={() => setCategory("general")}>General</button>
      <button className="sports" onClick={() => setCategory("sports")}>Sports</button>
      <button className="technology" onClick={() => setCategory("technology")}>Technology</button>

      {/* passing category to News component */}
      <News category={category} />
    </div>
  );
}

export default App;
