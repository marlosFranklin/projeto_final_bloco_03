import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { CategoriaProps } from "../../../model/categoria";
import {
  buscarCategoriaPorId,
  deletarCategoria,
} from "../../../service/categoriaService";

function DeleteCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [categoria, setCategoria] = useState<CategoriaProps | null>(null);

  useEffect(() => {
    if (id) {
      carregarCategoria(Number(id));
    }
  }, [id]);

  async function carregarCategoria(id: number) {
    try {
      const dados = await buscarCategoriaPorId(id);
      setCategoria(dados);
    } catch (error) {
      console.error("Erro ao buscar categoria:", error);
    }
  }

  async function confirmarExclusao() {
    try {
      if (id) {
        await deletarCategoria(Number(id));
      }

      navigate("/categoria");
    } catch (error) {
      console.error("Erro ao deletar categoria:", error);
    }
  }
  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-md rounded-2xl p-8 text-center">
      <h1 className="text-2xl font-bold text-red-600 mb-4">
        Deletar Categoria
      </h1>

      <p className="text-gray-700 mb-6">
        Tem certeza que deseja excluir a categoria:
      </p>

      <p className="font-semibold text-lg text-gray-900 mb-8">
        {categoria?.nome ?? "Carregando..."}
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => navigate("/categorias")}
          className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition"
        >
          Cancelar
        </button>

        <button
          onClick={confirmarExclusao}
          className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
        >
          Deletar
        </button>
      </div>
    </div>
  );
}

export default DeleteCategoria;
