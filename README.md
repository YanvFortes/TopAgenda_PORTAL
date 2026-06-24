# Top Agenda — Portal (Frontend)

Frontend do **Top Agenda**, um SaaS de agendamentos para barbearias e salões.

> Repositório do **frontend**. O backend vive em um repositório separado: `BarbaAgenda` (API .NET 8).

---

## 🧱 Arquitetura

Aplicação **React + TypeScript** organizada por feature, com camada `core` para infraestrutura compartilhada (API, autenticação, tipos e utilitários):

```
src/
  core/
    api/
      axios.ts            # instância Axios + interceptors (request/response)
      services/           # um arquivo por entidade (ex: agendamento.service.ts)
    auth/
      AuthContext.tsx      # contexto de autenticação JWT
    hooks/                 # hooks reutilizáveis
    types/
      entities/            # DTOs das entidades do backend
      requests/            # DTOs de payload de request
      utils/               # RetornoDTO, PagedResultDTO, CepDTO, etc.
      enums/
    utils/
      toast.ts             # toastSuccess, toastError, etc.
      datagridLocale.ts    # localização pt-BR do MUI DataGrid
  components/
    ui/                    # componentes reutilizáveis (ConfirmDialog, EmpresaSelector, etc.)
  pages/
    [feature]/
      FeaturePage.tsx       # gerencia modais + query de listagem
      FeatureModal.tsx       # monta o Form e expõe onClose
      FeatureForm.tsx        # lógica de mutation (create/update)
      feature.schema.ts      # schema Zod da feature
```

### Padrão de feature (Page / Modal / Form)

```
FeaturePage   → gerencia abertura de modais + useQuery para listagem
FeatureModal  → recebe onClose, renderiza FeatureForm
FeatureForm   → contém useMutation (create ou update), React Hook Form + Zod
```

---

## 🚀 Stack Tecnológica

| Categoria | Tecnologia |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Estilização | Tailwind CSS |
| Componentes UI | MUI (Material UI) + MUI X DataGrid / Date Pickers |
| Estado servidor / cache | TanStack Query v5 |
| Formulários | React Hook Form + Zod |
| HTTP client | Axios (com interceptors) |
| Estado global (cliente) | Zustand |
| Roteamento | React Router DOM v6 |
| Calendário | FullCalendar (dayGrid, timeGrid, interaction, resource-timegrid) |
| Gráficos | Recharts |
| Notificações (toast) | react-hot-toast |
| Ícones | lucide-react |
| Máscaras de input | react-number-format |
| Autenticação | JWT (armazenado no `localStorage`) |

---

## ✨ Funcionalidades

- **Autenticação** — login, recuperação e troca de senha
- **Dashboard** — indicadores e gráficos do negócio
- **Agendamentos** — calendário interativo (FullCalendar), criação e gestão de horários
- **Clientes** — cadastro e histórico
- **Funcionários** — cadastro, disponibilidade e bloqueios de agenda
- **Serviços** — catálogo de serviços por funcionário
- **Produtos** — cadastro de produtos
- **Movimentação de estoque** — entradas e saídas de produtos
- **Fidelidade** — regras de fidelidade e acompanhamento por cliente
- **Assinaturas** — gestão de planos/assinaturas da plataforma
- **Relatórios** — geração e visualização de relatórios
- **Usuários e perfis** — gestão de usuários e permissões (roles)
- **Página pública** — área pública para clientes finais (ex: agendamento externo)
- **Dark mode** — tema claro/escuro persistido via Zustand
- **Responsivo** — telas adaptadas para desktop (DataGrid) e mobile (cards)

---

## ⚙️ Convenções importantes

### Interceptors do Axios (`src/core/api/axios.ts`)

- **Request:** injeta automaticamente o token JWT no header `Authorization: Bearer <token>`
- **Response:**
  - Erro `400` → lê `error.response.data.mensagem` e exibe toast de erro automaticamente
  - Erro `401` → limpa o token e redireciona para `/login`

> ⚠️ **Nunca usar `onError` nos `useMutation`** — o interceptor do Axios já trata e exibe o erro.

### Contrato com o backend

O backend (ASP.NET Core) retorna sempre um `RetornoDTO<T>`:

```ts
interface RetornoDTO<T> {
  conteudo: T;
  mensagem: string;
}
```

### Internacionalização

- DataGrid → `ptBRDataGrid`
- FullCalendar → `ptBrLocale`
- Datas/fuso horário → tratados pelo backend (Brasília)

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- npm (ou outro gerenciador compatível)
- Backend (`BarbaAgenda` API) rodando — local ou remoto

---

## 🔧 Configuração

1. **Clone o repositório**

   ```bash
   git clone <url-do-repositorio>
   cd BarbaAgenda_PORTAL
   ```

2. **Instale as dependências**

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**

   Crie um arquivo `.env` na raiz do projeto com a URL da API:

   ```env
   VITE_API_URL=http://localhost:5000
   ```

   > ⚠️ Nunca commite arquivos `.env` com valores reais — já estão no `.gitignore`.

4. **Execute em modo desenvolvimento**

   ```bash
   npm run dev
   ```

   A aplicação ficará disponível em `http://localhost:5173`.

---

## 📜 Comandos úteis

```bash
npm run dev       # ambiente de desenvolvimento (Vite + HMR)
npm run build     # build de produção (tsc + vite build)
npm run preview   # preview do build de produção
npm run lint      # checagem de lint (ESLint)
```

---

## ✅ Checklist ao criar uma nova feature

- [ ] Criar pasta em `src/pages/[feature]/`
- [ ] Criar `FeaturePage.tsx`, `FeatureModal.tsx`, `FeatureForm.tsx`, `feature.schema.ts`
- [ ] Criar service em `src/core/api/services/feature.service.ts`
- [ ] Criar DTOs em `src/core/types/entities/` e `src/core/types/requests/`
- [ ] Usar `useQuery` na Page e `useMutation` no Form
- [ ] Não usar `onError` no `useMutation` — o interceptor já trata
- [ ] Implementar versão desktop (DataGrid) e mobile (cards)
- [ ] Aplicar dark mode com classes `dark:` do Tailwind
- [ ] Usar `toastSuccess` / `toastError` de `src/core/utils/toast.ts`

---

## 🔗 Projeto relacionado

- **Backend (Top Agenda API):** repositório separado `BarbaAgenda` — .NET 8 / ASP.NET Core
