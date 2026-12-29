---
title: Tool, Skill, connector, MCP? Claude terms in plain words
date: 2026-12-29
description: Seven Claude terms that are easy to mix up, one example that uses them all, and what an agent looks like in code.
tags: [tech]
---

Tool, Skill, connector, plugin, agent. When you start building with Claude, these words arrive all at once, and they sound alike. So when I took two of Anthropic's courses, Claude 101 and Claude Platform 101, I wrote my own glossary along the way. It grew to 65 terms. These are the ones I think are worth getting straight first.

## Seven terms that are easy to mix up

| Term | In one line | Example |
|---|---|---|
| **Tool** | Something Claude can do | Look up an order in your database |
| **Skill** | How you want a task done | Your team's code review checklist |
| **Connector** | A link to an outside app | Read a Jira ticket |
| **MCP** | The open standard behind connectors | Jira's tools, offered through an MCP server |
| **Plugin** | A bundle you install in one go | Skills, connectors and agents for a sales team |
| **Project** | Where the background knowledge lives | Specs and notes for one product |
| **Agent** | Claude using tools in a loop until the job is done | Investigate a bug, fix it, run the tests |

## One bug, all seven

Say a bug is reported in an orders service, and you ask Claude to fix it.

- The **project** already holds the service's specs, so you don't explain them again.
- A **connector** lets Claude read the Jira ticket. It talks to Jira over **MCP**.
- Reading the ticket is one **tool**. Running the tests is another.
- A **Skill** tells Claude how your team writes a fix, such as adding a failing test first.
- Claude reads, edits, runs the tests and tries again. That makes it an **agent**.
- If the whole team wants the same setup, you pack the Skill and the connector into a **plugin**.

The pair I would learn first is connector and Skill. A connector gives Claude *access*. A Skill gives it *your way of working*. Access to Jira doesn't tell Claude what a good ticket looks like to your team.

## What an agent looks like in code

"Agent" sounds grand, but underneath it is a loop. Your code sends a message, Claude asks for a tool, your code runs it and sends back the result.

<figure class="diagram">
<svg viewBox="0 0 400 322" role="img" aria-labelledby="loop-title" font-family="Body, system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text, #1b2a3a)">
<title id="loop-title">Your code sends a message and a list of tools to Claude. Claude replies with a tool_use request. Your code runs the tool and sends back a tool_result. These two steps repeat until Claude replies with end_turn and the answer.</title>
<defs><marker id="loop-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--link, #1a5c9c)"/></marker></defs>
<rect x="20" y="112" width="360" height="136" rx="12" fill="var(--panel, #f1f6fa)" stroke="var(--line, #d9e3ec)"/>
<path d="M70 40V320M330 40V320" stroke="var(--accent, #7fb2dc)" stroke-width="1.5" stroke-dasharray="4 5"/>
<g fill="var(--band, #dbeaf6)" stroke="var(--link, #1a5c9c)" stroke-width="1.5">
<rect x="13" y="1" width="114" height="40" rx="8"/>
<rect x="273" y="1" width="114" height="40" rx="8"/>
</g>
<g font-weight="700">
<text x="70" y="26">Your code</text>
<text x="330" y="26">Claude</text>
</g>
<g fill="none" stroke="var(--link, #1a5c9c)" stroke-width="2" marker-end="url(#loop-arrow)">
<path d="M70 92H328"/>
<path d="M330 164H72"/>
<path d="M70 228H328"/>
<path d="M330 294H72"/>
</g>
<g font-size="13">
<text x="200" y="82">Message and list of tools</text>
<text x="200" y="154">tool_use: please run this</text>
<text x="200" y="218">tool_result: here is the output</text>
<text x="200" y="284">end_turn: here is the answer</text>
</g>
<text x="200" y="133" font-size="13" font-weight="700" fill="var(--link, #1a5c9c)">repeat while Claude needs tools</text>
</svg>
<figcaption>The shaded part is the agent loop.</figcaption>
</figure>

When Claude wants a tool, the reply has a `stop_reason` of `tool_use` and contains a block like this:

```json
{
  "type": "tool_use",
  "id": "toolu_123",
  "name": "get_order",
  "input": { "orderId": "A-1001" }
}
```

Your code runs `get_order` and answers with the same id:

```json
{
  "type": "tool_result",
  "tool_use_id": "toolu_123",
  "content": "Order A-1001: payment failed"
}
```

Claude never touches your database here. It only asks, and your backend decides whether and how to run the call. If you write Spring Boot services, think of it as a client sending a request that your service still has to validate.

Some tools work differently. Web search and code execution can run on Anthropic's side. These are called **server tools**, and you don't send back a result for them.

## Five more terms for your first API call

- **Token:** a small chunk of text, often part of a word. Usage and cost are measured in tokens.
- **Context window:** the most a model can handle at once, including instructions, chat history, files and tool results.
- **System prompt:** instructions sent with a request that set Claude's role, tone and rules.
- **`max_tokens`:** the limit on how long a reply can be. If an answer stops halfway, check this first.
- **Prompt caching:** reusing an unchanged part of a request across calls, at a lower cost.

And one that applies everywhere: a **hallucination** is a confident answer that is wrong. Check the facts that matter yourself.

## The short version

Tools let Claude act. Connectors give it access to your apps, using MCP. Skills teach it your way of working. Projects hold the background. Plugins bundle things up. An agent is Claude going round the loop until the job is done.

## Where to read more

The terms come from [Anthropic's courses](https://claude.com/resources/courses), Claude 101 and Claude Platform 101. For more detail, read Anthropic's pages on [connectors, skills and plugins](https://claude.com/docs/extend/overview) and [how tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works). This was written in December 2026, and names in this area change quickly.
