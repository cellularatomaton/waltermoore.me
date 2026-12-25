![Strategy Lab: From Big Data To Big Ideas](img/strategy-lab-title.webp)

Strategy Lab was a graphical language for building trading systems. Instead of writing a strategy from scratch, a trader or developer assembled it from small components on a canvas and connected them.

I built it entirely by myself, on top of [Nuvatek's trading system](/projects/artemis/). The system was later extended to cryptocurrency markets, which is where Strategy Lab was proven.

## How it worked

- **Components** were written in C++, in Python, or as a mix, with Python extending a C++ base. The fast parts could stay in C++ while the logic stayed easy to change.
- **Connections** were typed, so only compatible components could be joined.
- **Strategies** were saved as JSON, so they could be shared, copied and deployed.
- **Each running instance** had its own Python console for inspecting and adjusting it live.

The editor was built with AngularJS, Node.js, Express and MongoDB. RabbitMQ carried messages between the editor and the trading systems, and the backend ran in Docker.

## A tour

![A strategy graph in the Strategy Lab editor](img/sl-graph-editor.png)
*Flow-based strategy development: a strategy is a set of connected components, a graph.*

![The Strategies list](img/sl-strategies.png)
*Saved strategies, including FairValueTrader, Spreader, Market Data Test, Stopwatch and Echo Tree.*

![An empty graph surface with the component library](img/sl-clean-slate.png)
*A clean slate: drag and drop components from the library onto the graph surface, zoom in and out, toggle the library panel, import, export and save.*

![A graph with its JSON definition alongside](img/sl-json-export.png)
*Import or export a graph as a plain-text JSON object. Connections are dragged between component ports, and port and connection colors indicate the message type.*

![Market data logging graph](img/sl-market-data-logging.png)
*A market data logging example, with a profiling component for inline sampling.*

![Selecting a component and its port groups](img/sl-port-groups.png)
*Port groups allow user-defined filtering, for example by symbol.*

![Registering a runtime instance](img/sl-instance-registration.png)
*Registering a Strategy Lab runtime instance: instance parameters, panel toggles and save.*

![The per-instance Python console](img/sl-python-console.png)
*Each instance has its own Python console and set of parameters. The fully interactive console gives command-line control of the sandboxed runtime.*

![The instrument selector](img/sl-instrument-selector.png)
*Search for instruments and add them to the selected instance.*

![Book depth for a selected instrument](img/sl-book-depth.png)
*Select an instance instrument to populate its book depth.*
