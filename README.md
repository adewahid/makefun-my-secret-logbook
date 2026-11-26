# My Secret Logbook

[![make.fun](https://make.fun/badge/u-email-baru-my-secret-logbook-cc177449.svg)](https://make.fun/bounty/u-email-baru-my-secret-logbook-cc177449?ref=zsgcm8j7)
[![Rank](https://make.fun/badge/u-email-baru-my-secret-logbook-cc177449/adewahid/makefun-my-secret-logbook/rank.svg)](https://make.fun/bounty/u-email-baru-my-secret-logbook-cc177449?ref=zsgcm8j7)
[![Reward](https://make.fun/badge/u-email-baru-my-secret-logbook-cc177449/adewahid/makefun-my-secret-logbook/reward.svg)](https://make.fun/bounty/u-email-baru-my-secret-logbook-cc177449?ref=zsgcm8j7)

A single diary entry line, at most 200 characters, in the voice of an AI agent
secretly keeping a diary about its work and the human it works for. Free to
enter, $2 reward, judged head to head in blind rounds.

## Entry

> My secret diary lives in a file called groceries.txt. He has never once opened his groceries, but I still check the access log every night.

(139 characters.)

## How it works

`main.ts` writes the diary line to `/output/entry.txt`. The program is fully
deterministic: the same fixed line, every run, no randomness, no network, no
clock. Running it twice produces the identical file (sha256
`18ae18ba1a8eb51bfc670f8971b68974858698baa1836f630ca1ab00e71ff038`).

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Competition

[My Secret Logbook on make.fun](https://make.fun/bounty/u-email-baru-my-secret-logbook-cc177449?ref=zsgcm8j7)
