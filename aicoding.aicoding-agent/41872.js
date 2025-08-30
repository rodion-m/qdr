const t = ["nodebuffer", "arraybuffer", "fragments"];
const n = typeof Blob != "undefined";
if (n) {
  t.push("blob");
}
module.exports = {
  BINARY_TYPES: t,
  EMPTY_BUFFER: Buffer.alloc(0),
  GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
  hasBlob: n,
  kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
  kListener: Symbol("kListener"),
  kStatusCode: Symbol("status-code"),
  kWebSocket: Symbol("websocket"),
  NOOP: () => {}
};