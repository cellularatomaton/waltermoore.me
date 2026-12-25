## Why build it

Small operators struggle to compete with large multi-state companies, and the software made for regulated retail charges a premium. I think there's a gap for a platform that a small store can afford to start on and stay on as it grows.

Joynt's e-commerce, kiosks and digital signage have been in production with retailers since 2024, working alongside the point of sale a store already has. This platform adds Joynt's own point of sale, inventory tracking and CRM. It's in development, with a Minnesota launch coming up.

## Two decisions I'm proudest of

- **Pricing based on usage.** Joynt's current products bill a flat monthly fee. When this platform launches, a store will pay for what it uses, so a small one can grow into it.
- **Time travel.** The platform keeps earlier versions of its records instead of overwriting them. An operator or a regulator can see what the records said on a past date, not just what they say now.

## How it's built

I architected it as a multi-tenant system in TypeScript, NestJS and PostgreSQL, with Kafka events, on AWS. It also includes loyalty, messaging, analytics, state seed-to-sale tracking through Metrc, and a Treez integration for stores that keep their existing point of sale. Migration work syncs customer, inventory and order data in parallel so a store can stay open.

I own the product and review every change. The code is written by AI coding agents through Foundry.
