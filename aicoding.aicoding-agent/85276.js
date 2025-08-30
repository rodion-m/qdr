Object.defineProperty(exports, "__esModule", {
  value: true
});
class n {
  constructor(e = 1000) {
    this._windowSize = 1000;
    this._keystrokes = [];
    this._lastUpdate = 0;
    this._speed = 0;
    this._windowSize = e;
  }
  updateSpeed() {
    const e = performance.now();
    this._cleanOldData(e);
    this._keystrokes.push(e);
    this._calculateSpeed(e);
    this._lastUpdate = e;
    return this._speed;
  }
  getSpeed() {
    if (performance.now() - this._lastUpdate > 1000) {
      return 0;
    } else {
      return this._speed;
    }
  }
  _cleanOldData(e) {
    const t = e - this._windowSize;
    while (this._keystrokes.length > 0 && this._keystrokes[0] < t) {
      this._keystrokes.shift();
    }
  }
  _calculateSpeed(e) {
    const t = this._keystrokes.length;
    if (t <= 1) {
      this._speed = 0;
      return;
    }
    const n = e - this._keystrokes[0];
    if (!(n < 10)) {
      this._speed = n / (t - 1);
    }
  }
  reset() {
    this._keystrokes = [];
    this._lastUpdate = 0;
    this._speed = 0;
  }
  getDebugInfo() {
    return {
      keystrokes: [...this._keystrokes],
      lastUpdate: this._lastUpdate,
      speed: this._speed,
      count: this._keystrokes.length
    };
  }
}
new n();
exports.default = n;