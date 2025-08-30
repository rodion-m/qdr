Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.IS_SUPPORT_READDIR_WITH_FILE_TYPES = undefined;
const n = process.versions.node.split(".");
if (n[0] === undefined || n[1] === undefined) {
  throw new Error(`Unexpected behavior. The 'process.versions.node' variable has invalid value: ${process.versions.node}`);
}
const r = Number.parseInt(n[0], 10);
const i = Number.parseInt(n[1], 10);
const s = r > 10;
const o = r === 10 && i >= 10;
exports.IS_SUPPORT_READDIR_WITH_FILE_TYPES = s || o;