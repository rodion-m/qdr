let t;
module.exports = typeof queueMicrotask == "function" ? queueMicrotask.bind(typeof window != "undefined" ? window : global) : e => (t ||= Promise.resolve()).then(e).catch(e => setTimeout(() => {
  throw e;
}, 0));