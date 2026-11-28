# RxJS OSD — Operator Signature Diagrams

**A compact visual language for RxJS 7.8.2.**

![debounceTime Operator Signature Diagram](diagrams/debounceTime.svg)

An Operator Signature Diagram combines Cω stream notation with an operator's essential parameter, behavior cue, family and a one-sentence intention. It is the opening overview of a six-level operator documentation page, not a marble diagram or a substitute for a specification.

## Catalogue

**39 of 113 operator entries** documented in Sessions 01–03. The nine-session [roadmap](docs/roadmap.md) covers every public operator implementation entry in the tagged source directory, including deprecated aliases and legacy pipeable forms. Four internal helper files are excluded. Static creation functions outside that directory are not counted.

- [Session 01 — Fundamental operator patterns (15 diagrams)](docs/session-01.md)
- [Session 02 — Selection and sequence boundaries (14 diagrams)](docs/session-02.md)
- [Session 03 — Aggregation and completion (10 diagrams)](docs/session-03.md)
- [Visual standard and Cω notation](docs/standard.md)
- [Full roadmap and progress](docs/roadmap.md)
- [SVG diagrams](diagrams/)
- [Declarative metadata](data/)

## Generate and verify

Requires Node.js 18 or newer. No dependencies to install.

```sh
npm run generate
npm test
```

Each session contributes a JSON metadata file, from which standalone, GitHub-compatible SVG cards are generated. The generator is class-free and functional. The tests verify inventory and output consistency; behavioral accuracy is reviewed against the pinned source.

## Contributors

- **Hans Schenker** — concept, project owner, RxJS teaching direction.
- **ChatGPT (OpenAI, GPT-6.2)** — co-author and main contributor to the visual notation, operator metadata and diagram generator.

See [CONTRIBUTORS.md](CONTRIBUTORS.md) for attribution. This is an independent documentation project, not an official RxJS notation.
