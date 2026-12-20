# Copa Bomba Patch: Overlay OBS, Painel de Controle e Soundpad

Sistema web em tempo real para gerenciamento e transmissão ao vivo de campeonatos mata-mata de 32 jogadores no **OBS Studio**, com atualização instantânea via **Server-Sent Events (SSE)**, painel administrativo completo e soundpad integrado.

---

## Demonstração

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Overlays (Fases 1, 2, Final e Campeão)</strong><br />
      <img src="assets/overlay-demo.webp" alt="Demonstração dos Overlays" width="100%" />
    </td>
    <td align="center" width="50%">
      <strong>Painel de Controle (<code>/painel</code>)</strong><br />
      <img src="assets/panel-demo.webp" alt="Demonstração do Painel de Controle" width="100%" />
    </td>
  </tr>
</table>

<p align="center">
  🎮 <a href="https://shogunbp.github.io/obs-tournament-bracket/demo.html"><strong>Ver Demo ao Vivo (Interativa no Navegador)</strong></a><br />
  <sub>Teste o Painel + Preview ao Vivo com uma chave pré-preenchida (faltando apenas 1 time em cada fase para você marcar gols, classificar e coroar o campeão).</sub><br />
  <sub><em>(Para ativar no GitHub: Settings → Pages → Deploy from a branch → <code>main</code> / <code>/(root)</code>)</em></sub>
</p>

---

## Funcionalidades

- **Overlay para OBS Studio (`/`)**
  - Atualização automática em tempo real sem precisar recarregar a fonte no OBS.
  - Suporte a **4 fases** do torneio:
    1. **Fase 1:** Chaveamento inicial (16 confrontos → Classificados para as Oitavas).
    2. **Fase 2:** Oitavas, Quartas e Semifinais.
    3. **Fase 3:** Grande Final.
    4. **Fase 4:** Tela de Campeão com animação de confetes e replay.
  - Fundos customizáveis por fase (`assets/bg.png` a `assets/bg-4.png`) e logo do torneio (`assets/logo.png`).
- **Painel de Controle (`/painel` ou `/admin`)**
  - Edição em tempo real de jogadores, times, placares e classificados (salvamento automático).
  - Gerenciador de escudos/logos (upload local, URL externa ou galeria já enviada em `data/uploads/logos/`).
  - Controle de fases, personalização visual, reset de placares e recarga a partir do `tabela.txt`.
  - **Backup e restauração completa em `.zip`** (estado do torneio + uploads).
- **Soundpad Integrado (`/soundpad`)**
  - Upload de áudios e imagens de capa para cada botão.
  - Controle de volume global/individual, recorte de início/fim (`trim`), modo sobreposição e mute separado para Painel e Live.
  - Gatilhos automáticos de áudio vinculados a eventos das partidas.
- **Cenas Extras para OBS (`public/`)**
  - `loading-copa-bomba-patch.html`: Tela de carregamento para transmissões.
  - `transicao-copa-bomba-patch.html`: Tela de transição temática.

---

## Tecnologias Utilizadas

- **Backend:** Node.js, Express, Multer, AdmZip, Server-Sent Events (SSE)
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS recomendada)

---

## Como Executar

### Opção 1: Windows (mais rápido)
1. Dê **dois cliques** no arquivo `iniciar.bat`.
2. Na primeira execução, as dependências são instaladas automaticamente e o **Painel** abre no navegador.
3. **Mantenha a janela do terminal aberta** enquanto estiver usando no OBS.

### Opção 2: Terminal (qualquer sistema)
```bash
npm install
npm start
```

Por padrão, o servidor sobe em `http://localhost:3000` (pode ser alterado via variável de ambiente `PORT`):
- **Overlay OBS:** `http://localhost:3000/`
- **Painel de Controle:** `http://localhost:3000/painel`
- **Soundpad:** `http://localhost:3000/soundpad`

---

## Como Configurar no OBS Studio

1. No OBS, clique em **+** nas Fontes → **Navegador (Browser)**.
2. Em **URL**, informe: `http://localhost:3000/`
3. Em **Largura**, coloque `1920` e em **Altura**, `1080` (ou `3840` × `2160` para 4K).
4. Clique em **OK**. A tabela será exibida sem interação e sincronizada automaticamente com o painel.

---

## Estrutura do Projeto

```text
├── assets/                     # Imagens de fundo (bg*.png) e logo do campeonato
├── data/
│   └── uploads/
│       └── logos/              # Escudos dos times
├── lib/
│   └── store.js                # Persistência de estado, parser do tabela.txt e utilitários
├── public/
│   ├── overlay.html/css/js     # Overlay principal para o OBS
│   ├── panel.html/css/js       # Painel administrativo
│   ├── soundpad.html/css/js    # Soundpad integrado
│   ├── confetti-engine.js      # Engine de confetes da tela de campeão
│   ├── loading-copa-bomba-patch.html
│   └── transicao-copa-bomba-patch.html
├── .gitignore
├── iniciar.bat                 # Script de inicialização rápida no Windows
├── package.json
├── README.md
├── server.js                   # Servidor Express, rotas de API e stream SSE
└── tabela.txt                  # Lista inicial de participantes e confrontos
```

---

## Formato do `tabela.txt`

O arquivo `tabela.txt` é usado na primeira inicialização (quando `data/tournament.json` ainda não existe) e na opção de recarregar confrontos pelo painel:

```text
Participantes | TIME | COM QUEM VAI JOGAR

1 JogadorA                  Time A                   -> 2
2 JogadorB                  Time B                   -> 1
```

---

**Contato do Desenvolvedor:**
- Email: guilhermemenezes1337@gmail.com
- GitHub: [ShogunBP](https://github.com/ShogunBP/)
- LinkedIn: [mr-guilherme](https://www.linkedin.com/in/mr-guilherme/)
