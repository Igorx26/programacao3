import { Disciplina } from "@/types/disciplina";

export const API_URL = "http://localhost:3002/disciplina";

export async function fetchDisciplinas(): Promise<Disciplina[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Erro HTTP: ${response.status}`);
  }

  return await response.json();
}
