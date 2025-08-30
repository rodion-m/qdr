var t = [];
var n = [];
function r() {}
function i(e) {
  return !~t.indexOf(e) && (t.push(e), true);
}
function s(e) {
  r = e;
}
function o(e) {
  var n = [];
  for (var r = 0; r < t.length; r++) {
    if (t[r].async) {
      n.push(t[r]);
    } else if (t[r](e)) {
      return true;
    }
  }
  return !!n.length && new Promise(function (t) {
    Promise.all(n.map(function (t) {
      return t(e);
    })).then(function (e) {
      t(e.some(Boolean));
    });
  });
}
function a(e) {
  return !~n.indexOf(e) && (n.push(e), true);
}
function l() {
  r.apply(r, arguments);
}
function c(e) {
  for (var t = 0; t < n.length; t++) {
    e = n[t].apply(n[t], arguments);
  }
  return e;
}
function u(e, t) {
  var n = Object.prototype.hasOwnProperty;
  for (var r in t) {
    if (n.call(t, r)) {
      e[r] = t[r];
    }
  }
  return e;
}
function d(e) {
  e.enabled = false;
  e.modify = a;
  e.set = s;
  e.use = i;
  return u(function () {
    return false;
  }, e);
}
function _(e) {
  e.enabled = true;
  e.modify = a;
  e.set = s;
  e.use = i;
  return u(function () {
    var t = Array.prototype.slice.call(arguments, 0);
    l.call(l, e, c(t, e));
    return true;
  }, e);
}
module.exports = function (e) {
  e.introduce = u;
  e.enabled = o;
  e.process = c;
  e.modify = a;
  e.write = l;
  e.nope = d;
  e.yep = _;
  e.set = s;
  e.use = i;
  return e;
};