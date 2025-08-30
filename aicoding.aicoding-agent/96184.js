var n;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LRUCache = exports.LinkedMap = exports.Touch = undefined;
(function (e) {
  e.None = 0;
  e.First = 1;
  e.AsOld = e.First;
  e.Last = 2;
  e.AsNew = e.Last;
})(r || (exports.Touch = r = {}));
class i {
  constructor() {
    this[n] = "LinkedMap";
    this._map = new Map();
    this._head = undefined;
    this._tail = undefined;
    this._size = 0;
    this._state = 0;
  }
  clear() {
    this._map.clear();
    this._head = undefined;
    this._tail = undefined;
    this._size = 0;
    this._state++;
  }
  isEmpty() {
    return !this._head && !this._tail;
  }
  get size() {
    return this._size;
  }
  get first() {
    return this._head?.value;
  }
  get last() {
    return this._tail?.value;
  }
  has(e) {
    return this._map.has(e);
  }
  get(e, t = r.None) {
    const n = this._map.get(e);
    if (n) {
      if (t !== r.None) {
        this.touch(n, t);
      }
      return n.value;
    }
  }
  set(e, t, n = r.None) {
    let i = this._map.get(e);
    if (i) {
      i.value = t;
      if (n !== r.None) {
        this.touch(i, n);
      }
    } else {
      i = {
        key: e,
        value: t,
        next: undefined,
        previous: undefined
      };
      switch (n) {
        case r.None:
          this.addItemLast(i);
          break;
        case r.First:
          this.addItemFirst(i);
          break;
        case r.Last:
        default:
          this.addItemLast(i);
      }
      this._map.set(e, i);
      this._size++;
    }
    return this;
  }
  delete(e) {
    return !!this.remove(e);
  }
  remove(e) {
    const t = this._map.get(e);
    if (t) {
      this._map.delete(e);
      this.removeItem(t);
      this._size--;
      return t.value;
    }
  }
  shift() {
    if (!this._head && !this._tail) {
      return;
    }
    if (!this._head || !this._tail) {
      throw new Error("Invalid list");
    }
    const e = this._head;
    this._map.delete(e.key);
    this.removeItem(e);
    this._size--;
    return e.value;
  }
  forEach(e, t) {
    const n = this._state;
    let r = this._head;
    while (r) {
      if (t) {
        e.bind(t)(r.value, r.key, this);
      } else {
        e(r.value, r.key, this);
      }
      if (this._state !== n) {
        throw new Error("LinkedMap got modified during iteration.");
      }
      r = r.next;
    }
  }
  keys() {
    const e = this._state;
    let t = this._head;
    const n = {
      [Symbol.iterator]: () => n,
      next: () => {
        if (this._state !== e) {
          throw new Error("LinkedMap got modified during iteration.");
        }
        if (t) {
          const e = {
            value: t.key,
            done: false
          };
          t = t.next;
          return e;
        }
        return {
          value: undefined,
          done: true
        };
      }
    };
    return n;
  }
  values() {
    const e = this._state;
    let t = this._head;
    const n = {
      [Symbol.iterator]: () => n,
      next: () => {
        if (this._state !== e) {
          throw new Error("LinkedMap got modified during iteration.");
        }
        if (t) {
          const e = {
            value: t.value,
            done: false
          };
          t = t.next;
          return e;
        }
        return {
          value: undefined,
          done: true
        };
      }
    };
    return n;
  }
  entries() {
    const e = this._state;
    let t = this._head;
    const n = {
      [Symbol.iterator]: () => n,
      next: () => {
        if (this._state !== e) {
          throw new Error("LinkedMap got modified during iteration.");
        }
        if (t) {
          const e = {
            value: [t.key, t.value],
            done: false
          };
          t = t.next;
          return e;
        }
        return {
          value: undefined,
          done: true
        };
      }
    };
    return n;
  }
  [(n = Symbol.toStringTag, Symbol.iterator)]() {
    return this.entries();
  }
  trimOld(e) {
    if (e >= this.size) {
      return;
    }
    if (e === 0) {
      this.clear();
      return;
    }
    let t = this._head;
    let n = this.size;
    while (t && n > e) {
      this._map.delete(t.key);
      t = t.next;
      n--;
    }
    this._head = t;
    this._size = n;
    if (t) {
      t.previous = undefined;
    }
    this._state++;
  }
  addItemFirst(e) {
    if (this._head || this._tail) {
      if (!this._head) {
        throw new Error("Invalid list");
      }
      e.next = this._head;
      this._head.previous = e;
    } else {
      this._tail = e;
    }
    this._head = e;
    this._state++;
  }
  addItemLast(e) {
    if (this._head || this._tail) {
      if (!this._tail) {
        throw new Error("Invalid list");
      }
      e.previous = this._tail;
      this._tail.next = e;
    } else {
      this._head = e;
    }
    this._tail = e;
    this._state++;
  }
  removeItem(e) {
    if (e === this._head && e === this._tail) {
      this._head = undefined;
      this._tail = undefined;
    } else if (e === this._head) {
      if (!e.next) {
        throw new Error("Invalid list");
      }
      e.next.previous = undefined;
      this._head = e.next;
    } else if (e === this._tail) {
      if (!e.previous) {
        throw new Error("Invalid list");
      }
      e.previous.next = undefined;
      this._tail = e.previous;
    } else {
      const t = e.next;
      const n = e.previous;
      if (!t || !n) {
        throw new Error("Invalid list");
      }
      t.previous = n;
      n.next = t;
    }
    e.next = undefined;
    e.previous = undefined;
    this._state++;
  }
  touch(e, t) {
    if (!this._head || !this._tail) {
      throw new Error("Invalid list");
    }
    if (t === r.First || t === r.Last) {
      if (t === r.First) {
        if (e === this._head) {
          return;
        }
        const t = e.next;
        const n = e.previous;
        if (e === this._tail) {
          n.next = undefined;
          this._tail = n;
        } else {
          t.previous = n;
          n.next = t;
        }
        e.previous = undefined;
        e.next = this._head;
        this._head.previous = e;
        this._head = e;
        this._state++;
      } else if (t === r.Last) {
        if (e === this._tail) {
          return;
        }
        const t = e.next;
        const n = e.previous;
        if (e === this._head) {
          t.previous = undefined;
          this._head = t;
        } else {
          t.previous = n;
          n.next = t;
        }
        e.next = undefined;
        e.previous = this._tail;
        this._tail.next = e;
        this._tail = e;
        this._state++;
      }
    }
  }
  toJSON() {
    const e = [];
    this.forEach((t, n) => {
      e.push([n, t]);
    });
    return e;
  }
  fromJSON(e) {
    this.clear();
    for (const [t, n] of e) {
      this.set(t, n);
    }
  }
}
exports.LinkedMap = i;
exports.LRUCache = class extends i {
  constructor(e, t = 1) {
    super();
    this._limit = e;
    this._ratio = Math.min(Math.max(0, t), 1);
  }
  get limit() {
    return this._limit;
  }
  set limit(e) {
    this._limit = e;
    this.checkTrim();
  }
  get ratio() {
    return this._ratio;
  }
  set ratio(e) {
    this._ratio = Math.min(Math.max(0, e), 1);
    this.checkTrim();
  }
  get(e, t = r.AsNew) {
    return super.get(e, t);
  }
  peek(e) {
    return super.get(e, r.None);
  }
  set(e, t) {
    super.set(e, t, r.Last);
    this.checkTrim();
    return this;
  }
  checkTrim() {
    if (this.size > this._limit) {
      this.trimOld(Math.round(this._limit * this._ratio));
    }
  }
};