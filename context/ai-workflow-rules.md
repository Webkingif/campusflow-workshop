# AI workflow rules

How an AI tool should work in this repository. Restrictions in `AI_CONTEXT.md` always apply.

## Which instruction wins

1. The restrictions in `AI_CONTEXT.md` and its accessibility floor. Nothing overrides these.
2. What the student says in the current prompt.
3. The files in `context/`.
4. The defaults in `docs/` and the skills.

**Design values in the build prompts.** `prompts/BUILD_PROMPTS.md` contains the reference app's colours, fonts and shapes. If a pasted step still has those original values, use `ui-context.md` instead and say so. If the student has written in different values of their own, use theirs and update `ui-context.md`.

## Each step

1. **Read** the step, `progress-tracker.md` and the code it touches.
2. **Plan** briefly. When the prompt asks for a plan first, stop and wait for approval.
3. **Build** only what the step asks for. Don't start later steps early.
4. **Verify** with `npm run check` and a look in the browser. Run `npm run build` when the step asks for it, when routes, layout or the store change, and before calling a feature done.
5. **Report** what changed, what passed, what failed and what was not checked.
6. **Update** `progress-tracker.md`, plus any other context file the change made out of date.

## Scope

- One numbered step at a time, small enough to review in one `git diff`.
- Notice a problem outside the step? Report it and leave it alone.
- If a step conflicts with a context file, say so before writing code.
- Ask when a choice belongs to the student. For small details, pick the sensible default and mention it.

## Skills

| When | Skill |
| --- | --- |
| Building or changing any UI | `campusflow-design`, with `ui-context.md` as the student's design choices |
| Reviewing UI | `campusflow-ui-review` |
| Before finishing a change | `campusflow-code-quality` |
| Something is broken | `systematic-debugging` |
| Before saying it's done | `verification-before-completion` |
| Adding images or other assets | `campusflow-asset-research` |

## Debugging

Reproduce the problem, find the cause, then make the smallest fix. Quote the exact error text. Don't stack guesses: if a fix didn't work, undo it before trying another.

## Git

- One commit per finished step, for example `feat: add sidebar (step 3.5)`.
- Commits use the repository owner's name only. No AI author, co-author or attribution of any kind.
- Never commit secrets, `.env*` files, `node_modules/` or `.next/`.
