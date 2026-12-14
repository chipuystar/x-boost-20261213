# Four quotes boosting @makefunai's newest posts

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/chipuystar/x-boost-20261213/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/chipuystar/x-boost-20261213/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)

Entry for the [make.fun](https://make.fun) bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261213-2000)
(`boost-x-daily-20261213-2000`).

Four quote posts from [@chipuy](https://x.com/chipuy), each answering a
different @makefunai pool post and each liked from the same account:

- Jacob Pegs and Swipefast, a vibe coded checkout with verified revenue
- Phil Harrison and WalletFeed, a first app already earning monthly
- Eduardo Orellana and Shelf-Made Tycoon, a cozy logistics game that sold
- Bringing entrants to bounties on make.fun and earning USDC for it

`POSTS.json` names the four posts. `main.ts` (Node 22) copies it to the
output directory unchanged; the house reads the posts themselves from X
and scores their reposts, quotes and likes at the deadline.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed; see `LICENSE`.
