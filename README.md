# Sunnyside Taskbar Farm

Jogo desktop estilo **Cozy Idle / Desktop Companion** com janela transparente, sem bordas, *click-through* inteligente e movimentação livre pela tela, feito com Electron + HTML5 Canvas e sprites do pacote **Sunnyside World Asset Pack V2.1**.

## Como rodar em desenvolvimento

No PowerShell:
```powershell
cd "D:\Projetos\Projeto New Game"; npm.cmd start
```

## Como gerar o instalador Windows (`.exe`)

```powershell
cd "D:\Projetos\Projeto New Game"; npm.cmd run build
```

O instalador será gerado na pasta `dist/` (ex: `Sunnyside Taskbar Farm Setup 1.0.0.exe`).

## Recursos

- **Janela transparente e móvel:** arraste pela alça `✥` ou com o botão direito sobre a fazenda; a posição fica salva automaticamente.
- **Menu compacto escondido:** fica recolhido num único botãozinho colado à fazenda.
- **Fazenda automática:** até 8 ajudantes (com a Casinha), 14 canteiros, 11 plantações + **Mix Colorido** e **Colheita Dourada (3×)**.
- **Laguinho & Pesca:** pescador automático com patinho nadando e bônus de Pesca Perfeita.
- **Clima & Dia/Noite:** chuva suave (rega automática +40% crescimento), noite com fogueira, vaga-lumes e Esqueleto/Goblin travesso (ativáveis/desativáveis).
- **Pedidos da Vila & Modo Foco (Pomodoro 2×):** metas curtas e ciclos de foco (5m, 15m, 25m) com produção dobrada.
- **Auto-save + Offline:** salvo automaticamente a cada 30 segundos e ao fechar.
