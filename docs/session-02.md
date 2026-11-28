# Session 02 — Selection and sequence boundaries

14 Operator Signature Diagrams for RxJS 7.8.2. The same compact visual grammar as Session 01: family, Cω types, essential parameter, behavior cue and one intention sentence. A short note below each diagram records key lifecycle and selection details.

`?` denotes optional configuration in the representative signatures; `D` denotes the type of an explicitly supplied default value. Without a default, the default-capable operators retain type `T` and error on a missing selection. Parenthesized optional stream parameters describe optional control inputs rather than optional emitted values. Predicates are simplified to their value argument.

## distinct

![distinct Operator Signature Diagram](../diagrams/distinct.svg)

`(T → K)? × (U*)? → (T* → T*)`

Uses a per-subscription Set with SameValueZero equality. An optional flush Observable clears the set on next; its completion alone does not clear it. Without resets, memory may grow unbounded. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinct.ts).

## distinctUntilKeyChanged

![distinctUntilKeyChanged Operator Signature Diagram](../diagrams/distinctUntilKeyChanged.svg)

`Key × (K × K → boolean)? → (T* → T*)`

Compares the selected property of the current value with the last emitted value, using strict equality by default or a supplied comparator; emits whole source objects. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinctUntilKeyChanged.ts).

## elementAt

![elementAt Operator Signature Diagram](../diagrams/elementAt.svg)

`number × D? → (T* → (T | D)*)`

A negative index throws at operator construction. If a nonnegative integer index is not reached before source completion, emit the supplied default or error with ArgumentOutOfRangeError. Successful selection completes early. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/elementAt.ts).

## find

![find Operator Signature Diagram](../diagrams/find.svg)

`(T → boolean) → (T* → (T | undefined)*)`

Completes immediately after a match. A normally completing source without a match produces undefined. The actual predicate also receives the index and source; type-guard overloads may narrow the type. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/find.ts).

## findIndex

![findIndex Operator Signature Diagram](../diagrams/findIndex.svg)

`(T → boolean) → (T* → number*)`

The index is zero-based. A match completes the result early; −1 is emitted only when the source completes without a match. The actual predicate also receives index and source. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/findIndex.ts).

## first

![first Operator Signature Diagram](../diagrams/first.svg)

`(T → boolean)? × D? → (T* → (T | D)*)`

With no predicate, select the first value. If the source completes without a qualifying value, emit the explicitly supplied default or error with EmptyError. Predicate index/source and type guards are omitted here. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/first.ts).

## last

![last Operator Signature Diagram](../diagrams/last.svg)

`(T → boolean)? × D? → (T* → (T | D)*)`

With no predicate, select the last value. Waits for successful source completion; emits the supplied default or errors with EmptyError if no qualifying value exists. Predicate index/source and type guards are omitted. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/last.ts).

## single

![single Operator Signature Diagram](../diagrams/single.svg)

`(T → boolean)? → (T* → T*)`

A second qualifying value immediately errors with SequenceError. On completion: empty source gives EmptyError; nonempty source without a match gives NotFoundError. Without a predicate, exactly one source value is required. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/single.ts).

## skip

![skip Operator Signature Diagram](../diagrams/skip.svg)

`number → (T* → T*)`

For a nonnegative integer count n, suppress the initial n source values. Nonpositive counts pass all values. No additional scheduling or early termination. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/skip.ts).

## skipLast

![skipLast Operator Signature Diagram](../diagrams/skipLast.svg)

`number → (T* → T*)`

For a positive integer n, uses a bounded ring buffer. Each value is released when n subsequent values have arrived. The retained tail is discarded on completion; nonpositive counts mirror the source. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/skipLast.ts).

## skipUntil

![skipUntil Operator Signature Diagram](../diagrams/skipUntil.svg)

`U* → (T* → T*)`

The notifier is subscribed before the source; its first next opens the gate and unsubscribes the notifier. Notifier completion alone does not open the gate; errors propagate. The gate never closes again. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/skipUntil.ts).

## skipWhile

![skipWhile Operator Signature Diagram](../diagrams/skipWhile.svg)

`(T → boolean) → (T* → T*)`

The first false result opens the gate and includes that value. The predicate is no longer evaluated after the gate opens. The actual predicate also receives a source index. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/skipWhile.ts).

## takeLast

![takeLast Operator Signature Diagram](../diagrams/takeLast.svg)

`number → (T* → T*)`

For positive integer n, retain at most n values and emit only on successful completion; errors discard the buffer. Nonpositive counts complete without subscribing to the source. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/takeLast.ts).

## takeWhile

![takeWhile Operator Signature Diagram](../diagrams/takeWhile.svg)

`(T → boolean) × boolean? → (T* → T*)`

The first failing value is excluded by default; inclusive=true emits it before completion. The actual predicate also receives the source index; type guards may narrow non-inclusive output. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/takeWhile.ts).

## Family relationships

| Selection policy | Beginning | End |
|---|---|---|
| Count | `skip(n)` / `take(n)` | `skipLast(n)` / `takeLast(n)` |
| Predicate | `skipWhile(p)` | `takeWhile(p)` |
| Control signal | `skipUntil(signal$)` | `takeUntil(signal$)` |
| Search | `find(p)`, `first(p)`, `elementAt(i)` | `last(p)`, `single(p)` require completion to confirm the result |

`skipLast` and `takeLast` both retain a tail buffer, but the former releases older values during execution and discards the tail, while the latter releases the tail only on successful completion. `distinct` remembers all keys since the last reset; `distinctUntilKeyChanged` compares with the last emitted value's property. `findIndex` projects a selection into its position rather than the selected value.
