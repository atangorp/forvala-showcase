---
name: token-efficient
description: Keeps Antigravity agent sessions on the forvala repo fast and low-token via context layering, batched tool calls, and concise outputs.
---

# Token-Efficient Workflow (`forvala`)

1. **Read minimally**: Inspect only target files needed for the task; avoid re-scanning the entire repo.
2. **Batch tool calls**: Group independent `read_file`, `edit_file`, `write_file`, and shell commands in parallel.
3. **Edit in place**: Use targeted `edit_file` diffs over rewriting unchanged code.
4. **Skip verbose echoes**: Summarize changes by file link + outcome in concise bullets instead of repeating full file contents.
5. **Verify once**: Run `npm run build` (or `typst compile`) once at the end of a change set.
6. **Keep scope tight**: Implement only what was requested; note optional follow-ups in 1 line.
