+++
date = '2026-12-21T17:15:00-03:00'
draft = false
title = 'What I use to develop in the era of coding with AI agents'
description = 'The tools I use day to day in my workflow for developing with AI agents.'
slug = 'what-i-use-to-develop-with-ai-agents'
tags = ['agents', 'ai', 'tools', 'setup', 'terminal', 'workflow']
ai = ['written', 'translated']
images = ['images/setup-terminal.png']
+++

Here are the tools I use day to day in my workflow for developing with AI agents.

With agents writing much of the code from the terminal, the role of almost every tool has shifted: some took center stage, others were simplified, and a few only show up when they are actually needed.

![Ghostty running Neovim, Antigravity, and Lazygit side by side](/images/setup-terminal.png)

## Ghostty

[Ghostty](https://ghostty.org) is my main terminal and where I spend most of my day. It is where the AI agents, Neovim, Lazygit, and everyday commands run.

I use it with the Solarized Osaka theme, JetBrainsMono Nerd Font, and a bit of transparency. I used to pair the terminal with multiplexers (I tried both tmux and Zellij), but I simplified the workflow and now stick to Ghostty's native tabs and splits. I also keep small day-to-day tweaks configured, like copy on select and mapping `Ctrl+V` so I can paste images directly into terminal agents.

## Fish

[Fish](https://fishshell.com) is my default shell inside Ghostty. I chose it because it ships out of the box with things that take effort to set up in other shells, like smart history-based autosuggestions, syntax highlighting as I type, and a cleaner syntax for aliases and functions.

I use the [Tide](https://github.com/IlanCosman/tide) prompt (installed via [Fisher](https://github.com/jorgebucaran/fisher)) with the Solarized Osaka palette to keep the look consistent with the rest of the terminal, along with a few everyday aliases — such as replacing `ls` with `eza` for icons and Git status.

## Neovim

In a workflow with AI agents, [Neovim](https://neovim.io) stopped being where I type everything from scratch and became mainly where I **navigate the project**, **read code**, and **review what changed**.

For a while I used LazyVim, but it ended up feeling heavy and full of layers I didn't really understand. I started over from scratch on Neovim 0.12+ using the native plugin manager (`vim.pack`), adding only what I actually use: Telescope for finding files and text, Treesitter, native LSP with Mason, `blink.cmp` for autocomplete, `conform.nvim` for formatting according to each project's formatter, `which-key` to remember keybindings, and a set focused on Git review (`mini.diff`, `codediff.nvim`, and Lazygit integration). It turned out light, fast, and easy to maintain.

## Claude Code

[Claude Code](https://code.claude.com) is my main AI agent in the terminal. I use it for almost everything in development: exploring code, planning changes, implementing features, investigating bugs, and automating setup tweaks.

Day to day I usually run several sessions in parallel — typically one per task, each in its own [worktree]({{< relref "setup-worktrees-agentes-ia" >}}) — integrated with MCPs and `ai-memory` to keep context across sessions.

## ai-memory

[ai-memory](https://github.com/akitaonrails/ai-memory) is what I use to give AI agents long-term memory. It runs through hooks and MCP, capturing session history and compiling decisions, rules, and notes into a local Markdown wiki.

That way, I don't have to keep re-explaining context, past decisions, or already-solved problems every time I open a new session or switch agents. In practice, the draft for this post was filled in based on what was already recorded in it.

## Antigravity

[Antigravity](https://antigravity.google) fits into the workflow through its CLI (`agy`) as another AI agent option in the terminal. Having it available in the same environment lets me switch agents and models (Gemini) without leaving the terminal while keeping integrations like MCPs.

## OpenCode

[OpenCode](https://opencode.ai) is simply another open-source terminal agent option that I like to keep installed in case I want to use it or try something different.

## Lazygit

[Lazygit](https://github.com/jesseduffield/lazygit) is the terminal interface I use to keep track of Git. It handles staging, commits, switching branches, stashes, pushes, and pulls, though in practice I mostly use it to **check diffs** — commits, pushes, and pulls are usually handled by the AI agent itself.

I run it both directly in the terminal and inside a floating window in Neovim, which makes it quick to inspect what the agents changed.

## GitHub CLI (`gh`)

The [GitHub CLI](https://cli.github.com) (`gh`) is installed mainly so the AI agents can interact directly with GitHub from the terminal — creating repositories, opening PRs, checking issues, and inspecting workflows whenever I ask. Every now and then I use it myself for a quick check, but day to day it is mostly the agents running `gh`.

## ai-workspace

Beyond off-the-shelf tools, I maintain `ai-workspace`, a small local utility of my own to automate the repetitive parts of my workflow with AI agents. It exists for two reasons: to keep agents from having to assemble long commands by hand (where mistakes happen more often) and to turn important rules into real guards instead of relying only on written instructions.

In practice, it exposes the same core in two ways: a CLI for when I want to run something quickly, and an MCP server (along with hooks) so the agents themselves can call it as tools. With no local database or stored state, it handles the [worktree]({{< relref "setup-worktrees-agentes-ia" >}}) lifecycle on demand (creating, syncing, and removing tasks with Git safeguards) and brings task and code review context directly to the agents.

## Mise

[mise](https://mise.jdx.dev) centralizes version management for languages and CLI tools in one place (Go, Node, Rust, Python, Neovim, Lazygit, `tree-sitter`, `btop`, among others).

Since I use Ubuntu 26.04 LTS, `apt` pins packages to the versions tested for that release — and several tools I use have already shipped much newer versions. With `mise`, I can keep those tools up to date and also manage different language versions when working across projects that require specific ones.

Instead of scattering multiple version managers across the machine or installing binaries by hand, everything is declared in a single `config.toml`, which makes updating everything at once and replicating the environment on another machine straightforward.

## Btop

[btop](https://github.com/aristocratos/btop) is the resource monitor I use right in the terminal. I like it because it is lightweight, opens fast, and gives a clear view of CPU, memory, disk, and processes whenever I need to check what's going on without leaving the terminal.

## Beekeeper Studio

[Beekeeper Studio](https://www.beekeeperstudio.io) is the visual database client I use (mostly for PostgreSQL).

It is not something I keep open all the time — I open it on demand when I need to inspect tables, check data, or run SQL queries manually, especially in situations where I prefer running queries myself instead of delegating them to an agent.

## Bruno

[Bruno](https://www.usebruno.com) is the API client I use on demand to test endpoints and organize requests, as a lighter, offline-first alternative to Postman and Insomnia.

It also makes it easy to import OpenAPI/Swagger specs, and since it stores collections as plain files on disk, it works well with Git and the rest of a text-file-based workflow.

## Inkdrop

[Inkdrop](https://www.inkdrop.app) is where I keep my Markdown notes: blog drafts, setup documentation, technical notes, and ideas (after having tried Obsidian and Joplin).

Beyond general notes, it has also become part of my day-to-day development workflow — mainly because of its MCP integration, which lets agents read, search, fill in, and update notes alongside me (just like when putting this post together). Since that setup deserves its own post, I plan to cover how I organize it later.

## VS Code

[VS Code](https://code.visualstudio.com) used to be my main editor, but today it barely shows up in my routine. With agents running in the terminal and Neovim handling code reading and review, I rarely need to open a full IDE.

Even so, it stays installed for specific situations where a visual interface is still more practical — mostly for step-by-step debugging with breakpoints (such as Go projects using Delve) or when I need a more specific graphical feature.

## Conclusion

This is the set of tools that works for me today. The trend in my setup over the past few months has been simplification: keeping the terminal, the agents, and a lightweight editor for reading and review at the center, while leaving everything else on demand for when it actually makes sense to open.

The configs for the terminal tools (Ghostty, Fish, Neovim, and mise) are in my [dotfiles](https://github.com/burno-lima/dotfiles) repository.
