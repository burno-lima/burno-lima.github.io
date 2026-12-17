+++
date = '2026-12-15T11:48:55-03:00'
draft = false
title = 'Setup Worktrees para trabalhar com agentes de IA'
description = 'Como organizo branches e worktrees para desenvolver com agentes de IA.'
tags = ['agentes', 'ia', 'git', 'worktrees', 'workflow']
ai = 'edited'
images = ['images/worktree-cycle-pt.png']
+++

Aqui eu registro como organizo branches e worktrees para desenvolver com agentes de IA: como fica o diretório, de onde a branch nasce e como o código chega em staging.

## A ideia

**Uma task, um diretório, com os repos dentro.**

O git só deixa uma branch aberta por diretório. Com um worktree por task, cada agente trabalha no próprio diretório, e várias sessões rodam ao mesmo tempo sem uma atrapalhar a outra.

{{< worktree-cycle >}}

## Como ficam os diretórios

```
dev/
├── repositories/                  clones oficiais, sempre na master
│   ├── backend/
│   ├── frontend/
│   └── microservice/
└── worktrees/                     onde o trabalho acontece
    ├── feat-new-sidebar/
    │   ├── frontend/              branch feat/new-sidebar      (onde se trabalha)
    │   └── frontend-stg/          branch feat/new-sidebar-stg  (vira o PR)
    └── fix-duplicate-item/
        ├── backend/               branch fix/duplicate-item
        └── microservice/          branch fix/duplicate-item
```

- `repositories/` é só referência. Não se trabalha ali.
- O worktree nasce do clone que está em `repositories/`.
- O nome do diretório é o nome da branch, com `-` no lugar de `/`.
- Só entram no diretório os repos que a task altera.
- A `-stg` tem worktree próprio. O diretório do repo nunca sai da branch original.
- Nome de branch em inglês, porque ele vira o nome do diretório.

## De onde a branch nasce

**Sempre da `master`.** Outra base só quando eu pedir a exceção.

| Situação | Nasce de |
|---|---|
| Task comum | `master` |
| Task de uma feature grande | `feature/<nome>`, que nasceu da `master` |
| Exceção que eu pedir (ex.: o código só existe em staging) | `staging` |

**Feature grande:** criar a `feature/<nome>` no primeiro dia, antes da primeira task, e mantê-la atualizada com a `master`. Sem ela, o trabalho se acumula só em staging e depois é preciso remontar tudo para levar à `master`.

## Caminho até staging

{{< worktree-flow >}}

1. Criar a branch da task a partir da `master`.
2. Desenvolver e commitar nela.
3. Criar a `-stg` a partir dela, em outro worktree.
4. Fazer o merge da `staging` na `-stg`.
5. Conferir o build na `-stg` e publicar as duas branches.
6. Abrir o PR da `-stg` para `staging`, onde eu testo.

A branch original não recebe a staging. Ela fica limpa, só com o trabalho da task, pronta para ir para a `master` depois. Se a task é de uma feature grande, depois de testada e aprovada ela ganha um segundo PR, para a `feature/<nome>`.

### Correção depois do teste ou do review

**Commitar só na original e depois levar para a `-stg`.** Nunca commitar direto na `-stg`: a correção ficaria só em staging e se perderia quando a original fosse para a `master`.

### Quando a staging avança

Fazer o merge da `staging` na `-stg` de novo. Nunca rebase, nunca `push --force`.

### Quando master e staging se afastaram muito

Nesse caso o merge leva para o PR arquivos que a task nem tocou, com ou sem conflito. A saída é criar a `-stg` a partir da `staging` e trazer só os commits da task, com `cherry-pick -x`.

A regra para escolher: **merge se o PR ficar só com arquivos da task; senão, cherry-pick.** O `-x` anota de onde o commit veio, e assim dá para saber o que já foi levado.

## Comandos

Criar o worktree da task:

```bash
git -C repositories/frontend fetch origin
git -C repositories/frontend worktree add --no-track \
  -b feat/new-sidebar "$PWD/worktrees/feat-new-sidebar/frontend" origin/master
```

O caminho precisa ser absoluto (por isso o `$PWD`). Com caminho relativo, o worktree nasce dentro do clone.

Criar a `-stg` por merge:

```bash
git -C repositories/frontend fetch origin
git -C repositories/frontend worktree add \
  -b feat/new-sidebar-stg "$PWD/worktrees/feat-new-sidebar/frontend-stg" feat/new-sidebar
git -C worktrees/feat-new-sidebar/frontend-stg merge origin/staging
```

Criar a `-stg` por cherry-pick:

```bash
git -C repositories/frontend fetch origin
git -C repositories/frontend worktree add --no-track \
  -b feat/new-sidebar-stg "$PWD/worktrees/feat-new-sidebar/frontend-stg" origin/staging
git -C worktrees/feat-new-sidebar/frontend-stg cherry-pick -x <commits da task>
```

Levar uma correção da original para a `-stg`:

```bash
# se a -stg foi criada por merge
git -C worktrees/feat-new-sidebar/frontend-stg merge feat/new-sidebar

# se foi criada por cherry-pick
git -C worktrees/feat-new-sidebar/frontend-stg cherry-pick -x <commits novos>
```

Publicar as duas:

```bash
git -C worktrees/feat-new-sidebar/frontend push -u origin feat/new-sidebar
git -C worktrees/feat-new-sidebar/frontend-stg push -u origin feat/new-sidebar-stg
```

Ver e remover:

```bash
git -C repositories/frontend worktree list
git -C repositories/frontend worktree remove "$PWD/worktrees/feat-new-sidebar/frontend-stg"
git -C repositories/frontend worktree remove "$PWD/worktrees/feat-new-sidebar/frontend"
```

Nunca apagar o diretório na mão. Se acontecer, `git worktree prune` limpa o que sobrou.

## Deixar isso automático

O agente erra menos quando chama um comando pronto em vez de montar o git na mão. Vale ter uma ferramenta para cada passo:

- **criar a task:** worktree, branch e arquivos ignorados;
- **sincronizar a `-stg`:** cria ou atualiza, escolhe entre merge e cherry-pick e para se houver conflito;
- **remover a task:** recusa se houver algo sem commit.

E uma trava, porque regra escrita o agente pode esquecer. Um hook antes de cada comando recusa:

- commit novo em `*-stg`, `staging` ou `master`, menos ao concluir um merge ou cherry-pick;
- push direto para `staging` ou `master`;
- `push --force`.

Em worktree, `.git` é um arquivo, não um diretório. Para saber se há merge em andamento, perguntar ao git: `git rev-parse --git-path MERGE_HEAD`.

O hook é só uma rede de segurança. A garantia de verdade é a proteção de branch no servidor do git.

## Cuidados

- **Arquivos ignorados não vêm junto.** O worktree novo nasce sem `.env`, sem `node_modules` e sem código gerado. É preciso copiar do clone ou instalar de novo.
- **`node_modules` pode ir por hardlink** (`cp -al`), que é rápido e quase não ocupa disco. Se o lockfile for diferente do clone, rodar o install de verdade. Isso vale também para a `-stg`.
- **`.env` sempre por cópia.** Com hardlink, editar em um lugar pode mudar no outro.
- **Banco local é um só.** Ele sobe a partir do clone, e as tasks só se conectam. Duas tasks com migrations diferentes não rodam ao mesmo tempo.
- **Nomes que colidem.** `feat/a-b` e `feat/a/b` dão no mesmo diretório. Conferir a branch antes de reaproveitar um diretório.
- **Remover só depois de testar e aprovar.** O merge em staging não encerra a task, porque o teste vem depois dele. Em feature grande, esperar também o segundo PR.
- **Antes de remover um worktree,** conferir se não ficou nada sem commit ou sem push.

## Regras para o agente

- Trabalhar só dentro do diretório da task, nunca no clone.
- Criar a branch a partir da `master`, salvo se eu pedir outra base.
- Commitar só na branch original. A `-stg` só recebe.
- PR sempre da `-stg` para `staging`. Quem aprova os PRs e leva para a `master` sou eu.
- Nunca fazer push direto em `staging` ou `master`, nem `push --force`.

## Conclusão

Esse é o fluxo de trabalho que funciona para mim hoje. Talvez não seja o melhor, e provavelmente tem falhas que eu ainda vou descobrir. Por enquanto, meus agentes conseguem trabalhar bem assim. Com o tempo, ele deve passar por ajustes, seja ao encontrar uma falha, seja ao conhecer outros fluxos de trabalho.
