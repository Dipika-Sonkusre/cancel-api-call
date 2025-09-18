import Navbar from './components/Navbar';
import CancelApiComp from './components/CancelApiComp';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Demo from './components/Demo';

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<CancelApiComp />} />
          <Route path='/demo' element={<Demo />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
