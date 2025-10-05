# Agenda Amiga (esqueleto inicial)

Este monorepo traz uma API local e um front-end React/Vite conectados a um domínio compartilhado (DDD) escrito em TypeScript.

## Pré-requisitos

- Node.js >= 18
- npm >= 9 (para workspaces)

## Instalação

```bash
npm install
```

Isso instala as dependências dos workspaces `@agenda-amiga/api`, `@agenda-amiga/frontend` e `@agenda-amiga/shared`.

## Executar a API local

```bash
npm run dev --workspace @agenda-amiga/api
```

- Servidor em `http://localhost:3333`.
- Endpoints de demonstração:
  - `GET /health`
  - `GET /tutores/:tutorId/pacientes`
  - `GET /pacientes/:pacienteId/medicamentos`
  - `GET /medicamentos/:medicamentoId/dose-logs`
  - `POST /dose-logs/:doseLogId/confirmar`
  - `POST /medicamentos/:medicamentoId/esquema`
  - `POST /share-links`
  - `GET /share-links`

In-memory repositories simulam pacientes, medicamentos, dose logs e compartilham eventos de domínio via use cases (`ConfirmarTomadaDose`, `AlterarEsquemaDose`, `GerarShareLink`).

## Executar o front-end

Opcional: copie `apps/frontend/.env.example` para `.env` e ajuste `VITE_API_URL`.

```bash
npm run dev --workspace @agenda-amiga/frontend
```

A aplicação (http://localhost:5173) permite:
- Escolher o tutor e visualizar pacientes + plano de saúde.
- Selecionar paciente/medicamento para listar dose logs e confirmar tomadas.
- Gerar links de compartilhamento (escopo de medicamento) e listar links ativos.

## Estrutura das camadas

- `packages/shared`: domínio puro + serviços de aplicação, value objects, entidades, interfaces de repositório/gateways e eventos.
- `apps/api`: camada de apresentação/infra (Express) que injeta os casos de uso usando repositórios em memória e um `Clock` de sistema.
- `apps/frontend`: UI React/Vite consumindo os endpoints expostos para demonstrar o fluxo ponta a ponta.

## Domínio inicial disponível

- **Value Objects**: `Email`, `SenhaHash`, `NumeroCarteirinha`, `DoseHorario`, `UnidadeDosagem`, `Periodo`, `TokenShare`, `Adesao`.
- **Entidades/Aggregates**: `Paciente` (AR), `PlanoSaude`, `Medicamento`, `EsquemaDose` (Strategy diário/semanal), `DoseLog` (State), `Consulta`, `Documento`, `ShareLink` (AR).
- **Specification/Events**: `EscopoCompartilhamento`, eventos `DoseConfirmada`, `EsquemaDeDoseAlterado`, `ShareLinkGerado`, `ShareLinkAcessado`.
- **Repositórios/Gateways**: `PacienteRepository`, `MedicamentoRepository`, `DoseLogRepository`, `ConsultaRepository`, `DocumentoRepository`, `ShareLinkRepository`, `Clock`.
- **Casos de uso**: `ListarPacientesPorTutor`, `ConfirmarTomadaDose`, `AlterarEsquemaDose`, `GerarShareLink`.

Use o pacote `@agenda-amiga/shared` nas camadas de application/infra para manter o DIP e evoluir os adapters (Prisma, S3, etc.) conforme o projeto for crescendo.
