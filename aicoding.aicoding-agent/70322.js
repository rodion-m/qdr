Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createDirentFromStats = undefined;
class n {
  constructor(e, t) {
    this.name = e;
    this.isBlockDevice = t.isBlockDevice.bind(t);
    this.isCharacterDevice = t.isCharacterDevice.bind(t);
    this.isDirectory = t.isDirectory.bind(t);
    this.isFIFO = t.isFIFO.bind(t);
    this.isFile = t.isFile.bind(t);
    this.isSocket = t.isSocket.bind(t);
    this.isSymbolicLink = t.isSymbolicLink.bind(t);
  }
}
exports.createDirentFromStats = function (e, t) {
  return new n(e, t);
};