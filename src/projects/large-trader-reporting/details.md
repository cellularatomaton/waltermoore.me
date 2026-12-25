The Dodd-Frank Act brought new CFTC reporting requirements, so there was no earlier system to replace. Seven US subsidiaries of INTL FCStone had to comply: brokerages, proprietary trading, currency dealers and physical metals businesses, each on its own systems.

I reported to the COO and built one reporting platform for all of them myself, full stack.

![Brokerages, proprietary trading, currency dealers and physical metals businesses send their transactions to one platform, which maps them to FIXML and reports to the CFTC](img/reporting.webp)
*Concept diagram: seven subsidiaries, one platform.*

## Getting seven businesses on board

I met with each subsidiary individually, often onsite, to learn its systems. I integrated them through whatever each one could support: SDKs, messaging, web services or files. Then I mapped each business's reportable transactions into FIXML, using C#, RabbitMQ and MongoDB.

The hardest was the FCStone brokerage, a futures commission merchant, because it had the most varied and complex transaction types.

All seven adopted the platform in about 18 months.

## Also in this role

I built firm-wide liquidity routing, monitoring and reconciliation, delivered as shared APIs (FIX, FpML, JSON).
