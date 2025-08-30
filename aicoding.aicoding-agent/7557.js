function t(e, t) {
  r(e, t);
  n(e);
}
function n(e) {
  if ((!e._writableState || !!e._writableState.emitClose) && (!e._readableState || !!e._readableState.emitClose)) {
    e.emit("close");
  }
}
function r(e, t) {
  e.emit("error", t);
}
module.exports = {
  destroy: function (e, i) {
    var s = this;
    var o = this._readableState && this._readableState.destroyed;
    var a = this._writableState && this._writableState.destroyed;
    if (o || a) {
      if (i) {
        i(e);
      } else if (e) {
        if (this._writableState) {
          if (!this._writableState.errorEmitted) {
            this._writableState.errorEmitted = true;
            process.nextTick(r, this, e);
          }
        } else {
          process.nextTick(r, this, e);
        }
      }
      return this;
    } else {
      if (this._readableState) {
        this._readableState.destroyed = true;
      }
      if (this._writableState) {
        this._writableState.destroyed = true;
      }
      this._destroy(e || null, function (e) {
        if (!i && e) {
          if (s._writableState) {
            if (s._writableState.errorEmitted) {
              process.nextTick(n, s);
            } else {
              s._writableState.errorEmitted = true;
              process.nextTick(t, s, e);
            }
          } else {
            process.nextTick(t, s, e);
          }
        } else if (i) {
          process.nextTick(n, s);
          i(e);
        } else {
          process.nextTick(n, s);
        }
      });
      return this;
    }
  },
  undestroy: function () {
    if (this._readableState) {
      this._readableState.destroyed = false;
      this._readableState.reading = false;
      this._readableState.ended = false;
      this._readableState.endEmitted = false;
    }
    if (this._writableState) {
      this._writableState.destroyed = false;
      this._writableState.ended = false;
      this._writableState.ending = false;
      this._writableState.finalCalled = false;
      this._writableState.prefinished = false;
      this._writableState.finished = false;
      this._writableState.errorEmitted = false;
    }
  },
  errorOrDestroy: function (e, t) {
    var n = e._readableState;
    var r = e._writableState;
    if (n && n.autoDestroy || r && r.autoDestroy) {
      e.destroy(t);
    } else {
      e.emit("error", t);
    }
  }
};