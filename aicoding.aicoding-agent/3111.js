Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.fallback = o;
exports.wrap = a;
var n;
var r = exports.hasQueueMicrotask = typeof queueMicrotask == "function" && queueMicrotask;
var i = exports.hasSetImmediate = typeof setImmediate == "function" && setImmediate;
var s = exports.hasNextTick = typeof process == "object" && typeof process.nextTick == "function";
function o(e) {
  setTimeout(e, 0);
}
function a(e) {
  return (t, ...n) => e(() => t(...n));
}
n = r ? queueMicrotask : i ? setImmediate : s ? process.nextTick : o;
exports.default = a(n);