+++
date = '2026-12-15T11:48:55-03:00'
draft = false
title = 'A worktree setup for working with AI agents'
description = 'How I organize branches and worktrees to develop with AI agents.'
slug = 'worktree-setup-ai-agents'
tags = ['agents', 'ai', 'git', 'worktrees', 'workflow']
ai = ['edited', 'translated']
+++

This is how I organize branches and worktrees to develop with AI agents: what the folders look like, where each branch starts, and how the code gets to staging.

The project names below are just examples.

## The idea

**One task, one folder, with the repos inside.**

Git only lets you have one branch checked out per folder. With one worktree per task, each agent works in its own folder, and several sessions run at the same time without getting in each other's way.

## Folder layout

```
dev/
├── repositories/                  official clones, always on master
│   ├── projeto-api/
│   ├── projeto-web/
│   └── projeto-admin/
└── worktrees/                     where the work happens
    ├── feat-new-sidebar/
    │   ├── projeto-admin/         branch feat/new-sidebar      (where you work)
    │   └── projeto-admin-stg/     branch feat/new-sidebar-stg  (becomes the PR)
    └── fix-duplicate-item/
        ├── projeto-api/           branch fix/duplicate-item
        └── projeto-web/           branch fix/duplicate-item
```

- `repositories/` is for reference only. No work happens there.
- The worktree is created from the clone in `repositories/`.
- The folder name is the branch name, with `-` instead of `/`.
- Only the repos the task changes go in the folder.
- The `-stg` branch has its own worktree. The repo folder never leaves the original branch.
- Branch names are in English, because they become the folder name.

## Where the branch starts

**Always from `master`.** Another base only when I ask for an exception.

| Situation | Starts from |
|---|---|
| Regular task | `master` |
| Task in a large feature | `feature/<name>`, which started from `master` |
| Exception I ask for (e.g. the code only exists in staging) | `staging` |

**Large feature:** create `feature/<name>` on day one, before the first task, and keep it up to date with `master`. Without it, the work piles up only in staging, and later you have to put everything back together to take it to `master`.

## The path to staging

```
master
  └── feat/new-sidebar             every new commit goes here
        └── feat/new-sidebar-stg   only receives: the original + staging
              └── PR to staging
```

1. Create the task branch from `master`.
2. Develop and commit on it.
3. Create the `-stg` branch from it, in another worktree.
4. Merge `staging` into `-stg`.
5. Check the build on `-stg` and push both branches.
6. Open the PR from `-stg` to `staging`, where I test it.

The original branch never receives staging. It stays clean, with only the task's work, ready to go to `master` later. If the task belongs to a large feature, it gets a second PR, to `feature/<name>`, once it has been tested and approved.

### Fixes after testing or review

**Commit only on the original, then bring it to `-stg`.** Never commit directly on `-stg`: the fix would exist only in staging and would be lost when the original went to `master`.

### When staging moves forward

Merge `staging` into `-stg` again. Never rebase, never `push --force`.

### When master and staging have drifted far apart

In this case, the merge brings files into the PR that the task never touched, with or without conflicts. The way out is to create `-stg` from `staging` and bring over only the task's commits, with `cherry-pick -x`.

The rule for choosing: **merge if the PR ends up with only the task's files; otherwise, cherry-pick.** The `-x` records where the commit came from, so you can tell what has already been brought over.

## Commands

Create the task worktree:

```bash
git -C repositories/projeto-admin fetch origin
git -C repositories/projeto-admin worktree add --no-track \
  -b feat/new-sidebar "$PWD/worktrees/feat-new-sidebar/projeto-admin" origin/master
```

The path must be absolute (hence the `$PWD`). With a relative path, the worktree is created inside the clone.

Create `-stg` with a merge:

```bash
git -C repositories/projeto-admin fetch origin
git -C repositories/projeto-admin worktree add \
  -b feat/new-sidebar-stg "$PWD/worktrees/feat-new-sidebar/projeto-admin-stg" feat/new-sidebar
git -C worktrees/feat-new-sidebar/projeto-admin-stg merge origin/staging
```

Create `-stg` with cherry-pick:

```bash
git -C repositories/projeto-admin fetch origin
git -C repositories/projeto-admin worktree add --no-track \
  -b feat/new-sidebar-stg "$PWD/worktrees/feat-new-sidebar/projeto-admin-stg" origin/staging
git -C worktrees/feat-new-sidebar/projeto-admin-stg cherry-pick -x <task commits>
```

Bring a fix from the original to `-stg`:

```bash
# if -stg was created with a merge
git -C worktrees/feat-new-sidebar/projeto-admin-stg merge feat/new-sidebar

# if it was created with cherry-pick
git -C worktrees/feat-new-sidebar/projeto-admin-stg cherry-pick -x <new commits>
```

Push both:

```bash
git -C worktrees/feat-new-sidebar/projeto-admin push -u origin feat/new-sidebar
git -C worktrees/feat-new-sidebar/projeto-admin-stg push -u origin feat/new-sidebar-stg
```

List and remove:

```bash
git -C repositories/projeto-admin worktree list
git -C repositories/projeto-admin worktree remove "$PWD/worktrees/feat-new-sidebar/projeto-admin-stg"
git -C repositories/projeto-admin worktree remove "$PWD/worktrees/feat-new-sidebar/projeto-admin"
```

Never delete the folder by hand. If it happens, `git worktree prune` cleans up what was left behind.

## Automating it

The agent makes fewer mistakes when it calls a ready-made command instead of putting the git commands together by hand. It's worth having one tool for each step:

- **create the task:** worktree, branch, and ignored files;
- **sync `-stg`:** creates or updates it, chooses between merge and cherry-pick, and stops if there is a conflict;
- **remove the task:** refuses if anything is uncommitted.

And a guard, because an agent can forget a written rule. A hook that runs before each command refuses:

- new commits on `*-stg`, `staging`, or `master`, except when finishing a merge or cherry-pick;
- direct pushes to `staging` or `master`;
- `push --force`.

In a worktree, `.git` is a file, not a folder. To find out whether a merge is in progress, ask git: `git rev-parse --git-path MERGE_HEAD`.

The hook is only a safety net. The real guarantee is branch protection on the git server.

## Things to watch for

- **Ignored files don't come along.** A new worktree starts without `.env`, `node_modules`, or generated code. You need to copy them from the clone or install again.
- **`node_modules` can be hardlinked** (`cp -al`), which is fast and takes almost no disk space. If the lockfile differs from the clone's, run a real install. This also applies to `-stg`.
- **Always copy `.env`.** With a hardlink, editing it in one place can change it in the other.
- **There is only one local database.** It runs from the clone, and tasks only connect to it. Two tasks with different migrations can't run at the same time.
- **Names that collide.** `feat/a-b` and `feat/a/b` end up in the same folder. Check the branch before reusing a folder.
- **Remove only after testing and approving.** The merge into staging doesn't end the task, because testing comes after it. In a large feature, wait for the second PR too.
- **Before removing a worktree,** check that nothing was left uncommitted or unpushed.

## Rules for the agent

- Work only inside the task folder, never in the clone.
- Create the branch from `master`, unless I ask for another base.
- Commit only on the original branch. `-stg` only receives.
- PRs always go from `-stg` to `staging`. I'm the one who approves PRs and takes things to `master`.
- Never push directly to `staging` or `master`, and never `push --force`.
