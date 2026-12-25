Nuvatek was built around a trading system bought at auction when another trading firm was liquidated. I reverse engineered it, and the company grew from there.

We partnered with a proprietary trading firm that funded the system, and ran it in the S&P and Treasury futures markets. I was Chief Architect and lead developer, working in Java, Python and C++ across distributed data centers, with RabbitMQ connecting the separate systems.

![The acquired trading system was reverse engineered, then run in S&P and Treasury futures. Strategy Lab was built on top of it, and later ran on cryptocurrency markets.](img/lineage.webp)
*Concept diagram: what grew out of the acquired system.*

## What I built on it

- [Strategy Lab](/projects/strategy-lab/), a graphical language for assembling trading systems, which I built entirely by myself on top of this infrastructure.
- [Packet deduplication](/projects/dedup/) for market data sent over microwave links, where I adapted the C code to new exchanges.
- A cross-exchange cryptocurrency trading system.
- A [prototype GPU mining system](/projects/gpu-mining/) that used spare energy capacity in the data centers.
