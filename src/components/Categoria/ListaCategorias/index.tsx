import { useEffect, useState } from "react";
import type { CategoriaProps } from "../../../model/categoria";
import { buscarCategorias } from "../../../service/categoriaService";
import CardCategorias from "../CardCategoria";

function ListaCategorias() {
  const [categorias, setCategorias] = useState<CategoriaProps[]>([]);
  const [loading, setLoading] = useState(true);

  async function carregarCategorias() {
    try {
      const dados = await buscarCategorias();
      setCategorias(dados);
    } catch (error) {
      console.error("Erro ao buscar categorias:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarCategorias();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Carregando categorias...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col items-center gap-2 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Categorias</h1>

        <a
          href="/cadastrarcategoria"
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Nova Categoria
        </a>
      </div>

      {categorias.length === 0 ? (
        <p className="text-gray-500">Nenhuma categoria cadastrada.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categorias.map((categoria) => (
            <CardCategorias key={categoria.id} categoria={categoria} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ListaCategorias;
