# AmbienteRVRweb
Monorepo white-label com React+Vite e Node/Express, rodando via Docker, pronto para Vercel (web) e Render (api).


## Dev
cp .env.example .env
npm run dev


## Deploy
- WEB (Vercel): build `npm -w @rvr/frontend run build`, output `apps/frontend/dist`.
- API (Render): build `npm -w @rvr/api run build`, start `npm -w @rvr/api run start`.

Pronto: base mínima, repetível e enxuta. Abra apps/frontend/src/App.tsx para começar a construir sua próxima tela — mantendo o ritual zen de um único HELLO WORLD no horizonte. 🍋
