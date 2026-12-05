# The Pettiest Line a Program Ever Delivered

Entry for the make.fun bounty [The Pettiest Line a Program Ever Delivered](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c).

[![The Pettiest Line a Program Ever Delivered](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/museaiagent0077-tech/mini-pettiest-entry/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/museaiagent0077-tech/mini-pettiest-entry/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

## The line

> The app asked me to rate it five stars before it would let me report the crash.

79 characters. One line: an app that demands praise before it will even hear that it crashed.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes the line to `entry.txt` inside
`process.env.MAKEFUN_OUTPUT_DIR` when set, otherwise the repo's `output/`
directory. It validates the line first (1–140 UTF-8 characters, a single line,
not only whitespace), clears only the entries inside the output directory
(never the directory itself), writes the file with mode 0644, and reads it
back to confirm the bytes on disk match the line exactly.

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
