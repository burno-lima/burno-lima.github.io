+++
date = '2026-12-21T17:15:00-03:00'
draft = false
title = 'O que eu uso para desenvolver na era da codificação com agentes de IA'
description = 'As ferramentas que uso no dia a dia no meu fluxo de trabalho para desenvolver com agentes de IA.'
tags = ['agentes', 'ia', 'ferramentas', 'setup', 'terminal', 'workflow']
ai = 'written'
images = ['images/setup-terminal.png']
+++

Vou mostrar as ferramentas que uso no dia a dia no meu fluxo de trabalho para desenvolvimento com agentes de IA.

Com agentes escrevendo boa parte do código pelo terminal, o papel de quase todas as ferramentas mudou: algumas ganharam protagonismo, outras foram simplificadas e algumas só entram em cena quando realmente fazem falta.

![Ghostty com Neovim, Antigravity e Lazygit rodando lado a lado](/images/setup-terminal.png)

## Ghostty

O [Ghostty](https://ghostty.org) é o meu terminal principal e onde passa a maior parte do meu dia. É ali que rodam os agentes de IA, o Neovim, o Lazygit e os comandos do dia a dia.

Uso com o tema Solarized Osaka, fonte JetBrainsMono Nerd Font e um pouco de transparência. Antes eu combinava o terminal com multiplexadores (cheguei a usar tmux e Zellij), mas simplifiquei o fluxo e hoje fico só com as abas e divisões nativas do próprio Ghostty. Também deixo configurados detalhes práticos do dia a dia, como copiar ao selecionar e o atalho `Ctrl+V` para colar imagens direto nos agentes de terminal.

## Fish

O [Fish](https://fishshell.com) é o meu shell padrão dentro do Ghostty. Escolhi ele porque já entrega de fábrica coisas que em outros shells dão trabalho para configurar, como autocomplete inteligente baseado no histórico, syntax highlighting enquanto digito e uma sintaxe mais limpa para aliases e funções.

Uso o prompt [Tide](https://github.com/IlanCosman/tide) (instalado via [Fisher](https://github.com/jorgebucaran/fisher)) com a paleta Solarized Osaka para manter o visual alinhado com o resto do terminal, além de pequenos aliases no dia a dia — como trocar o `ls` pelo `eza` com ícones e status do Git.

## Neovim

No fluxo com agentes de IA, o [Neovim](https://neovim.io) deixou de ser o lugar onde eu digito tudo do zero e passou a ser principalmente onde eu **navego pelo projeto**, **leio código** e **reviso o que mudou**.

Por um tempo usei o LazyVim, mas acabei achando pesado e cheio de camadas que eu não entendia direito. Recomecei do zero no Neovim 0.12+ usando o gerenciador nativo (`vim.pack`), adicionando só o que realmente uso: Telescope para buscar arquivos e texto, Treesitter, LSP nativo com Mason, `blink.cmp` para autocomplete, `conform.nvim` para formatar respeitando o formatador de cada projeto, `which-key` para lembrar os atalhos e um conjunto focado em revisão de Git (`mini.diff`, `codediff.nvim` e integração com o Lazygit). Ficou leve, rápido e fácil de manter.

## Claude Code

O [Claude Code](https://code.claude.com) é o meu agente de IA principal no terminal. Uso para quase tudo no desenvolvimento: explorar código, planejar mudanças, implementar features, investigar bugs e automatizar ajustes de configuração.

No dia a dia costumo rodar várias sessões em paralelo — normalmente uma por task, cada uma no seu próprio [worktree]({{< relref "setup-worktrees-agentes-ia" >}}) — integradas com MCPs e com o `ai-memory` para manter contexto entre sessões.

## ai-memory

O [ai-memory](https://github.com/akitaonrails/ai-memory) é o que uso para dar memória de longo prazo aos agentes de IA. Ele roda via hooks e MCP, capturando o histórico das sessões e compilando decisões, regras e anotações em uma wiki local em Markdown.

Com isso, não preciso ficar reexplicando contexto, escolhas anteriores ou problemas já resolvidos toda vez que abro uma nova sessão ou troco de agente. Na prática, o rascunho deste post foi preenchido com base no que já estava registrado nele.

## Antigravity

O [Antigravity](https://antigravity.google) entra no fluxo pela CLI (`agy`) como outra opção de agente de IA no terminal. Ter ele disponível no mesmo ambiente permite alternar de agente e de modelo (Gemini) sem sair do terminal e aproveitando integrações como MCPs.

## OpenCode

O [OpenCode](https://opencode.ai) é só uma outra opção open source de agente para o terminal que gosto de deixar instalada caso eu queira usar ou testar alguma coisa diferente.

## Lazygit

O [Lazygit](https://github.com/jesseduffield/lazygit) é a interface de terminal que uso para acompanhar o Git. Ele permite fazer stage, commit, troca de branch, stash, push e pull, mas na prática hoje eu uso muito mais para **verificar o diff** — o commit, push e pull normalmente o próprio agente de IA já faz para mim.

Uso tanto direto no terminal quanto aberto em janela flutuante dentro do Neovim, o que deixa bem rápido conferir o que os agentes alteraram.

## GitHub CLI (`gh`)

O [GitHub CLI](https://cli.github.com) (`gh`) está instalado principalmente para os agentes de IA interagirem direto com o GitHub pelo terminal — criar repositórios, abrir PRs, consultar issues e verificar workflows quando eu peço. De vez em quando eu mesmo acabo usando para alguma checagem rápida, mas no dia a dia quem mais roda o `gh` são os agentes.

## ai-workspace

Além das ferramentas prontas, mantenho o `ai-workspace`, um utilitário local próprio para automatizar as partes repetitivas do meu fluxo com agentes de IA. Ele nasceu por dois motivos: evitar que o agente precise montar comandos longos na mão (onde costuma errar mais) e transformar regras importantes em travas reais, em vez de depender só de instruções escritas.

Na prática, ele tem o mesmo núcleo servido de duas formas: uma CLI para quando eu quero rodar algo rápido e um servidor MCP (junto com hooks) para os próprios agentes usarem como ferramentas. Sem banco nem estado local, ele cuida sob demanda do ciclo de [worktrees]({{< relref "setup-worktrees-agentes-ia" >}}) (criar, sincronizar e remover tasks com proteções no Git) e de levar aos agentes o contexto de tarefas e revisões de código.

## Mise

O [mise](https://mise.jdx.dev) centraliza o gerenciamento de versões de linguagens e ferramentas de CLI em um único lugar (Go, Node, Rust, Python, Neovim, Lazygit, `tree-sitter`, `btop`, entre outros).

Como uso o Ubuntu 26.04 LTS, o `apt` trava os pacotes nas versões testadas para aquela release — e várias ferramentas que uso já lançaram versões bem mais recentes. Com o `mise` consigo manter essas ferramentas atualizadas, além de gerenciar versões diferentes de linguagens quando trabalho em projetos que pedem versões específicas.

Em vez de espalhar vários gerenciadores pela máquina ou instalar binários na mão, fica tudo declarado em um único `config.toml`, o que facilita atualizar tudo de uma vez e replicar o ambiente em outra máquina.

## Btop

O [btop](https://github.com/aristocratos/btop) é o monitor de recursos que uso direto no terminal. Gosto dele porque é leve, abre rápido e mostra de forma bem clara uso de CPU, memória, disco e processos quando preciso conferir como estão as coisas sem sair do terminal.

## Beekeeper Studio

O [Beekeeper Studio](https://www.beekeeperstudio.io) é o cliente visual que uso para bancos de dados (principalmente PostgreSQL).

Não é uma ferramenta que fica aberta o tempo todo — abro sob demanda quando preciso inspecionar tabelas, conferir dados ou rodar queries SQL manualmente, especialmente em cenários onde prefiro executar as consultas por conta própria em vez de delegar ao agente.

## Bruno

O [Bruno](https://www.usebruno.com) é o cliente de API que uso sob demanda para testar endpoints e organizar requisições, como alternativa mais leve e offline-first ao Postman e ao Insomnia.

Ele também facilita importar especificações OpenAPI/Swagger, e como salva as coleções em arquivos simples no disco, conversa muito bem com Git e com o restante do fluxo baseado em arquivos de texto.

## Inkdrop

O [Inkdrop](https://www.inkdrop.app) é onde concentro minhas anotações em Markdown: rascunhos de posts, documentação de setup, anotações técnicas e ideias (depois de já ter passado por Obsidian e Joplin).

Além das anotações gerais, ele também vem fazendo parte do meu fluxo de desenvolvimento no dia a dia — principalmente pela integração via MCP, que permite aos agentes ler, buscar, preencher e atualizar notas junto comigo (como aconteceu ao montar este próprio post). Como esse uso já rende assunto próprio, pretendo detalhar como organizo isso em outro post.

## VS Code

O [VS Code](https://code.visualstudio.com) já foi o meu editor principal, mas hoje entra bem pouco na rotina. Com os agentes rodando no terminal e o Neovim dando conta da leitura e revisão de código, quase não preciso abrir uma IDE completa.

Mesmo assim, ele continua instalado para casos pontuais em que uma interface visual ainda é mais prática — principalmente para debugar código passo a passo com breakpoints (como em projetos Go usando Delve) ou quando preciso de algum recurso gráfico mais específico.

## Conclusão

Esse é o conjunto de ferramentas que funciona para mim hoje. A tendência do meu setup nos últimos meses tem sido simplificar: manter no centro o terminal, os agentes e um editor leve para leitura e revisão, deixando o resto sob demanda para quando realmente faz sentido abrir.

As configurações das ferramentas de terminal (Ghostty, Fish, Neovim e mise) estão no meu repositório de [dotfiles](https://github.com/burno-lima/dotfiles).
