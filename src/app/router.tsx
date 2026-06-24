import { createBrowserRouter, Navigate } from "react-router-dom";
import LoginPage from "../pages/login";
import RegisterPage from "../pages/register";
import AgendaPublicaPage from "../pages/publico/AgendaPublica";
import DashboardPage from "../pages/dashboard";
import MainLayout from "../components/layout/MainLayout";
import { PrivateRoute } from "../core/auth/PrivateRoute";
import AgendamentoPage from "../pages/agendamentos/Index";
import FuncionariosPage from "../pages/funcionarios/Index";
import ServicosPage from "../pages/servicos/Index";
import ClientesPage from "../pages/clientes/Index";
import ProdutosPage from "../pages/produtos/Index";
import PerfilPage from "../pages/perfil/Index";
import UsuariosPage from "../pages/usuarios/Index";
import AssinaturaPage from "../pages/assinatura/Index";
import CheckoutPage from "../pages/assinatura/Checkout";
import PagamentoPage from "../pages/assinatura/Pagamento";
import AssinaturaSucessoPage from "../pages/assinatura/Sucesso";
import PagamentoDadosPage from "../pages/assinatura/PagamentoDados";
import ResetarSenhaPage from "../pages/esqueciSenha/ResetarSenha";
import EsqueciSenhaPage from "../pages/esqueciSenha/Index";
import TrocarSenhaPage from "../pages/trocarSenha/Index";
import RegrasFidelidadePage from "../pages/fidelidade/regra/Index";
import RelatoriosPage from "../pages/relatorios/Index";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/agenda/:slug",
    element: <AgendaPublicaPage />,
  },
    {
    path: "/esqueci-senha",
    element: <EsqueciSenhaPage />,
  },
    {
    path: "/resetar-senha",
    element: <ResetarSenhaPage />,
  },
  {
    path: "/",
    element: (
      <PrivateRoute>
        <MainLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/agendamentos", element: <AgendamentoPage /> },
      { path: "/clientes", element: <ClientesPage /> },
      { path: "/funcionarios", element: <FuncionariosPage /> },
      { path: "/servicos", element: <ServicosPage /> },
      { path: "/estoque", element: <ProdutosPage /> },
      { path: "/perfil", element: <PerfilPage /> },
      { path: "/assinatura", element: <AssinaturaPage /> },
      { path: "/checkout", element: <CheckoutPage /> },
      { path: "/pagamento", element: <PagamentoPage /> },
      { path: "/pagamento/dados", element: <PagamentoDadosPage /> },
      { path: "/sucesso", element: <AssinaturaSucessoPage /> },
      { path: "/trocar-senha", element: <TrocarSenhaPage /> },
      { path: "/fidelidade", element: <RegrasFidelidadePage /> },
      { path: "/relatorios", element: <RelatoriosPage /> },
      {
        path: "usuarios",
        element: (

          <PrivateRoute roles={["administrador"]}>
            <UsuariosPage />
          </PrivateRoute>
        ),
      },
      { path: "transacoes", element: <DashboardPage /> },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" />,
  },
]);