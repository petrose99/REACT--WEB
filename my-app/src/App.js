import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import NavScrollExample from './Components/Navbar/Navbar';
import Category from './Components/Category/category';
import Product from './Components/Product/Product'

function App() {
  return (
    <div>
      <NavScrollExample />
      <Category />
      <div className="flex-container">
        <Product />
        <Product />
      </div>
    </div>
  );
}

export default App;
