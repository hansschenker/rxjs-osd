# Operator Signature Diagram (OSD) — visual standard

An OSD is a compact graphical representation of an RxJS operator's representative input/output stream types in Cω notation, essential parameter, computational behavior and intention. It is independent of any particular execution. An OSD complements, rather than replaces, a marble diagram or full behavioral specification.

## Layout

Use a single horizontal card, based on the debounceTime reference: family at the upper left; input type port(s) → operator name and essential parameter → output type port(s); a small behavior cue under the center; one intention sentence at the bottom. An optional control signal enters from above. Keep neutral stream ports, a subtle border and generous whitespace; the family accent is applied to the center and cue. Use a single self-contained SVG per operator, with title and description for accessibility.

## Cω teaching notation

- T* — Observable sequence of T values, with its lifecycle understood.
- T? — optional value (not an Observable).
- T × R — product/pair; T[] — array; (T[])* — stream of arrays.
- (T*)* — stream of streams; A | B — union; f : T → R — value function.
- C → (T* → R*) — configured unary stream transformation; configuration is written explicitly where practical.
- U* on an upper port is a control Observable, not an extra ordinary data input.

The star is a structural stream notation, not a guarantee of infinite length or one-to-one cardinality. The displayed signature is a representative teaching signature, not an exhaustive list of API overloads. Optional schedulers, indices, ObservableInput conversions, type guards and special cases belong in metadata notes/full specifications where applicable.

## Behavior family and cue

Families use our nine-family vocabulary: source construction and expansion; value transformation and selection; state and sequence analysis; stream organization; stream coordination; time control and measurement; lifetime and recovery; sharing and replay; observation and notification. A family classification is a primary teaching emphasis, not a claim that the operator has only one behavior.

Cues are symbolic: projection (f), selection (funnel), feedback (loop), completion (terminal marks), clock (timing), cancel (cross), switch (superseded route), fanout (shared subscribers), signals (N/E/C). Additional specialized cues can be added to the renderer in later sessions. Multiple data ports are supported; fanout of one shared Observable is a topology cue, not a tuple of outputs.

## Authoring and verification

Metadata is declarative, UTF-8 JSON; one file per session. The renderer is a pure JavaScript function, with no runtime dependency. Run `npm run generate` and `npm test`. The check verifies exact roadmap coverage, session membership, mandatory metadata, unique names, and deterministic SVG output. It does not prove RxJS semantics or perform browser screenshot comparisons; review source and rendered diagrams before publication.

Each note should clarify the most important omitted behavior (completion, errors, cancellation, sharing, scheduling, or overloads). Keep the SVG's intention sentence short and reserve full details for the six-level documentation.
