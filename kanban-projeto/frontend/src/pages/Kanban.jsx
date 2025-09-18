import { useEffect, useState } from "react";
import axios from "axios";
import "./Kanban.scss";

export default function Kanban() {
  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/tarefas/")
      .then(res => setTarefas(res.data));
  }, []);

  const atualizarStatus = (id, novoStatus) => {
    axios.patch(`http://127.0.0.1:8000/api/tarefas/${id}/`, { status: novoStatus })
      .then(() => setTarefas(tarefas.map(t => t.id === id ? { ...t, status: novoStatus } : t)));
  };

  const excluirTarefa = (id) => {
    axios.delete(`http://127.0.0.1:8000/api/tarefas/${id}/`)
      .then(() => setTarefas(tarefas.filter(t => t.id !== id)));
  };

  const colunas = {
    a_fazer: "A Fazer",
    fazendo: "Fazendo",
    pronto: "Pronto"
  };

  return (
    <div className="kanban container">
      {Object.keys(colunas).map(status => (
        <div key={status} className="coluna">
          <h2>{colunas[status]}</h2>
          {tarefas.filter(t => t.status === status).map(tarefa => (
            <div key={tarefa.id} className="card">
              <p><b>{tarefa.descricao}</b></p>
              <p>Setor: {tarefa.setor}</p>
              <p>Prioridade: {tarefa.prioridade}</p>
              <p>Usuário: {tarefa.usuario_nome}</p>
              <div className="acoes">
                <select
                  onChange={(e) => atualizarStatus(tarefa.id, e.target.value)}
                  value={tarefa.status}
                >
                  <option value="a_fazer">A Fazer</option>
                  <option value="fazendo">Fazendo</option>
                  <option value="pronto">Pronto</option>
                </select>
                <button className="btn excluir" onClick={() => excluirTarefa(tarefa.id)}>
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
