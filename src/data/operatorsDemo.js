import { of, from, merge, zip, concat, map, filter, flatMap, reduce, delay } from "rxjs";

export const demos = [
  {
    name: "Map Operator",
    description: "Transforms each value emitted by the source Observable using a projection function.",
    code: `of(1,2,3).pipe(map(x => x * 10))`,
    run: async () => {
      let result = [];
      await new Promise((resolve) => {
        of(1, 2, 3)
          .pipe(map((x) => x * 10))
          .subscribe({
            next: (val) => result.push(val),
            complete: resolve,
          });
      });
      return result;
    },
  },
  {
    name: "Filter Operator",
    description: "Filters items emitted by an Observable that satisfy a condition.",
    code: `from([10,15,20,25]).pipe(filter(x => x > 15))`,
    run: async () => {
      let result = [];
      await new Promise((resolve) => {
        from([10, 15, 20, 25])
          .pipe(filter((x) => x > 15))
          .subscribe({
            next: (val) => result.push(val),
            complete: resolve,
          });
      });
      return result;
    },
  },
  {
    name: "FlatMap Operator",
    description: "Maps each value to an Observable, then flattens all inner Observables.",
    code: `of('A','B').pipe(flatMap(x => of(x + '1', x + '2')))`,
    run: async () => {
      let result = [];
      await new Promise((resolve) => {
        of("A", "B")
          .pipe(flatMap((x) => of(x + "1", x + "2")))
          .subscribe({
            next: (val) => result.push(val),
            complete: resolve,
          });
      });
      return result;
    },
  },
  {
    name: "Reduce Operator",
    description: "Applies an accumulator function over the source Observable and returns the accumulated result.",
    code: `from([1,2,3,4]).pipe(reduce((acc, val) => acc + val, 0))`,
    run: async () => {
      let result = [];
      await new Promise((resolve) => {
        from([1, 2, 3, 4])
          .pipe(reduce((acc, val) => acc + val, 0))
          .subscribe({
            next: (val) => result.push(val),
            complete: resolve,
          });
      });
      return result;
    },
  },
  {
    name: "Merge Operator",
    description: "Combines multiple Observables into one by merging their emissions.",
    code: `merge(of('A', 'B'), of('C', 'D'))`,
    run: async () => {
      let result = [];
      await new Promise((resolve) => {
        merge(of("A", "B"), of("C", "D")).subscribe({
          next: (val) => result.push(val),
          complete: resolve,
        });
      });
      return result;
    },
  },
  {
    name: "Zip Operator",
    description: "Combines values from multiple Observables into arrays.",
    code: `zip(of(1,2), of('A','B'))`,
    run: async () => {
      let result = [];
      await new Promise((resolve) => {
        zip(of(1, 2), of("A", "B")).subscribe({
          next: (val) => result.push(val),
          complete: resolve,
        });
      });
      return result;
    },
  },
  {
    name: "Concat Operator",
    description: "Sequentially concatenates multiple Observables.",
    code: `concat(of(1,2), of(3,4))`,
    run: async () => {
      let result = [];
      await new Promise((resolve) => {
        concat(of(1, 2), of(3, 4)).subscribe({
          next: (val) => result.push(val),
          complete: resolve,
        });
      });
      return result;
    },
  },
];
