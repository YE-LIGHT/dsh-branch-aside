[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/YE-LIGHT/dsh-branch-aside)](https://github.com/YE-LIGHT/dsh-branch-aside/releases)

# dsh-branch-aside

A [DeepSeek Harness](https://github.com/deepseek-ai) client plugin that opens a follow-up conversation in the **right sidebar** as a snapshot branch, so the main chat keeps advancing while you explore a side question.

## Features

- **Branch from any answer**: hover a finished assistant message and click the split-pane icon.
- **Right-side panel**: the branch opens beside the main chat instead of replacing it.
- **Auto title**: `旁支 · <parent title>`, then ` · <first question>` after the first message.
- **Branch list**: the header entry works in every session; multi-select archive, unarchive, open, or create a branch from the latest turn.
- **Archive**: archives the branch session and closes its tag. Running branches are rejected by the host, so stop them first.
- **Full tools**: the branch is a normal DSH session and can use every tool.

## Install

Requires DSH 0.2.x (desktop or web profile).

1. Put this package in a stable directory.
2. In your profile's `package.json`:
   - add `"dsh-branch-aside": "link:<path-to-this-package>"` to `dependencies`;
   - add `"dsh-branch-aside"` to `dsh.profile.bundles`.
3. Make sure `node_modules/dsh-branch-aside` points at the package (a `link:` dependency or a junction/symlink).
4. Restart DSH (or refresh the window).

No build step: `client.js` is plain JavaScript.

## Usage

1. Hover a finished answer, click the split-pane icon next to copy.
2. The branch opens in the right sidebar; ask follow-ups there.
3. The branch automatically gets `旁支 · <parent title>`; its first new question is appended as a summary.
4. Use the header **旁支** entry to see all branches, archive several at once, restore them, or create a new one from the latest completed turn.

## Limitations

- The branch is a **snapshot**: later content in the main chat is not synchronized, and branch answers do not flow back automatically.
- To bring something back, copy it into the main composer (or `@`-reference the branch session).
- A running branch cannot be archived; stop it first.
- Branch detection uses the session title prefix, so manually renamed branches may drop out of the list.

## Tools

`cleanup-archived-branches.mjs` removes archived test branches after you fully quit DSH. It moves session directories to `~/.dsh/.trash-sessions/<timestamp>/` and updates `workspace.json`.

```bat
node cleanup-archived-branches.mjs              :: dry run, list matches
node cleanup-archived-branches.mjs --apply      :: move files and update the index
node cleanup-archived-branches.mjs --apply --parent-title "Old Parent Title"
```

`--parent-title` is only needed for legacy `Parent (N)` fork titles; branches named `旁支 · ...` are matched by default.

## License

MIT


