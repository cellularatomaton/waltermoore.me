## Universal Site Tag

Several of Epsilon's lines of business each had their own tracking pixel, so a retailer working with several could need several. Universal Site Tag replaced them with a single script tag.

![Before, each line of business had its own pixel on the retailer's site. After, one script tag on the site serves every line of business and does the mapping itself.](img/one-tag.webp)
*Concept diagram: several pixels become one tag.*

Because it was a script and not a pixel, it could capture more parameters and more of the page's context. It could also do common mapping and transformation itself, so an integration no longer had to wait on the client's tag manager or code.

I led its engineering through go-to-market. When a peer organization wanted a stricter design, I walked its product managers through real customer events and configurations, showing it would block about 25% of a planned migration that included major national retailers. They adopted my design.

## Ad Server API

I owned the architecture, delivery and global rollout of the ad server API: Java services and JavaScript client components on hundreds to thousands of bare-metal servers. The site visit and conversion endpoints regularly took 100 million events a day or more.

The API fed the company's Greenplum data warehouse. In 2018 Conversant said its data platform [captured over 200 billion events a day](https://blogs.vmware.com/tanzu/conversant-processes-200-billion-events-per-day-with-pivotal-greenplum-2/).

## The team

I led 10 to 15 engineers for a division with about $1 billion in revenue. I set the coding standards, review practices and QA gates, and built the team's OpenAPI documentation server.
