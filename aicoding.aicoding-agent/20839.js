Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Message = exports.NotificationType9 = exports.NotificationType8 = exports.NotificationType7 = exports.NotificationType6 = exports.NotificationType5 = exports.NotificationType4 = exports.NotificationType3 = exports.NotificationType2 = exports.NotificationType1 = exports.NotificationType0 = exports.NotificationType = exports.RequestType9 = exports.RequestType8 = exports.RequestType7 = exports.RequestType6 = exports.RequestType5 = exports.RequestType4 = exports.RequestType3 = exports.RequestType2 = exports.RequestType1 = exports.RequestType = exports.RequestType0 = exports.AbstractMessageSignature = exports.ParameterStructures = exports.ResponseError = exports.ErrorCodes = undefined;
const r = require("./67574.js");
var i;
var s;
(function (e) {
  e.ParseError = -32700;
  e.InvalidRequest = -32600;
  e.MethodNotFound = -32601;
  e.InvalidParams = -32602;
  e.InternalError = -32603;
  e.jsonrpcReservedErrorRangeStart = -32099;
  e.serverErrorStart = -32099;
  e.MessageWriteError = -32099;
  e.MessageReadError = -32098;
  e.PendingResponseRejected = -32097;
  e.ConnectionInactive = -32096;
  e.ServerNotInitialized = -32002;
  e.UnknownErrorCode = -32001;
  e.jsonrpcReservedErrorRangeEnd = -32000;
  e.serverErrorEnd = -32000;
})(i || (exports.ErrorCodes = i = {}));
class o extends Error {
  constructor(e, t, n) {
    super(t);
    this.code = r.number(e) ? e : i.UnknownErrorCode;
    this.data = n;
    Object.setPrototypeOf(this, o.prototype);
  }
  toJson() {
    const e = {
      code: this.code,
      message: this.message
    };
    if (this.data !== undefined) {
      e.data = this.data;
    }
    return e;
  }
}
exports.ResponseError = o;
class a {
  constructor(e) {
    this.kind = e;
  }
  static is(e) {
    return e === a.auto || e === a.byName || e === a.byPosition;
  }
  toString() {
    return this.kind;
  }
}
exports.ParameterStructures = a;
a.auto = new a("auto");
a.byPosition = new a("byPosition");
a.byName = new a("byName");
class l {
  constructor(e, t) {
    this.method = e;
    this.numberOfParams = t;
  }
  get parameterStructures() {
    return a.auto;
  }
}
exports.AbstractMessageSignature = l;
exports.RequestType0 = class extends l {
  constructor(e) {
    super(e, 0);
  }
};
exports.RequestType = class extends l {
  constructor(e, t = a.auto) {
    super(e, 1);
    this._parameterStructures = t;
  }
  get parameterStructures() {
    return this._parameterStructures;
  }
};
exports.RequestType1 = class extends l {
  constructor(e, t = a.auto) {
    super(e, 1);
    this._parameterStructures = t;
  }
  get parameterStructures() {
    return this._parameterStructures;
  }
};
exports.RequestType2 = class extends l {
  constructor(e) {
    super(e, 2);
  }
};
exports.RequestType3 = class extends l {
  constructor(e) {
    super(e, 3);
  }
};
exports.RequestType4 = class extends l {
  constructor(e) {
    super(e, 4);
  }
};
exports.RequestType5 = class extends l {
  constructor(e) {
    super(e, 5);
  }
};
exports.RequestType6 = class extends l {
  constructor(e) {
    super(e, 6);
  }
};
exports.RequestType7 = class extends l {
  constructor(e) {
    super(e, 7);
  }
};
exports.RequestType8 = class extends l {
  constructor(e) {
    super(e, 8);
  }
};
exports.RequestType9 = class extends l {
  constructor(e) {
    super(e, 9);
  }
};
exports.NotificationType = class extends l {
  constructor(e, t = a.auto) {
    super(e, 1);
    this._parameterStructures = t;
  }
  get parameterStructures() {
    return this._parameterStructures;
  }
};
exports.NotificationType0 = class extends l {
  constructor(e) {
    super(e, 0);
  }
};
exports.NotificationType1 = class extends l {
  constructor(e, t = a.auto) {
    super(e, 1);
    this._parameterStructures = t;
  }
  get parameterStructures() {
    return this._parameterStructures;
  }
};
exports.NotificationType2 = class extends l {
  constructor(e) {
    super(e, 2);
  }
};
exports.NotificationType3 = class extends l {
  constructor(e) {
    super(e, 3);
  }
};
exports.NotificationType4 = class extends l {
  constructor(e) {
    super(e, 4);
  }
};
exports.NotificationType5 = class extends l {
  constructor(e) {
    super(e, 5);
  }
};
exports.NotificationType6 = class extends l {
  constructor(e) {
    super(e, 6);
  }
};
exports.NotificationType7 = class extends l {
  constructor(e) {
    super(e, 7);
  }
};
exports.NotificationType8 = class extends l {
  constructor(e) {
    super(e, 8);
  }
};
exports.NotificationType9 = class extends l {
  constructor(e) {
    super(e, 9);
  }
};
(function (e) {
  e.isRequest = function (e) {
    const t = e;
    return t && r.string(t.method) && (r.string(t.id) || r.number(t.id));
  };
  e.isNotification = function (e) {
    const t = e;
    return t && r.string(t.method) && e.id === undefined;
  };
  e.isResponse = function (e) {
    const t = e;
    return t && (t.result !== undefined || !!t.error) && (r.string(t.id) || r.number(t.id) || t.id === null);
  };
})(s || (exports.Message = s = {}));