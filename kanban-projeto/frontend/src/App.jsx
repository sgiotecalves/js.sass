import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Kanban from "./pages/Kanban";
import CadastroUsuario from "./pages/CadastroUsuario";
import CadastroTarefa from "./pages/CadastroTarefa";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "1rem", background: "#0056b3" }}>
        <Link to="/" style={{ color: "white", marginRight: "1rem" }}>Kanban</Link>
        <Link to="/usuarios" style={{ color: "white", marginRight: "1rem" }}>Usuários</Link>
        <Link to="/tarefas" style={{ color: "white" }}>Tarefas</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Kanban />} />
        <Route path="/usuarios" element={<CadastroUsuario />} />
        <Route path="/tarefas" element={<CadastroTarefa />} />
      </Routes>
    </BrowserRouter>
  );
}
