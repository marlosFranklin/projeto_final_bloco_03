import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { CategoriaProps } from "../../../model/categoria";
import {
  atualizarCategoria,
  buscarCategoriaPorId,
  cadastrarCategoria,
} from "../../../service/categoriaService";

function FormCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [categoria, setCategoria] = useState<CategoriaProps>({
    id: 0,
    nome: "",
    ativo: true,
  });

  const editando = Boolean(id);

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

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    });
  }

  async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      if (editando) {
        await atualizarCategoria(categoria);
      } else {
        await cadastrarCategoria(categoria);
      }

      navigate("/categoria");
    } catch (error) {
      console.error("Erro ao salvar categoria:", error);
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white shadow-md rounded-2xl p-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        {editando ? "Editar Categoria" : "Cadastrar Categoria"}
      </h1>

      <form onSubmit={gerarNovaCategoria} className="space-y-4">
        <div>
          <label
            htmlFor="nome"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nome
          </label>

          <input
            type="text"
            id="nome"
            name="nome"
            value={categoria.nome}
            onChange={atualizarEstado}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={() => navigate("/categorias")}
            className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            {editando ? "Atualizar" : "Cadastrar"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormCategoria;
