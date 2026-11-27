# Session 01 — Fundamental operator patterns

15 Operator Signature Diagrams for RxJS 7.8.2. Each card shows a representative signature and the essential computational intention; links and short notes record important omitted details.

## map

![map Operator Signature Diagram](../diagrams/map.svg)

`(T → R) → (T* → R*)`

Simplified index-independent projection; actual API also passes the source index. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/map.ts).

## mapTo (deprecated)

![mapTo Operator Signature Diagram](../diagrams/mapTo.svg)

`R → (T* → R*)`

Deprecated; use map(() => value). [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mapTo.ts).

## pluck (deprecated)

![pluck Operator Signature Diagram](../diagrams/pluck.svg)

`Key[] → (T* → (R | undefined)*)`

Deprecated; use map with optional chaining. The missing-property case yields undefined. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/pluck.ts).

## filter

![filter Operator Signature Diagram](../diagrams/filter.svg)

`(T → boolean) → (T* → T*)`

Simplified boolean predicate; type-guard overloads can narrow the output type. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/filter.ts).

## scan

![scan Operator Signature Diagram](../diagrams/scan.svg)

`(S × T → S) → S → (T* → S*)`

Seeded same-state-type case; seed is not emitted automatically. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/scan.ts).

## reduce

![reduce Operator Signature Diagram](../diagrams/reduce.svg)

`(S × T → S) → S → (T* → S*)`

Seeded case emits one final state on successful source completion, even for an empty source; unseeded empty source emits nothing. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/reduce.ts).

## pairwise

![pairwise Operator Signature Diagram](../diagrams/pairwise.svg)

`T* → (T × T)*`

The first value is remembered but not emitted. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/pairwise.ts).

## distinctUntilChanged

![distinctUntilChanged Operator Signature Diagram](../diagrams/distinctUntilChanged.svg)

`(T × T → boolean) → (T* → T*)`

Default comparator is ===; optional key selector compares keys of the current and last emitted values. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinctUntilChanged.ts).

## debounceTime

![debounceTime Operator Signature Diagram](../diagrams/debounceTime.svg)

`Duration → (T* → T*)`

Default asyncScheduler; completion flushes a pending value; error and unsubscription discard it. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/debounceTime.ts).

## delay

![delay Operator Signature Diagram](../diagrams/delay.svg)

`(Duration | Date) → (T* → T*)`

Default asyncScheduler; errors are not delayed. A Date defines a target time rather than a relative delay. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/delay.ts).

## take

![take Operator Signature Diagram](../diagrams/take.svg)

`number → (T* → T*)`

For a nonpositive count the result completes without subscribing to the source. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/take.ts).

## takeUntil

![takeUntil Operator Signature Diagram](../diagrams/takeUntil.svg)

`U* → (T* → T*)`

Notifier completion alone does not stop the source. An emitted notifier value completes the result. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/takeUntil.ts).

## switchMap

![switchMap Operator Signature Diagram](../diagrams/switchMap.svg)

`(T → R*) → (T* → R*)`

A new outer value unsubscribes the previous inner; outer completion waits for the active inner. ObservableInput is simplified to Observable. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/switchMap.ts).

## share

![share Operator Signature Diagram](../diagrams/share.svg)

`T* → T*`

Default connector is Subject; by default resets on error, completion and zero subscribers. One output Observable, not three separate returned streams. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/share.ts).

## materialize

![materialize Operator Signature Diagram](../diagrams/materialize.svg)

`T* → Notification<T>*`

Actual output type is Notification<T> & ObservableNotification<T>. A terminal source signal becomes a value followed by output completion. [RxJS 7.8.2 source](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/materialize.ts).
