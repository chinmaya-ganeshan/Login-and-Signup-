import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NewIncidentComponent from './Components/NEWINCIDENT';
import NewProblemComponent from './Components/NEWPROB';
import LoginNew from './Components/LoginNew';

function App() {
  return (

    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/3" element={< NewIncidentComponent/>} />
            <Route path="/4" element={< NewProblemComponent/>} />
            <Route path="/" element={< LoginNew/>} />
        </Routes>
      </div>
    </BrowserRouter>

  );
}

export default App;
