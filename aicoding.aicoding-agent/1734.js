const r = require("./13685.js");
const i = require("./95687.js");
const {
  Stream: s
} = require("./70514.js");
const o = require("./71037.js");
const {
  configure: a
} = require("./87668.js");
module.exports = class extends o {
  constructor(e = {}) {
    super(e);
    this.options = e;
    this.name = e.name || "http";
    this.ssl = !!e.ssl;
    this.host = e.host || "localhost";
    this.port = e.port;
    this.auth = e.auth;
    this.path = e.path || "";
    this.maximumDepth = e.maximumDepth;
    this.agent = e.agent;
    this.headers = e.headers || {};
    this.headers["content-type"] = "application/json";
    this.batch = e.batch || false;
    this.batchInterval = e.batchInterval || 5000;
    this.batchCount = e.batchCount || 10;
    this.batchOptions = [];
    this.batchTimeoutID = -1;
    this.batchCallback = {};
    this.port ||= this.ssl ? 443 : 80;
  }
  log(e, t) {
    this._request(e, null, null, (t, n) => {
      if (n && n.statusCode !== 200) {
        t = new Error(`Invalid HTTP Status Code: ${n.statusCode}`);
      }
      if (t) {
        this.emit("warn", t);
      } else {
        this.emit("logged", e);
      }
    });
    if (t) {
      setImmediate(t);
    }
  }
  query(e, t) {
    if (typeof e == "function") {
      t = e;
      e = {};
    }
    const n = (e = {
      method: "query",
      params: this.normalizeQuery(e)
    }).params.auth || null;
    delete e.params.auth;
    const r = e.params.path || null;
    delete e.params.path;
    this._request(e, n, r, (e, n, r) => {
      if (n && n.statusCode !== 200) {
        e = new Error(`Invalid HTTP Status Code: ${n.statusCode}`);
      }
      if (e) {
        return t(e);
      }
      if (typeof r == "string") {
        try {
          r = JSON.parse(r);
        } catch (e) {
          return t(e);
        }
      }
      t(null, r);
    });
  }
  stream(e = {}) {
    const t = new s();
    const n = (e = {
      method: "stream",
      params: e
    }).params.path || null;
    delete e.params.path;
    const r = e.params.auth || null;
    delete e.params.auth;
    let i = "";
    const o = this._request(e, r, n);
    t.destroy = () => o.destroy();
    o.on("data", e => {
      const n = (e = (i + e).split(/\n+/)).length - 1;
      let r = 0;
      for (; r < n; r++) {
        try {
          t.emit("log", JSON.parse(e[r]));
        } catch (e) {
          t.emit("error", e);
        }
      }
      i = e[n];
    });
    o.on("error", e => t.emit("error", e));
    return t;
  }
  _request(e, t, n, r) {
    e = e || {};
    t = t || this.auth;
    n = n || this.path || "";
    if (this.batch) {
      this._doBatch(e, r, t, n);
    } else {
      this._doRequest(e, r, t, n);
    }
  }
  _doBatch(e, t, n, r) {
    this.batchOptions.push(e);
    if (this.batchOptions.length === 1) {
      const e = this;
      this.batchCallback = t;
      this.batchTimeoutID = setTimeout(function () {
        e.batchTimeoutID = -1;
        e._doBatchRequest(e.batchCallback, n, r);
      }, this.batchInterval);
    }
    if (this.batchOptions.length === this.batchCount) {
      this._doBatchRequest(this.batchCallback, n, r);
    }
  }
  _doBatchRequest(e, t, n) {
    if (this.batchTimeoutID > 0) {
      clearTimeout(this.batchTimeoutID);
      this.batchTimeoutID = -1;
    }
    const r = this.batchOptions.slice();
    this.batchOptions = [];
    this._doRequest(r, e, t, n);
  }
  _doRequest(e, t, n, s) {
    const o = Object.assign({}, this.headers);
    if (n && n.bearer) {
      o.Authorization = `Bearer ${n.bearer}`;
    }
    const l = (this.ssl ? i : r).request({
      ...this.options,
      method: "POST",
      host: this.host,
      port: this.port,
      path: `/${s.replace(/^\//, "")}`,
      headers: o,
      auth: n && n.username && n.password ? `${n.username}:${n.password}` : "",
      agent: this.agent
    });
    l.on("error", t);
    l.on("response", e => e.on("end", () => t(null, e)).resume());
    const c = a({
      ...(this.maximumDepth && {
        maximumDepth: this.maximumDepth
      })
    });
    l.end(Buffer.from(c(e, this.options.replacer), "utf8"));
  }
};