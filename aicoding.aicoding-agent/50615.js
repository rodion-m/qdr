import * as r from "./74389.js";
export class DisposableCollection {
  disposables = [];
  dispose() {
    while (this.disposables.length !== 0) {
      this.disposables.pop().dispose();
    }
  }
  push(e) {
    const t = this.disposables;
    t.push(e);
    return {
      dispose() {
        const n = t.indexOf(e);
        if (n !== -1) {
          t.splice(n, 1);
        }
      }
    };
  }
}
export class WebSocketMessageReader extends r.AbstractMessageReader {
  socket;
  state = "initial";
  callback;
  events = [];
  constructor(e) {
    super();
    this.socket = e;
    this.socket.onMessage(e => this.readMessage(e));
    this.socket.onError(e => this.fireError(e));
    this.socket.onClose((e, t) => {
      if (e !== 1000) {
        const n = {
          name: "" + e,
          message: `Error during socket reconnect: code = ${e}, reason = ${t}`
        };
        this.fireError(n);
      }
      this.fireClose();
    });
  }
  listen(e) {
    if (this.state === "initial") {
      this.state = "listening";
      this.callback = e;
      while (this.events.length !== 0) {
        const e = this.events.pop();
        if (e.message !== undefined) {
          this.readMessage(e.message);
        } else if (e.error !== undefined) {
          this.fireError(e.error);
        } else {
          this.fireClose();
        }
      }
    }
    return {
      dispose: () => {
        if (this.callback === e) {
          this.state = "initial";
          this.callback = undefined;
        }
      }
    };
  }
  dispose() {
    super.dispose();
    this.state = "initial";
    this.callback = undefined;
    this.events.splice(0, this.events.length);
  }
  readMessage(e) {
    if (this.state === "initial") {
      this.events.splice(0, 0, {
        message: e
      });
    } else if (this.state === "listening") {
      try {
        const t = JSON.parse(e);
        this.callback(t);
      } catch (e) {
        const t = {
          name: "400",
          message: `Error during message parsing, reason = ${typeof e == "object" ? e.message : "unknown"}`
        };
        this.fireError(t);
      }
    }
  }
  fireError(e) {
    if (this.state === "initial") {
      this.events.splice(0, 0, {
        error: e
      });
    } else if (this.state === "listening") {
      super.fireError(e);
    }
  }
  fireClose() {
    if (this.state === "initial") {
      this.events.splice(0, 0, {});
    } else if (this.state === "listening") {
      super.fireClose();
    }
    this.state = "closed";
  }
}
export class WebSocketMessageWriter extends r.AbstractMessageWriter {
  errorCount = 0;
  socket;
  constructor(e) {
    super();
    this.socket = e;
  }
  end() {}
  async write(e) {
    try {
      const t = JSON.stringify(e);
      this.socket.send(t);
    } catch (t) {
      this.errorCount++;
      this.fireError(t, e, this.errorCount);
    }
  }
}
export function createWebSocketConnection(e, t) {
  const n = new WebSocketMessageReader(e);
  const i = new WebSocketMessageWriter(e);
  const a = (0, r.createMessageConnection)(n, i, t);
  a.onClose(() => a.dispose());
  return a;
}
export class ConsoleLogger {
  error(e) {
    console.error(e);
  }
  warn(e) {
    console.warn(e);
  }
  info(e) {
    console.info(e);
  }
  log(e) {
    console.log(e);
  }
  debug(e) {
    console.debug(e);
  }
}
export function listen(e) {
  const {
    webSocket: t,
    onConnection: n
  } = e;
  const r = e.logger || new ConsoleLogger();
  t.onopen = () => {
    const e = createWebSocketConnection(toSocket(t), r);
    n(e);
  };
}
export function toSocket(e) {
  return {
    send: t => e.send(t),
    onMessage: t => {
      e.onmessage = e => t(e.data);
    },
    onError: t => {
      e.onerror = e => {
        if (Object.hasOwn(e, "message")) {
          t(e.message);
        }
      };
    },
    onClose: t => {
      e.onclose = e => t(e.code, e.reason);
    },
    dispose: () => e.close()
  };
}