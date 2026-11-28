# Session 03 — Aggregation and completion

10 Operator Signature Diagrams for RxJS 7.8.2. Each diagram uses the established compact layout: family, Cω input/output types, essential parameter, behavior cue and one intention sentence. Here, completion is especially important: it can trigger a result, prove a property or select a terminal policy.

`?` denotes optional configuration in the representative signatures. `D` is the default value type and `E` an error object type; `never*` describes a stream without next values, not necessarily one that never completes. Predicates omit auxiliary index/source parameters. A two-input OSD represents the pipe source plus a supplied comparison Observable, not two pipeable parameters.

## defaultIfEmpty

![defaultIfEmpty Operator Signature Diagram](../diagrams/defaultIfEmpty.svg)

`D → (T* → (T | D)*)`

Normal source values pass through immediately. The default is emitted only when the source completes without a next value, followed by completion. An error or unsubscription does not emit a default. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/defaultIfEmpty.ts).

## every

![every Operator Signature Diagram](../diagrams/every.svg)

`(T → boolean) → (T* → boolean*)`

Universal quantification over the sequence. False is decisive immediately and completes the result; true requires successful completion of the source. An empty source yields true. Predicate index and source arguments are omitted in the teaching signature. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/every.ts).

## ignoreElements

![ignoreElements Operator Signature Diagram](../diagrams/ignoreElements.svg)

`T* → never*`

The source remains subscribed until termination or explicit unsubscription. No next values are forwarded; normal completion and errors propagate. The never type describes the absence of next values, not an Observable that never completes. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/ignoreElements.ts).

## isEmpty

![isEmpty Operator Signature Diagram](../diagrams/isEmpty.svg)

`T* → boolean*`

The first next causes false and immediate completion. If the source completes first, emit true and complete. A source error propagates; a source that never emits or completes leaves the result undecided. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/isEmpty.ts).

## throwIfEmpty

![throwIfEmpty Operator Signature Diagram](../diagrams/throwIfEmpty.svg)

`(() → E)? → (T* → T*)`

Normal source values pass through immediately. Empty successful completion becomes an error from the supplied factory, defaulting to EmptyError. Existing source errors propagate; cancellation does not invoke the factory. E describes the error object, not an output value type. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/throwIfEmpty.ts).

## count

![count Operator Signature Diagram](../diagrams/count.svg)

`(T → boolean)? → (T* → number*)`

A seeded reduction starts at zero and increments for each qualifying value, or each value if no predicate is supplied. Empty completion yields zero. The total is emitted only on successful completion. The optional predicate also receives the index. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/count.ts).

## max

![max Operator Signature Diagram](../diagrams/max.svg)

`(T × T → number)? → (T* → T*)`

An unseeded reduction retains the first value initially, then keeps the larger candidate using the supplied comparator or JavaScript >. A comparison tie selects the newer candidate. An empty source completes without a next value; a nonempty successfully completing source emits one candidate. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/max.ts).

## min

![min Operator Signature Diagram](../diagrams/min.svg)

`(T × T → number)? → (T* → T*)`

An unseeded reduction retains the first value initially, then keeps the smaller candidate using the supplied comparator or JavaScript <. A comparison tie selects the newer candidate. An empty source completes without a next value; a nonempty successfully completing source emits one candidate. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/min.ts).

## toArray

![toArray Operator Signature Diagram](../diagrams/toArray.svg)

`T* → (T[])*`

Allocates a fresh accumulator array per subscription and appends each next value. Empty successful completion emits an empty array. Errors or explicit unsubscription do not emit the array. Memory grows with the number of values; a never-completing source never emits the accumulated array. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/toArray.ts).

## sequenceEqual

![sequenceEqual Operator Signature Diagram](../diagrams/sequenceEqual.svg)

`T* × T* × (T × T → boolean)? → boolean*`

Intended policy: compare corresponding values independently of emission times, emit false on a decisive mismatch, and true after both sequences complete with equal lengths. Default comparison is strict equality. The tagged implementation buffers unmatched values and can call a comparator with arguments in arrival-dependent order, so use a symmetric equality predicate. See the version-specific caveat below. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/sequenceEqual.ts).

## Family relationships

| Operator | During normal source execution | On successful completion | Empty source result |
|---|---|---|---|
| count | Accumulate a number | Emit total | 0 |
| max | Retain maximum candidate | Emit candidate if present | No next |
| min | Retain minimum candidate | Emit candidate if present | No next |
| toArray | Collect values | Emit array | [] |
| every | Emit false and stop at first failing predicate | Emit true if not already terminated | true |
| isEmpty | Emit false and stop at first value | Emit true if not already terminated | true |
| defaultIfEmpty | Forward values | Emit default if no values, then complete | Default value |
| throwIfEmpty | Forward values | Complete if any value, otherwise error | EmptyError by default |
| ignoreElements | Suppress next values | Complete | No next |

The result of `isEmpty()` can be understood as `every(() => false)`. The two operations share a decision pattern: one counterexample proves false immediately; otherwise true is established by successful completion. `count`, `min`, `max` and `toArray` share the final-fold abstraction of `reduce`, with different state and initialization rules. They do not introduce scheduling or sharing.

## RxJS 7.8.2 caveat: sequenceEqual

The OSD depicts the intended equality policy. Source inspection of the pinned implementation reveals a potential completion-order defect: the final completion handler checks only the other input's pending buffer, not both buffers. For example, with marble sources `a-b---|` and `a---|`, both emit the same a, the first buffers an extra b before the second completes, and the first completes last. The final check sees the second buffer empty and appears to emit true despite the unequal lengths. This is a source-derived counterexample, not a runtime regression test executed for this session. The supplied comparator is also called with the arriving value first and the buffered value second, so a nonsymmetric comparator may depend on arrival order. See the [tagged implementation](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/sequenceEqual.ts) and [upstream tests](https://github.com/ReactiveX/rxjs/blob/7.8.2/spec/operators/sequenceEqual-spec.ts).

Sequence equality is therefore documented as an intention with an explicit implementation caveat, not as an unconditional guarantee for every schedule in 7.8.2.
