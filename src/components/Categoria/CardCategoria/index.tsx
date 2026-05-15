import { Link } from "react-router-dom";
import type { CategoriaProps } from "../../../model/categoria";

interface CardCategoriasProps {
  categoria: CategoriaProps;
}

function CardCategorias({ categoria }: CardCategoriasProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {categoria.nome}
      </h2>

      <div className="flex gap-3">
        <Link
          to={`/editarcategoria/${categoria.id}`}
          className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Editar
        </Link>

        <Link
          to={`/deletarcategoria/${categoria.id}`}
          className="flex-1 bg-red-600 text-white text-center py-2 rounded-lg hover:bg-red-700 transition"
        >
          Deletar
        </Link>
      </div>
    </div>
  );
}

export default CardCategorias;
