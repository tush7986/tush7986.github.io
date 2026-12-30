---
title: "Claude Code in Action: from single prompts to longer runs"
date: 2026-12-30
description: What I took from Anthropic's Claude Code in Action course, including where each rule belongs, a hook that won't let Claude stop on failing tests, and what to check afterwards.
tags: [tech]
draft: true
---

After [sorting out the vocabulary](/posts/claude-terms-in-plain-words/), I took one more of Anthropic's courses: [Claude Code in Action](https://academy.claude.com/courses/claude-code-in-action). It is for people who already give Claude Code single prompts and want to hand it longer work. I finished it, [earned the badge](https://academy.claude.com/badges/cfb84109-eba1-4ba4-b919-33be96ff10e8), and turned my notes into a cheat sheet.

If I had to keep one line from it, it would be this: **the less you watched, the more you check.**

## Steer before it drifts

These are the controls I noted for a long session:

| Use | To |
|---|---|
| **Plan mode** | Review the approach before any edits |
| **`/compact Focus on X`** | Free up context but keep what matters |
| **Esc twice**, on an empty prompt | Rewind the code, the chat or both |
| **`/goal all tests pass`** | Keep Claude working until its output shows the goal is met |
| **`/loop`** | Repeat a prompt, such as checking a CI run |
| **Worktrees** | Run parallel sessions without file conflicts |

A goal needs an end you can measure. A separate model checks it after each turn, but it only reads the conversation and doesn't run anything itself. So "`npm test` exits 0" is a better goal than "the code is clean".

## Choose how much runs without asking

| Mode | What runs without asking |
|---|---|
| **Manual** | Reads only |
| **Accept edits** | Reads, edits and common file commands |
| **Plan** | Reads. It proposes changes and edits nothing |
| **Auto** | Most actions, after a safety check |
| **Don't ask** | Tools you approved in advance. The rest is denied |
| **Bypass** | Nearly everything. Only for an isolated container or VM |

Shift+Tab switches between the everyday modes.

The catch is in auto mode. It checks whether an action is *dangerous*, not whether the code is *correct*, and it can allow a push to your default branch. On this blog, a push to `main` publishes the site, so that matters.

## Put each rule in the right place

| Where | For |
|---|---|
| **CLAUDE.md** | Conventions that always apply |
| **Skill** | A procedure you have typed twice |
| **Hook** | Rules Claude must not skip |
| **Plugin** | Sharing the whole setup with a team |

CLAUDE.md is guidance. Claude reads it, but nothing enforces it. Short, specific lines work best, and it helps to say what to use instead of only what to avoid:

```markdown
- Use constructor injection, not @Autowired fields.
- Run ./mvnw test before you say a change is done.
```

That second line is still a request. If it must happen every time, it belongs in a hook.

## A hook that won't accept failing tests

A hook is a command that Claude Code runs at a fixed point. `PreToolUse` runs before an action and can block it. `PostToolUse` runs after one, which suits formatting. `Stop` runs when Claude is about to finish.

This `Stop` hook goes in `.claude/settings.json`:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "npm test >&2 || exit 2"
          }
        ]
      }
    ]
  }
}
```

For a Spring Boot service, the command would be `./mvnw test >&2 || exit 2`.

<figure class="diagram">
<svg viewBox="0 0 400 330" role="img" aria-labelledby="stop-title" font-family="Body, system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text, #1b2a3a)">
<title id="stop-title">Claude works on the task. When it tries to finish, the Stop hook runs the tests. If they fail, the hook exits with code 2 and Claude goes back to work with the test output. If they pass, the hook exits with code 0 and Claude stops.</title>
<defs><marker id="stop-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--link, #1a5c9c)"/></marker></defs>
<g fill="var(--band, #dbeaf6)" stroke="var(--link, #1a5c9c)" stroke-width="1.5">
<rect x="20" y="1" width="200" height="54" rx="8"/>
<rect x="20" y="275" width="200" height="54" rx="8"/>
</g>
<rect x="20" y="138" width="200" height="54" rx="8" fill="var(--panel, #f1f6fa)" stroke="var(--accent, #7fb2dc)" stroke-width="1.5"/>
<g fill="none" stroke="var(--link, #1a5c9c)" stroke-width="2" marker-end="url(#stop-arrow)">
<path d="M120 55V136"/>
<path d="M120 192V273"/>
<path d="M220 165H280V28H222"/>
</g>
<g font-weight="700">
<text x="120" y="33">Claude works</text>
<text x="120" y="170">Stop hook runs the tests</text>
<text x="120" y="307">Claude stops</text>
</g>
<g font-size="13" text-anchor="start">
<text x="132" y="100">tries to finish</text>
<text x="132" y="237">pass: exit 0</text>
<text x="292" y="92">fail: exit 2,</text>
<text x="292" y="110">with the output</text>
</g>
</svg>
<figcaption>Claude can't finish the turn just by saying that the tests passed.</figcaption>
</figure>

Two details are easy to miss:

- **Exit code 2 blocks. Exit code 1 doesn't.** With 1, Claude Code carries on as if nothing were wrong. That is why the command ends in `|| exit 2`. The `>&2` sends the test output to where Claude can read it.
- **It won't loop forever.** After eight blocks in a row with no tool call from Claude in between, Claude Code lets the turn end with a warning. So a finished turn is strong evidence, not proof.

The hook runs each time Claude finishes a turn, so a quick test suite suits it best.

## Let it run without you

| Need | Use |
|---|---|
| A recurring job with nothing to host | `/schedule`, which runs in the cloud, hourly at most |
| A step in your own pipeline | `claude -p "..."` |
| Claude working inside GitHub Actions | `/install-github-app` |
| Automatic pull request reviews | Code Review, on Team and Enterprise plans |

In a pipeline, a review step could look like this:

```bash
git diff origin/main | claude --bare \
  -p "Review this diff for bugs" \
  --max-turns 5 \
  --output-format json
```

`--bare` skips local extras such as hooks, skills and CLAUDE.md, so the run doesn't depend on the machine. It needs an API key. `--max-turns` caps the run, and the JSON gives your script something to check. If a run needs tools, grant only those.

## Then check the work

This is the list I would keep beside me after a long run:

1. Run `/code-review`, then read `git diff` yourself. Don't start from Claude's summary.
2. Look for changed files that weren't in the plan.
3. Look for weakened tests. A deleted assertion also turns a build green.
4. For pipeline runs, check the exit code and the JSON result.
5. Ask a fresh session for a second review.

Be just as careful with other people's plugins. Read their hooks, agents and MCP servers before installing, because they run with your privileges.

## The short version

Agree on the plan first. Put guidance in CLAUDE.md and hard rules in hooks. Give Claude more freedom only where something else checks the result. Then read the diff.

## Where to read more

The ideas come from [Claude Code in Action](https://academy.claude.com/courses/claude-code-in-action), which has nine lessons and takes about an hour. For the details, read the Claude Code docs on [permission modes](https://code.claude.com/docs/en/permission-modes), [hooks](https://code.claude.com/docs/en/hooks-guide), [goals](https://code.claude.com/docs/en/goal) and [running it from scripts](https://code.claude.com/docs/en/headless). This was written in December 2026, and Claude Code changes quickly.
