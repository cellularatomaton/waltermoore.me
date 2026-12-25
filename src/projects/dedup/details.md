Microwave links carry market data faster than fiber, which is exactly why trading firms use them. The same exchange packets also traveled over fiber, so each one could arrive twice. At the far end, software kept the first copy of each packet and dropped the second.

![The exchange's packets travel by microwave and by fiber. At the destination the first copy of each packet goes on to the trading system and the later copy is dropped.](img/routes.webp)
*Concept diagram: two routes, one clean stream.*

I worked directly on the C code, adapting it to new exchanges and improving its latency and quality of service. The trading systems then got one complete stream, whichever route delivered each packet first.

It covered commodity and equity futures and options, using FPGA and Solarflare network cards, with OpenOnload to bypass the operating system's network stack.
