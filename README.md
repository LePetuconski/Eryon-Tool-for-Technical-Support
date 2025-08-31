# Eryon — Tool for Technical Support

**Status:** em desenvolvimento  
**Stack:** Tauri + React + TypeScript (Vite)

Ferramenta desktop focada em rotinas de **Suporte Técnico** no Windows, com comandos rápidos de rede e sistema, UI simples e execução nativa via Tauri. O objetivo é reduzir tempo de atendimento para tarefas repetitivas e padronizar procedimentos.

<p align="left">
  <a href="https://tauri.app"><img alt="Tauri" src="https://img.shields.io/badge/Tauri-%2324C8DB.svg?logo=tauri&labelColor=0A0A0A"></a>
  <a href="https://react.dev"><img alt="React" src="https://img.shields.io/badge/React-18+-61DAFB?logo=react&labelColor=0A0A0A"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&labelColor=0A0A0A"></a>
  <img alt="Platform" src="https://img.shields.io/badge/Platform-Windows-blue?labelColor=0A0A0A">
</p>

---

## ✨ Funcionalidades (MVP)

- ✅ **Flush DNS (Windows)**  
  Executa `ipconfig /flushdns` e retorna o resultado com notificação do sistema.
- ✅ **Ping com streaming em tempo real**  
  Roda `ping` e envia as linhas de saída conforme chegam para exibição contínua na UI.
- 🧩 **Container Tauri** com comandos nativos em Rust e front-end em React.
- 🔒 **Execução local**: sem enviar dados para serviços externos.

> Observação: novos comandos e telas estão sendo adicionados conforme o projeto evolui.

---

## 🗂 Estrutura do projeto

```
/
├─ src/            # Front-end React/TypeScript (Vite)
├─ src-tauri/      # Código nativo (Rust) e config do Tauri
├─ public/         # Assets estáticos
├─ index.html      # Entrada do Vite
└─ package.json
```

---

## 🔧 Pré-requisitos

- **Windows 10/11**
- **Node.js 18+** ou **Bun**
- **Rust toolchain** (stable) + requisitos do Tauri no Windows  
  (Microsoft C++ Build Tools/VS Build Tools)

---

## ▶️ Como rodar (dev)

Com **Bun**:

```bash
bun install
bun run tauri dev
```

Com **npm**:

```bash
npm install
npm run tauri dev
```

> O processo abre a janela do app em modo desenvolvimento, com hot reload do front-end.

---

## 📦 Build (produção)

Com **Bun**:

```bash
bun run tauri build
```

Com **npm**:

```bash
npm run tauri build
```

O artefato (instalador/EXE) será gerado na pasta de saída padrão do Tauri.

---

## 🧪 Comandos implementados (detalhes técnicos)

### Flush DNS
- **Sistema**: Windows  
- **Shell**: `cmd /C ipconfig /flushdns`  
- **UX**: retorna mensagem de sucesso/erro e dispara notificação.

### Ping com streaming
- **Sistema**: Windows  
- **Shell**: `ping <host>`  
- **UX**: cada linha é enviada ao front-end via evento/stream para exibição em tempo real.

> Importante: saída e erros do processo são capturados e exibidos; quando aplicável, o processo é terminado ao fechar a tela.

---

## 🛡️ Permissões e segurança

- Os comandos são executados **localmente** via Tauri Commands.  
- Evite executar utilitários com parâmetros arbitrários vindos do usuário sem validação.
- Registre e mostre ao usuário **exatamente** o que será executado (transparência).

---

## 🗺️ Roadmap

- [ ] **`ipconfig /displaydns`** com filtro e exportação  
- [ ] **`netsh winsock reset`** e **`netsh int ip reset`** com orientação de reboot  
- [ ] **`tracert`** e **`nslookup`/`Resolve-DnsName`**  
- [ ] Coleta rápida de **informações do sistema/rede** (IP, gateway, DNS, adaptadores)  
- [ ] Tela de **templates de atendimento** e **exportação de logs**  
- [ ] Preferências (modo escuro, salvar host padrão do ping, etc.)  
- [ ] Assinatura digital do build e CI

---

## 🖥️ UI/UX

- Layout enxuto, com foco em “um clique = uma ação”.
- Feedback imediato: loading, saída do processo e notificações.

> Screenshots serão adicionados conforme as telas forem fechadas.

---

## 🤝 Contribuição

1. Faça um fork  
2. Crie uma branch: `feat/nome-da-feature`  
3. Commit: `feat: descrição curta`  
4. Abra um PR descrevendo o cenário de uso e testes

Padrão de código: TypeScript estrito, componentes desacoplados, comandos nativos validados e testados.

---

## 🐞 Suporte e problemas

- Use a aba **Issues** para bugs, ideias de comandos e melhorias de UX.
- Ao reportar, inclua versão do Windows, passos para reproduzir e logs relevantes.

---

## 📎 Referências internas

- Template inicial do repositório: **Tauri + React + TypeScript (Vite)**
