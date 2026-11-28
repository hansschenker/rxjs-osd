# Roadmap — RxJS 7.8.2

113 operator implementation entries, from [the tagged directory](https://github.com/ReactiveX/rxjs/tree/7.8.2/src/internal/operators) and [public operator exports](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/operators/index.ts). Four implementation-only files are excluded: `OperatorSubscriber`, `joinAllInternals`, `mergeInternals`, `scanInternals`. The inventory includes deprecated aliases and legacy pipeable forms; distinguish them from same-named static creation functions. `onErrorResumeNextWith` is also exported under the legacy `onErrorResumeNext` name in `rxjs/operators`; it is a single implementation entry. Static creation functions outside the requested directory are out of scope for this roadmap.

## Session 01 — Fundamental operator patterns (15)

Completed initial diagrams: [gallery](session-01.md).

- [x] `map`
- [x] `mapTo`
- [x] `pluck`
- [x] `filter`
- [x] `scan`
- [x] `reduce`
- [x] `pairwise`
- [x] `distinctUntilChanged`
- [x] `debounceTime`
- [x] `delay`
- [x] `take`
- [x] `takeUntil`
- [x] `switchMap`
- [x] `share`
- [x] `materialize`

## Session 02 — Selection and sequence boundaries (14)

Completed: [gallery](session-02.md).

- [x] `distinct`
- [x] `distinctUntilKeyChanged`
- [x] `elementAt`
- [x] `find`
- [x] `findIndex`
- [x] `first`
- [x] `last`
- [x] `single`
- [x] `skip`
- [x] `skipLast`
- [x] `skipUntil`
- [x] `skipWhile`
- [x] `takeLast`
- [x] `takeWhile`

## Session 03 — Aggregation and completion (10)

Completed: [gallery](session-03.md).

- [x] `defaultIfEmpty`
- [x] `every`
- [x] `ignoreElements`
- [x] `isEmpty`
- [x] `throwIfEmpty`
- [x] `count`
- [x] `max`
- [x] `min`
- [x] `toArray`
- [x] `sequenceEqual`

## Session 04 — Buffering, windowing and grouping (12)

Planned.

- [ ] `buffer`
- [ ] `bufferCount`
- [ ] `bufferTime`
- [ ] `bufferToggle`
- [ ] `bufferWhen`
- [ ] `groupBy`
- [ ] `partition`
- [ ] `window`
- [ ] `windowCount`
- [ ] `windowTime`
- [ ] `windowToggle`
- [ ] `windowWhen`

## Session 05 — Flattening and expansion (15)

Planned.

- [ ] `concatAll`
- [ ] `concatMap`
- [ ] `concatMapTo`
- [ ] `exhaust`
- [ ] `exhaustAll`
- [ ] `exhaustMap`
- [ ] `expand`
- [ ] `flatMap`
- [ ] `mergeAll`
- [ ] `mergeMap`
- [ ] `mergeMapTo`
- [ ] `mergeScan`
- [ ] `switchAll`
- [ ] `switchMapTo`
- [ ] `switchScan`

## Session 06 — Stream coordination (14)

Planned.

- [ ] `combineAll`
- [ ] `combineLatest`
- [ ] `combineLatestAll`
- [ ] `combineLatestWith`
- [ ] `concat`
- [ ] `concatWith`
- [ ] `merge`
- [ ] `mergeWith`
- [ ] `race`
- [ ] `raceWith`
- [ ] `withLatestFrom`
- [ ] `zip`
- [ ] `zipAll`
- [ ] `zipWith`

## Session 07 — Time and scheduling (14)

Planned.

- [ ] `audit`
- [ ] `auditTime`
- [ ] `debounce`
- [ ] `delayWhen`
- [ ] `observeOn`
- [ ] `sample`
- [ ] `sampleTime`
- [ ] `subscribeOn`
- [ ] `throttle`
- [ ] `throttleTime`
- [ ] `timeInterval`
- [ ] `timeout`
- [ ] `timeoutWith`
- [ ] `timestamp`

## Session 08 — Lifecycle, recovery and observation (11)

Planned.

- [ ] `catchError`
- [ ] `endWith`
- [ ] `finalize`
- [ ] `onErrorResumeNextWith`
- [ ] `repeat`
- [ ] `repeatWhen`
- [ ] `retry`
- [ ] `retryWhen`
- [ ] `startWith`
- [ ] `tap`
- [ ] `dematerialize`

## Session 09 — Sharing, replay and connection (8)

Planned.

- [ ] `connect`
- [ ] `multicast`
- [ ] `publish`
- [ ] `publishBehavior`
- [ ] `publishLast`
- [ ] `publishReplay`
- [ ] `refCount`
- [ ] `shareReplay`

To complete a session, add its data/session-NN.json in roadmap order, run npm run generate and npm test, review its SVGs, and add a gallery link and update the progress. Each operator is assigned to one session; a session is a teaching batch rather than a strict family classification.
