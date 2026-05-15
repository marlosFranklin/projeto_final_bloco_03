import type { CategoriaProps } from "../model/categoria";
import api from "./api";

const endpoint = "/categoria";

export async function buscarCategorias(): Promise<CategoriaProps[]> {
  const response = await api.get<CategoriaProps[]>(endpoint);
  return response.data;
}

export async function buscarCategoriaPorId(
  id: number,
): Promise<CategoriaProps> {
  const response = await api.get<CategoriaProps>(`${endpoint}/${id}`);
  return response.data;
}

export async function cadastrarCategoria(
  categoria: CategoriaProps,
): Promise<CategoriaProps> {
  const response = await api.post<CategoriaProps>(endpoint, categoria);
  return response.data;
}

export async function atualizarCategoria(
  categoria: CategoriaProps,
): Promise<CategoriaProps> {
  const response = await api.put<CategoriaProps>(
    `${endpoint}/${categoria.nome}`,
    categoria,
  );
  return response.data;
}

export async function deletarCategoria(id: number): Promise<void> {
  await api.delete(`${endpoint}/${id}`);
}
