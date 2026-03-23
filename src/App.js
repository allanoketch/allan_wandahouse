
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AddproductComponent from './components/AddproductComponent';
import MakePaymentComponent from './components/MakepaymentComponent';
import SigninComponent from './components/SigninComponent';
import SignupComponent from './components/SignupComponent';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import GetProductComponent from './components/GetproductComponent';
import NavbarComponent from './components/NavbarComponet';

function App() {
  return (
    <BrowserRouter>
      <div className="container-fluid">
        <div className="App">
          <header className="App-header">
            <h1>Wandahouse</h1>
          </header>
          <Routes>
            <Route path='/signin' element={<SigninComponent />} />
            <Route path='/signup' element={<SignupComponent />} />
            <Route path='/addproduct' element={<AddproductComponent />} />
            <Route path='/makepayment' element={<MakePaymentComponent />} />
            <Route path='/' element={<GetProductComponent />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
