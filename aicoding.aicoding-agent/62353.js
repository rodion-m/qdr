Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NextEditSession = undefined;
const r = require("./78262.js");
exports.NextEditSession = class {
  constructor(e) {
    this.requestCount = 0;
    this.cachedNextLocation = null;
    this.lastEditResult = null;
    this.id = e || this.generateSessionId();
  }
  generateSessionId() {
    return r.CosyUtils.generateUUID();
  }
  getId() {
    return this.id;
  }
  incrementRequestCount() {
    return ++this.requestCount;
  }
  getRequestCount() {
    return this.requestCount;
  }
  setCachedNextLocation(e) {
    this.cachedNextLocation = e;
  }
  getCachedNextLocation() {
    return this.cachedNextLocation;
  }
  setLastEditResult(e) {
    this.lastEditResult = e;
  }
  getLastEditResult() {
    return this.lastEditResult;
  }
  clearCache() {
    this.cachedNextLocation = null;
    this.lastEditResult = null;
  }
};