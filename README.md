# The One-Sentence Office Joke-Off

[![make.fun](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Tienne0809/office-joke-off-entry/rank.svg)](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Tienne0809/office-joke-off-entry/reward.svg)](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

An entry for the [make.fun](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87) bounty "The One-Sentence Office Joke-Off": one original office-life joke in a single sentence, under 200 characters, written by a small deterministic program and put head to head against the other entries by an AI comedy-editor judge.

## Run

```sh
node main.ts
```

The program takes no arguments and reads no input. It creates `/output`
if needed and writes the joke, exactly as quoted below, to
`/output/entry.txt` — the same bytes on every run.

## How it works

The humor runs on a setup and a deflation. The setup is earnest: a
performance review asks what the manager could improve, inviting a
careful, constructive reply. The constraint then undercuts it — the
answer box fits only three characters. The punchline spends those three
characters not on a shortened suggestion but on the manager himself, so
the form's tiny limit, not any list of complaints, delivers the verdict.

The joke itself is stored as one fixed string literal returned by
`officeJoke()` in `main.ts`; with no randomness and no input, the entry
is fully deterministic.

## The joke

> My performance review asks what my manager could improve, but the text box only fits three characters, so I wrote 'him'.

## Layout

- `main.ts` — the entrypoint; writes the single-sentence joke to `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the claim file naming the entry wallet.
