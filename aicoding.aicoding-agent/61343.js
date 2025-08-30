Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createMessageConnection = exports.ConnectionOptions = exports.MessageStrategy = exports.CancellationStrategy = exports.CancellationSenderStrategy = exports.CancellationReceiverStrategy = exports.RequestCancellationReceiverStrategy = exports.IdCancellationReceiverStrategy = exports.ConnectionStrategy = exports.ConnectionError = exports.ConnectionErrors = exports.LogTraceNotification = exports.SetTraceNotification = exports.TraceFormat = exports.TraceValues = exports.Trace = exports.NullLogger = exports.ProgressType = exports.ProgressToken = undefined;
const r = require("./30147.js");
const i = require("./67574.js");
const s = require("./20839.js");
const o = require("./96184.js");
const a = require("./27135.js");
const l = require("./13881.js");
var c;
var u;
var d;
var _;
var h;
var f;
var p;
var m;
var g;
var y;
var b;
var w;
var T;
var E;
var M;
var v;
var S;
var C;
var L;
(function (e) {
  e.type = new s.NotificationType("$/cancelRequest");
})(c ||= {});
(function (e) {
  e.is = function (e) {
    return typeof e == "string" || typeof e == "number";
  };
})(u || (exports.ProgressToken = u = {}));
(function (e) {
  e.type = new s.NotificationType("$/progress");
})(d ||= {});
exports.ProgressType = class {
  constructor() {}
};
(function (e) {
  e.is = function (e) {
    return i.func(e);
  };
})(_ ||= {});
exports.NullLogger = Object.freeze({
  error: () => {},
  warn: () => {},
  info: () => {},
  log: () => {}
});
(function (e) {
  e[e.Off = 0] = "Off";
  e[e.Messages = 1] = "Messages";
  e[e.Compact = 2] = "Compact";
  e[e.Verbose = 3] = "Verbose";
})(h || (exports.Trace = h = {}));
(function (e) {
  e.Off = "off";
  e.Messages = "messages";
  e.Compact = "compact";
  e.Verbose = "verbose";
})(f || (exports.TraceValues = f = {}));
(function (e) {
  e.fromString = function (t) {
    if (!i.string(t)) {
      return e.Off;
    }
    switch (t = t.toLowerCase()) {
      case "off":
      default:
        return e.Off;
      case "messages":
        return e.Messages;
      case "compact":
        return e.Compact;
      case "verbose":
        return e.Verbose;
    }
  };
  e.toString = function (t) {
    switch (t) {
      case e.Off:
        return "off";
      case e.Messages:
        return "messages";
      case e.Compact:
        return "compact";
      case e.Verbose:
        return "verbose";
      default:
        return "off";
    }
  };
})(h || (exports.Trace = h = {}));
(function (e) {
  e.Text = "text";
  e.JSON = "json";
})(p || (exports.TraceFormat = p = {}));
(function (e) {
  e.fromString = function (t) {
    if (i.string(t) && (t = t.toLowerCase()) === "json") {
      return e.JSON;
    } else {
      return e.Text;
    }
  };
})(p || (exports.TraceFormat = p = {}));
(function (e) {
  e.type = new s.NotificationType("$/setTrace");
})(m || (exports.SetTraceNotification = m = {}));
(function (e) {
  e.type = new s.NotificationType("$/logTrace");
})(g || (exports.LogTraceNotification = g = {}));
(function (e) {
  e[e.Closed = 1] = "Closed";
  e[e.Disposed = 2] = "Disposed";
  e[e.AlreadyListening = 3] = "AlreadyListening";
})(y || (exports.ConnectionErrors = y = {}));
class P extends Error {
  constructor(e, t) {
    super(t);
    this.code = e;
    Object.setPrototypeOf(this, P.prototype);
  }
}
exports.ConnectionError = P;
(function (e) {
  e.is = function (e) {
    const t = e;
    return t && i.func(t.cancelUndispatched);
  };
})(b || (exports.ConnectionStrategy = b = {}));
(function (e) {
  e.is = function (e) {
    const t = e;
    return t && (t.kind === undefined || t.kind === "id") && i.func(t.createCancellationTokenSource) && (t.dispose === undefined || i.func(t.dispose));
  };
})(w || (exports.IdCancellationReceiverStrategy = w = {}));
(function (e) {
  e.is = function (e) {
    const t = e;
    return t && t.kind === "request" && i.func(t.createCancellationTokenSource) && (t.dispose === undefined || i.func(t.dispose));
  };
})(T || (exports.RequestCancellationReceiverStrategy = T = {}));
(function (e) {
  e.Message = Object.freeze({
    createCancellationTokenSource: e => new l.CancellationTokenSource()
  });
  e.is = function (e) {
    return w.is(e) || T.is(e);
  };
})(E || (exports.CancellationReceiverStrategy = E = {}));
(function (e) {
  e.Message = Object.freeze({
    sendCancellation: (e, t) => e.sendNotification(c.type, {
      id: t
    }),
    cleanup(e) {}
  });
  e.is = function (e) {
    const t = e;
    return t && i.func(t.sendCancellation) && i.func(t.cleanup);
  };
})(M || (exports.CancellationSenderStrategy = M = {}));
(function (e) {
  e.Message = Object.freeze({
    receiver: E.Message,
    sender: M.Message
  });
  e.is = function (e) {
    const t = e;
    return t && E.is(t.receiver) && M.is(t.sender);
  };
})(v || (exports.CancellationStrategy = v = {}));
(function (e) {
  e.is = function (e) {
    const t = e;
    return t && i.func(t.handleMessage);
  };
})(S || (exports.MessageStrategy = S = {}));
(function (e) {
  e.is = function (e) {
    const t = e;
    return t && (v.is(t.cancellationStrategy) || b.is(t.connectionStrategy) || S.is(t.messageStrategy));
  };
})(C || (exports.ConnectionOptions = C = {}));
(function (e) {
  e[e.New = 1] = "New";
  e[e.Listening = 2] = "Listening";
  e[e.Closed = 3] = "Closed";
  e[e.Disposed = 4] = "Disposed";
})(L ||= {});
exports.createMessageConnection = function (e, n, f, b) {
  const T = f !== undefined ? f : exports.NullLogger;
  let E = 0;
  let M = 0;
  let C = 0;
  const O = "2.0";
  let k;
  const I = new Map();
  let D;
  const x = new Map();
  const A = new Map();
  let N;
  let R;
  let Y = new o.LinkedMap();
  let j = new Map();
  let G = new Set();
  let F = new Map();
  let H = h.Off;
  let W = p.Text;
  let U = L.New;
  const B = new a.Emitter();
  const $ = new a.Emitter();
  const V = new a.Emitter();
  const q = new a.Emitter();
  const z = new a.Emitter();
  const K = b && b.cancellationStrategy ? b.cancellationStrategy : v.Message;
  function J(e) {
    if (e === null) {
      throw new Error("Can't send requests with id null since the response can't be correlated.");
    }
    return "req-" + e.toString();
  }
  function Q(e) {}
  function X() {
    return U === L.Listening;
  }
  function Z() {
    return U === L.Closed;
  }
  function ee() {
    return U === L.Disposed;
  }
  function te() {
    if (U === L.New || U === L.Listening) {
      U = L.Closed;
      $.fire(undefined);
    }
  }
  function ne() {
    if (!N && Y.size !== 0) {
      N = (0, r.default)().timer.setImmediate(() => {
        N = undefined;
        (function () {
          if (Y.size === 0) {
            return;
          }
          const e = Y.shift();
          try {
            const t = b?.messageStrategy;
            if (S.is(t)) {
              t.handleMessage(e, re);
            } else {
              re(e);
            }
          } finally {
            ne();
          }
        })();
      });
    }
  }
  function re(e) {
    if (s.Message.isRequest(e)) {
      (function (e) {
        if (ee()) {
          return;
        }
        function t(t, r, i) {
          const o = {
            jsonrpc: O,
            id: e.id
          };
          if (t instanceof s.ResponseError) {
            o.error = t.toJson();
          } else {
            o.result = t === undefined ? null : t;
          }
          oe(o, r, i);
          n.write(o).catch(() => T.error("Sending response failed."));
        }
        function r(t, r, i) {
          const s = {
            jsonrpc: O,
            id: e.id,
            error: t.toJson()
          };
          oe(s, r, i);
          n.write(s).catch(() => T.error("Sending response failed."));
        }
        (function (e) {
          if (H !== h.Off && R) {
            if (W === p.Text) {
              let t;
              if ((H === h.Verbose || H === h.Compact) && !!e.params) {
                t = `Params: ${se(e.params)}\n\n`;
              }
              R.log(`Received request '${e.method} - (${e.id})'.`, t);
            } else {
              le("receive-request", e);
            }
          }
        })(e);
        const o = I.get(e.method);
        let a;
        let l;
        if (o) {
          a = o.type;
          l = o.handler;
        }
        const c = Date.now();
        if (l || k) {
          const o = e.id ?? String(Date.now());
          const u = w.is(K.receiver) ? K.receiver.createCancellationTokenSource(o) : K.receiver.createCancellationTokenSource(e);
          if (e.id !== null && G.has(e.id)) {
            u.cancel();
          }
          if (e.id !== null) {
            F.set(o, u);
          }
          try {
            let d;
            if (l) {
              if (e.params === undefined) {
                if (a !== undefined && a.numberOfParams !== 0) {
                  r(new s.ResponseError(s.ErrorCodes.InvalidParams, `Request ${e.method} defines ${a.numberOfParams} params but received none.`), e.method, c);
                  return;
                }
                d = l(u.token);
              } else if (Array.isArray(e.params)) {
                if (a !== undefined && a.parameterStructures === s.ParameterStructures.byName) {
                  r(new s.ResponseError(s.ErrorCodes.InvalidParams, `Request ${e.method} defines parameters by name but received parameters by position`), e.method, c);
                  return;
                }
                d = l(...e.params, u.token);
              } else {
                if (a !== undefined && a.parameterStructures === s.ParameterStructures.byPosition) {
                  r(new s.ResponseError(s.ErrorCodes.InvalidParams, `Request ${e.method} defines parameters by position but received parameters by name`), e.method, c);
                  return;
                }
                d = l(e.params, u.token);
              }
            } else if (k) {
              d = k(e.method, e.params, u.token);
            }
            const _ = d;
            if (d) {
              if (_.then) {
                _.then(n => {
                  F.delete(o);
                  t(n, e.method, c);
                }, t => {
                  F.delete(o);
                  if (t instanceof s.ResponseError) {
                    r(t, e.method, c);
                  } else if (t && i.string(t.message)) {
                    r(new s.ResponseError(s.ErrorCodes.InternalError, `Request ${e.method} failed with message: ${t.message}`), e.method, c);
                  } else {
                    r(new s.ResponseError(s.ErrorCodes.InternalError, `Request ${e.method} failed unexpectedly without providing any details.`), e.method, c);
                  }
                });
              } else {
                F.delete(o);
                t(d, e.method, c);
              }
            } else {
              F.delete(o);
              (function (t = null, r, i) {
                const s = {
                  jsonrpc: O,
                  id: e.id,
                  result: t
                };
                oe(s, r, i);
                n.write(s).catch(() => T.error("Sending response failed."));
              })(d, e.method, c);
            }
          } catch (n) {
            F.delete(o);
            if (n instanceof s.ResponseError) {
              t(n, e.method, c);
            } else if (n && i.string(n.message)) {
              r(new s.ResponseError(s.ErrorCodes.InternalError, `Request ${e.method} failed with message: ${n.message}`), e.method, c);
            } else {
              r(new s.ResponseError(s.ErrorCodes.InternalError, `Request ${e.method} failed unexpectedly without providing any details.`), e.method, c);
            }
          }
        } else {
          r(new s.ResponseError(s.ErrorCodes.MethodNotFound, `Unhandled method ${e.method}`), e.method, c);
        }
      })(e);
    } else if (s.Message.isNotification(e)) {
      (function (e) {
        if (ee()) {
          return;
        }
        let t;
        let n;
        if (e.method === c.type.method) {
          const t = e.params.id;
          G.delete(t);
          ae(e);
          return;
        }
        {
          const r = x.get(e.method);
          if (r) {
            n = r.handler;
            t = r.type;
          }
        }
        if (n || D) {
          try {
            ae(e);
            if (n) {
              if (e.params === undefined) {
                if (t !== undefined && t.numberOfParams !== 0 && t.parameterStructures !== s.ParameterStructures.byName) {
                  T.error(`Notification ${e.method} defines ${t.numberOfParams} params but received none.`);
                }
                n();
              } else if (Array.isArray(e.params)) {
                const r = e.params;
                if (e.method === d.type.method && r.length === 2 && u.is(r[0])) {
                  n({
                    token: r[0],
                    value: r[1]
                  });
                } else {
                  if (t !== undefined) {
                    if (t.parameterStructures === s.ParameterStructures.byName) {
                      T.error(`Notification ${e.method} defines parameters by name but received parameters by position`);
                    }
                    if (t.numberOfParams !== e.params.length) {
                      T.error(`Notification ${e.method} defines ${t.numberOfParams} params but received ${r.length} arguments`);
                    }
                  }
                  n(...r);
                }
              } else {
                if (t !== undefined && t.parameterStructures === s.ParameterStructures.byPosition) {
                  T.error(`Notification ${e.method} defines parameters by position but received parameters by name`);
                }
                n(e.params);
              }
            } else if (D) {
              D(e.method, e.params);
            }
          } catch (t) {
            if (t.message) {
              T.error(`Notification handler '${e.method}' failed with message: ${t.message}`);
            } else {
              T.error(`Notification handler '${e.method}' failed unexpectedly.`);
            }
          }
        } else {
          V.fire(e);
        }
      })(e);
    } else if (s.Message.isResponse(e)) {
      (function (e) {
        if (!ee()) {
          if (e.id === null) {
            if (e.error) {
              T.error(`Received response message without id: Error is: \n${JSON.stringify(e.error, undefined, 4)}`);
            } else {
              T.error("Received response message without id. No further error information provided.");
            }
          } else {
            const t = e.id;
            const n = j.get(t);
            (function (e, t) {
              if (H !== h.Off && R) {
                if (W === p.Text) {
                  let n;
                  if (H === h.Verbose || H === h.Compact) {
                    if (e.error && e.error.data) {
                      n = `Error data: ${se(e.error.data)}\n\n`;
                    } else if (e.result) {
                      n = `Result: ${se(e.result)}\n\n`;
                    } else if (e.error === undefined) {
                      n = "No result returned.\n\n";
                    }
                  }
                  if (t) {
                    const r = e.error ? ` Request failed: ${e.error.message} (${e.error.code}).` : "";
                    R.log(`Received response '${t.method} - (${e.id})' in ${Date.now() - t.timerStart}ms.${r}`, n);
                  } else {
                    R.log(`Received response ${e.id} without active response promise.`, n);
                  }
                } else {
                  le("receive-response", e);
                }
              }
            })(e, n);
            if (n !== undefined) {
              j.delete(t);
              try {
                if (e.error) {
                  const t = e.error;
                  n.reject(new s.ResponseError(t.code, t.message, t.data));
                } else {
                  if (e.result === undefined) {
                    throw new Error("Should never happen.");
                  }
                  n.resolve(e.result);
                }
              } catch (e) {
                if (e.message) {
                  T.error(`Response handler '${n.method}' failed with message: ${e.message}`);
                } else {
                  T.error(`Response handler '${n.method}' failed unexpectedly.`);
                }
              }
            }
          }
        }
      })(e);
    } else {
      (function (e) {
        if (!e) {
          T.error("Received empty message.");
          return;
        }
        T.error(`Received message which is neither a response nor a notification message:\n${JSON.stringify(e, null, 4)}`);
        const t = e;
        if (i.string(t.id) || i.number(t.id)) {
          const e = t.id;
          const n = j.get(e);
          if (n) {
            n.reject(new Error("The received response has neither a result nor an error property."));
          }
        }
      })(e);
    }
  }
  e.onClose(te);
  e.onError(function (e) {
    B.fire([e, undefined, undefined]);
  });
  n.onClose(te);
  n.onError(function (e) {
    B.fire(e);
  });
  const ie = e => {
    try {
      if (s.Message.isNotification(e) && e.method === c.type.method) {
        const t = e.params.id;
        const r = J(t);
        const i = Y.get(r);
        if (s.Message.isRequest(i)) {
          const s = b?.connectionStrategy;
          const o = s && s.cancelUndispatched ? s.cancelUndispatched(i, Q) : undefined;
          if (o && (o.error !== undefined || o.result !== undefined)) {
            Y.delete(r);
            F.delete(t);
            o.id = i.id;
            oe(o, e.method, Date.now());
            n.write(o).catch(() => T.error("Sending response for canceled message failed."));
            return;
          }
        }
        const o = F.get(t);
        if (o !== undefined) {
          o.cancel();
          ae(e);
          return;
        }
        G.add(t);
      }
      (function (e, t) {
        var n;
        if (s.Message.isRequest(t)) {
          e.set(J(t.id), t);
        } else if (s.Message.isResponse(t)) {
          e.set((n = t.id) === null ? "res-unknown-" + (++C).toString() : "res-" + n.toString(), t);
        } else {
          e.set("not-" + (++M).toString(), t);
        }
      })(Y, e);
    } finally {
      ne();
    }
  };
  function se(e) {
    if (e != null) {
      switch (H) {
        case h.Verbose:
          return JSON.stringify(e, null, 4);
        case h.Compact:
          return JSON.stringify(e);
        default:
          return;
      }
    }
  }
  function oe(e, t, n) {
    if (H !== h.Off && R) {
      if (W === p.Text) {
        let r;
        if (H === h.Verbose || H === h.Compact) {
          if (e.error && e.error.data) {
            r = `Error data: ${se(e.error.data)}\n\n`;
          } else if (e.result) {
            r = `Result: ${se(e.result)}\n\n`;
          } else if (e.error === undefined) {
            r = "No result returned.\n\n";
          }
        }
        R.log(`Sending response '${t} - (${e.id})'. Processing request took ${Date.now() - n}ms`, r);
      } else {
        le("send-response", e);
      }
    }
  }
  function ae(e) {
    if (H !== h.Off && R && e.method !== g.type.method) {
      if (W === p.Text) {
        let t;
        if (H === h.Verbose || H === h.Compact) {
          t = e.params ? `Params: ${se(e.params)}\n\n` : "No parameters provided.\n\n";
        }
        R.log(`Received notification '${e.method}'.`, t);
      } else {
        le("receive-notification", e);
      }
    }
  }
  function le(e, t) {
    if (!R || H === h.Off) {
      return;
    }
    const n = {
      isLSPMessage: true,
      type: e,
      message: t,
      timestamp: Date.now()
    };
    R.log(n);
  }
  function ce() {
    if (Z()) {
      throw new P(y.Closed, "Connection is closed.");
    }
    if (ee()) {
      throw new P(y.Disposed, "Connection is disposed.");
    }
  }
  function ue(e) {
    if (e === undefined) {
      return null;
    } else {
      return e;
    }
  }
  function de(e) {
    if (e === null) {
      return undefined;
    } else {
      return e;
    }
  }
  function _e(e) {
    return e != null && !Array.isArray(e) && typeof e == "object";
  }
  function he(e, t) {
    switch (e) {
      case s.ParameterStructures.auto:
        if (_e(t)) {
          return de(t);
        } else {
          return [ue(t)];
        }
      case s.ParameterStructures.byName:
        if (!_e(t)) {
          throw new Error("Received parameters by name but param is not an object literal.");
        }
        return de(t);
      case s.ParameterStructures.byPosition:
        return [ue(t)];
      default:
        throw new Error(`Unknown parameter structure ${e.toString()}`);
    }
  }
  function fe(e, t) {
    let n;
    const r = e.numberOfParams;
    switch (r) {
      case 0:
        n = undefined;
        break;
      case 1:
        n = he(e.parameterStructures, t[0]);
        break;
      default:
        n = [];
        for (let e = 0; e < t.length && e < r; e++) {
          n.push(ue(t[e]));
        }
        if (t.length < r) {
          for (let e = t.length; e < r; e++) {
            n.push(null);
          }
        }
    }
    return n;
  }
  const pe = {
    sendNotification: (e, ...t) => {
      let r;
      let o;
      ce();
      if (i.string(e)) {
        r = e;
        const n = t[0];
        let i = 0;
        let a = s.ParameterStructures.auto;
        if (s.ParameterStructures.is(n)) {
          i = 1;
          a = n;
        }
        let l = t.length;
        const c = l - i;
        switch (c) {
          case 0:
            o = undefined;
            break;
          case 1:
            o = he(a, t[i]);
            break;
          default:
            if (a === s.ParameterStructures.byName) {
              throw new Error(`Received ${c} parameters for 'by Name' notification parameter structure.`);
            }
            o = t.slice(i, l).map(e => ue(e));
        }
      } else {
        const n = t;
        r = e.method;
        o = fe(e, n);
      }
      const a = {
        jsonrpc: O,
        method: r,
        params: o
      };
      (function (e) {
        if (H !== h.Off && R) {
          if (W === p.Text) {
            let t;
            if (H === h.Verbose || H === h.Compact) {
              t = e.params ? `Params: ${se(e.params)}\n\n` : "No parameters provided.\n\n";
            }
            R.log(`Sending notification '${e.method}'.`, t);
          } else {
            le("send-notification", e);
          }
        }
      })(a);
      return n.write(a).catch(e => {
        T.error("Sending notification failed.");
        throw e;
      });
    },
    onNotification: (e, t) => {
      let n;
      ce();
      if (i.func(e)) {
        D = e;
      } else if (t) {
        if (i.string(e)) {
          n = e;
          x.set(e, {
            type: undefined,
            handler: t
          });
        } else {
          n = e.method;
          x.set(e.method, {
            type: e,
            handler: t
          });
        }
      }
      return {
        dispose: () => {
          if (n !== undefined) {
            x.delete(n);
          } else {
            D = undefined;
          }
        }
      };
    },
    onProgress: (e, t, n) => {
      if (A.has(t)) {
        throw new Error(`Progress handler for token ${t} already registered`);
      }
      A.set(t, n);
      return {
        dispose: () => {
          A.delete(t);
        }
      };
    },
    sendProgress: (e, t, n) => pe.sendNotification(d.type, {
      token: t,
      value: n
    }),
    onUnhandledProgress: q.event,
    sendRequest: (e, ...t) => {
      let r;
      let o;
      let a;
      ce();
      (function () {
        if (!X()) {
          throw new Error("Call listen() first.");
        }
      })();
      if (i.string(e)) {
        r = e;
        const n = t[0];
        const i = t[t.length - 1];
        let c = 0;
        let u = s.ParameterStructures.auto;
        if (s.ParameterStructures.is(n)) {
          c = 1;
          u = n;
        }
        let d = t.length;
        if (l.CancellationToken.is(i)) {
          d -= 1;
          a = i;
        }
        const _ = d - c;
        switch (_) {
          case 0:
            o = undefined;
            break;
          case 1:
            o = he(u, t[c]);
            break;
          default:
            if (u === s.ParameterStructures.byName) {
              throw new Error(`Received ${_} parameters for 'by Name' request parameter structure.`);
            }
            o = t.slice(c, d).map(e => ue(e));
        }
      } else {
        const n = t;
        r = e.method;
        o = fe(e, n);
        const i = e.numberOfParams;
        a = l.CancellationToken.is(n[i]) ? n[i] : undefined;
      }
      const c = E++;
      let u;
      if (a) {
        u = a.onCancellationRequested(() => {
          const e = K.sender.sendCancellation(pe, c);
          if (e === undefined) {
            T.log(`Received no promise from cancellation strategy when cancelling id ${c}`);
            return Promise.resolve();
          } else {
            return e.catch(() => {
              T.log(`Sending cancellation messages for id ${c} failed`);
            });
          }
        });
      }
      const d = {
        jsonrpc: O,
        id: c,
        method: r,
        params: o
      };
      (function (e) {
        if (H !== h.Off && R) {
          if (W === p.Text) {
            let t;
            if ((H === h.Verbose || H === h.Compact) && !!e.params) {
              t = `Params: ${se(e.params)}\n\n`;
            }
            R.log(`Sending request '${e.method} - (${e.id})'.`, t);
          } else {
            le("send-request", e);
          }
        }
      })(d);
      if (typeof K.sender.enableCancellation == "function") {
        K.sender.enableCancellation(d);
      }
      return new Promise(async (e, t) => {
        const i = {
          method: r,
          timerStart: Date.now(),
          resolve: t => {
            e(t);
            K.sender.cleanup(c);
            u?.dispose();
          },
          reject: e => {
            t(e);
            K.sender.cleanup(c);
            u?.dispose();
          }
        };
        try {
          j.set(c, i);
          await n.write(d);
        } catch (e) {
          j.delete(c);
          i.reject(new s.ResponseError(s.ErrorCodes.MessageWriteError, e.message ? e.message : "Unknown reason"));
          T.error("Sending request failed.");
          throw e;
        }
      });
    },
    onRequest: (e, t) => {
      ce();
      let n = null;
      if (_.is(e)) {
        n = undefined;
        k = e;
      } else if (i.string(e)) {
        n = null;
        if (t !== undefined) {
          n = e;
          I.set(e, {
            handler: t,
            type: undefined
          });
        }
      } else if (t !== undefined) {
        n = e.method;
        I.set(e.method, {
          type: e,
          handler: t
        });
      }
      return {
        dispose: () => {
          if (n !== null) {
            if (n !== undefined) {
              I.delete(n);
            } else {
              k = undefined;
            }
          }
        }
      };
    },
    hasPendingResponse: () => j.size > 0,
    trace: async (e, t, n) => {
      let r = false;
      let s = p.Text;
      if (n !== undefined) {
        if (i.boolean(n)) {
          r = n;
        } else {
          r = n.sendNotification || false;
          s = n.traceFormat || p.Text;
        }
      }
      H = e;
      W = s;
      R = H === h.Off ? undefined : t;
      if (!!r && !Z() && !ee()) {
        await pe.sendNotification(m.type, {
          value: h.toString(e)
        });
      }
    },
    onError: B.event,
    onClose: $.event,
    onUnhandledNotification: V.event,
    onDispose: z.event,
    end: () => {
      n.end();
    },
    dispose: () => {
      if (ee()) {
        return;
      }
      U = L.Disposed;
      z.fire(undefined);
      const t = new s.ResponseError(s.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
      for (const e of j.values()) {
        e.reject(t);
      }
      j = new Map();
      F = new Map();
      G = new Set();
      Y = new o.LinkedMap();
      if (i.func(n.dispose)) {
        n.dispose();
      }
      if (i.func(e.dispose)) {
        e.dispose();
      }
    },
    listen: () => {
      ce();
      (function () {
        if (X()) {
          throw new P(y.AlreadyListening, "Connection is already listening");
        }
      })();
      U = L.Listening;
      e.listen(ie);
    },
    inspect: () => {
      (0, r.default)().console.log("inspect");
    }
  };
  pe.onNotification(g.type, e => {
    if (H === h.Off || !R) {
      return;
    }
    const t = H === h.Verbose || H === h.Compact;
    R.log(e.message, t ? e.verbose : undefined);
  });
  pe.onNotification(d.type, e => {
    const t = A.get(e.token);
    if (t) {
      t(e.value);
    } else {
      q.fire(e);
    }
  });
  return pe;
};