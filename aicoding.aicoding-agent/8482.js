var r;
export function config(e) {
  if ("contents" in e) {
    r = typeof e.contents == "string" ? JSON.parse(e.contents) : e.contents;
  } else {
    if ("fsPath" in e) {
      let t = function () {
        throw new Error("Unsupported in browser");
      }(e.fsPath);
      r = JSON.parse(t);
      return;
    }
    if (e.uri) {
      let t = e.uri;
      if (typeof e.uri == "string") {
        t = new URL(e.uri);
      }
      return async function (e) {
        if (e.protocol === "http" || e.protocol === "https") {
          return await (await fetch(e)).text();
        }
        throw new Error("Unsupported protocol");
      }(t).then(e => {
        r = JSON.parse(e);
      });
    }
  }
}
export function t(...e) {
  let t;
  let n;
  let i;
  let s = e[0];
  if (typeof s == "string") {
    t = s;
    n = s;
    e.splice(0, 1);
    i = e && typeof e[0] == "object" ? e[0] : e;
  } else {
    n = s.message;
    t = n;
    if (s.comment && s.comment.length > 0) {
      t += `/${Array.isArray(s.comment) ? s.comment.join() : s.comment}`;
    }
    i = s.args ?? {};
  }
  if (!r) {
    return a(n, i);
  }
  let o = r[t];
  if (o) {
    if (typeof o == "string") {
      return a(o, i);
    } else if (o.comment) {
      return a(o.message, i);
    } else {
      return a(n, i);
    }
  } else {
    return a(n, i);
  }
}
var o = /{([^}]+)}/g;
function a(e, t) {
  return e.replace(o, (e, n) => t[n] ?? e);
}