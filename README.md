[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/2091608355-hub/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/2091608355-hub/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

# World News — 6 December 2026

One image that sums up the day's world news: six stories on a single
1024×1024 newspaper page.

The six stories: five tankers on fire in the Strait of Hormuz; eight
hostages killed in the attack on the Reko Diq mine in Pakistan; Israel
says it killed the Hamas military chief in Gaza; twelve killed in
Russian strikes on Ukraine, with the Kaniv dam hit; the first US
military firing-squad execution since 1961; and 26 killed in a tunnel
fire in Fujian, China.

## How it works

`main.ts` holds the six stories, lays them out as an SVG front page
(header, six numbered cards, source line), and renders it to
`entry.png` with sharp. It then checks the result: PNG header,
1024×1024, and under 1 MiB.

## Run it

```sh
npm install
npm start
```

That writes `entry.svg` and `entry.png` in this folder.
