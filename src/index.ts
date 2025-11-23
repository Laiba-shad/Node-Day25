import { EventEmitter } from "node:stream";
const emitter = new EventEmitter();

emitter.on("click", (arr: number[]) => {
  console.log("array", arr);

  const sum = arr.reduce((acc, current)=> acc+current, 0)
  console.log('Sum:', sum)

  const array = arr.map((a) => a*2 )
  console.log('Array ', array)

  const half = arr.map((d) => d/2)
  console.log('HAlf' , half)
  const sort  =arr.sort
});

emitter.emit("click", [1, 2, 3, 4, 5]);
