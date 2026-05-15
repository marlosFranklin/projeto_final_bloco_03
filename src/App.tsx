import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import NavBar from "./components/Navbar";
import ListaCategorias from "./components/Categoria/ListaCategorias";
import FormCategoria from "./components/Categoria/FormCategoria";
import DeleteCategoria from "./components/Categoria/DeletarCategoria";

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categoria" element={<ListaCategorias />} />
          <Route path="/cadastrarcategoria" element={<FormCategoria />} />
          <Route path="/editarcategoria/:id" element={<FormCategoria />} />
          <Route path="/deletarcategoria/:id" element={<DeleteCategoria />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
