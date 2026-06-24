import { api } from "../../api/axios";
import type { AutenticacaoDTO } from "../../types/requests/login-request";
import type { RegisterRequestDTO } from "../../types/requests/register-request";
import type { ResetSenhaRequestDTO } from "../../types/requests/resetSenha-request";
import type { TrocarSenhaRequestDTO } from "../../types/requests/trocarSenha-request";
import type { LoginResponseDTO } from "../../types/responses/login-response";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function login(dto: AutenticacaoDTO) {
  const { data } = await api.post<LoginResponseDTO>("/Autenticacao/Login", dto);
  return data;
}

export async function register(dto: RegisterRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/Autenticacao/Register", dto);
  return data;
}

export async function esqueciSenha(email: string) {

  const { data } = await api.post("/Autenticacao/EsqueciSenha", email,
    {
      headers: { "Content-Type": "application/json" }
    }
  )
  return data
}

export async function resetarSenha(dto: ResetSenhaRequestDTO) {

  const { data } = await api.post("/Autenticacao/ResetarSenha", dto)
  return data
}

export async function trocarSenha(dto: TrocarSenhaRequestDTO) {

  const { data } = await api.post("/Autenticacao/TrocarSenha",dto)
  return data
}