# Shorter links or stored links

Opened 28 December 2026. [State](implementation.md)

Outcome: **Copy link** works for every design, also one with a detailed outline or many cells moved by hand.

## Today

A link holds the whole design as text after `#d=`. Nothing is stored on a server. `toLink` in `app/design.js` refuses more than 8000 characters, and never links a design that uses a picture for the density. Colours are part of the link: one colour, the random set and the frame.

Measured on version `879b9fa`, in characters:

| Design | Now | Compressed |
| --- | --- | --- |
| [Butterfly on the owner's website](https://homesmartmesh.github.io/projects/voronoi/), 192 cells | 7558 | 2568 |
| Box with 200 cells, moved by hand | 4275 | 1578 |
| Box with 400 cells, moved by hand | 8483, refused | 3016 |
| Box with 1000 cells, moved by hand | 21111, refused | 7306 |

## Options

| | A. Compress the link | B. Store the design, the link holds a key |
| --- | --- | --- |
| Link | About a third of today | Always short, such as `#k=8fK2x` |
| Limit | Large designs still fail, and pictures stay out | Practically none, pictures included |
| Needs a server | No | Yes, a key-value store |
| Works in years | As long as the editor reads the format | Only as long as the store is kept |
| Privacy | The design is only in the link | Designs lie on a server. It needs a statement, and a way to delete |
| Abuse | Not possible | Anyone can write, so it needs limits on size and number |
| Upkeep | None | Quotas, clean-up and possible cost |
| Effort | Small | Larger, and a step away from "no backend" |

Free limits, read on 28 December 2026:

- [Firestore](https://firebase.google.com/docs/firestore/quotas), from Firebase, where the editor is hosted already: 1 GiB, 50,000 reads and 20,000 writes a day, 1 MiB for each document.
- [Cloudflare Workers KV](https://developers.cloudflare.com/kv/platform/pricing/): 1 GB, 100,000 reads and 1,000 writes a day.

The [architecture](../../../../specification/architecture.md#no-backend-and-no-login) says today that short links need a server, and to add one only if a simple gallery is clearly used.

## Do they compete?

Partly. Both make links shorter, and with B most people would no longer need A. But A stays useful beside B: for links without a server, and when the store is full or offline. What A adds that must be kept forever is one more link format.

Recommended: A now if larger designs should be shareable soon, because it is small and changes no rule. If stored links are planned soon anyway, skip A and do B directly. Links that start with `#d=` keep opening in every case.

## Decisions

| Decision | State |
| --- | --- |
| Compression is a good idea in itself | Said by the owner on 28 December 2026 |
| Compress first, or wait for stored links | Open, owner |
| A server for stored links | Open, owner. The limits in [AGENTS.md](../../../../AGENTS.md) ask for a reason the owner accepts |

## If A is chosen

Paths in `../voronoi`: `app/design.js` (`toLink`, `fromLink`), `app/main.js` (start, `hashchange`, Copy link).

- New form `#z=`: the same text, compressed with the browser's `CompressionStream('deflate-raw')`. Copy the shorter form. An older browser copies `#d=`.
- Opening becomes asynchronous: wait for the link before the first drawing, and ignore a slow result if a newer link arrived.
- Safari allows the clipboard only directly after the click, so pass a promise in a `ClipboardItem`.
- Nothing in a link is trusted: stop unpacking at a fixed size, then use `check` as now.

## Exit checks

- [ ] The butterfly link from today opens the same design.
- [ ] A box with 400 cells moved by hand can be shared, and gives the same SVG after opening.
- [ ] A broken or far too large link leads to the normal start, with a message.
- [ ] Tested in Chrome, Firefox, and Safari on an iPhone.
