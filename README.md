# The GPS Has No Idea Where You Are

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/Devfina05/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/Devfina05/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

A make.fun bounty entry: a program that writes exactly one joke — a single
line of dialogue in the voice of a GPS unit speaking to a driver who is
completely lost — to `/output/entry.txt`.

## The joke

> In 200 metres, turn left onto a road I have just invented. Trust me, it goes somewhere wonderful.

## Run

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` (Node 22) writes the line deterministically: no network, no
randomness, no input. The output is 97 UTF-8 characters, one line.
