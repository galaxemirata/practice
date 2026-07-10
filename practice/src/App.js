import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import SignUp from './components/SignUp';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

function App() {
  return (

    <Router>
    <div className="App">
      <header className="App-header">
        <h2 style={{letterSpacing:30}}>COLLINS DAVID MWANGI</h2>

      </header>
      <br />
      
      <Routes>
        <Route path='/signup' element={<SignUp/>}/>
      </Routes>

    </div>
    </Router>
  );
}

export default App;
