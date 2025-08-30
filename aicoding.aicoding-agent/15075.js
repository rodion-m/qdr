Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RemoteModelParams = undefined;
exports.RemoteModelParams = class {
  constructor(e, t) {
    this.temperature = 0.1;
    this.topP = 0.9;
    this.timeout = 30000;
    this.generateLength = "lv3";
    this.modelLevel = "base";
    this.triggerMode = e;
    this.streamMode = t;
  }
  getTriggerMode() {
    return this.triggerMode;
  }
  setTriggerMode(e) {
    this.triggerMode = e;
  }
  getStreamMode() {
    return this.streamMode;
  }
  setStreamMode(e) {
    this.streamMode = e;
  }
  getTemperature() {
    return this.temperature;
  }
  setTemperature(e) {
    this.temperature = e;
  }
  getTopP() {
    return this.topP;
  }
  setTopP(e) {
    this.topP = e;
  }
  getTimeout() {
    return this.timeout;
  }
  setTimeout(e) {
    this.timeout = e;
  }
};