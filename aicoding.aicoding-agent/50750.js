module.exports = function (e, t) {
  e = e || "   he is here   ";
  var n = {
    up: ["̍", "̎", "̄", "̅", "̿", "̑", "̆", "̐", "͒", "͗", "͑", "̇", "̈", "̊", "͂", "̓", "̈", "͊", "͋", "͌", "̃", "̂", "̌", "͐", "̀", "́", "̋", "̏", "̒", "̓", "̔", "̽", "̉", "ͣ", "ͤ", "ͥ", "ͦ", "ͧ", "ͨ", "ͩ", "ͪ", "ͫ", "ͬ", "ͭ", "ͮ", "ͯ", "̾", "͛", "͆", "̚"],
    down: ["̖", "̗", "̘", "̙", "̜", "̝", "̞", "̟", "̠", "̤", "̥", "̦", "̩", "̪", "̫", "̬", "̭", "̮", "̯", "̰", "̱", "̲", "̳", "̹", "̺", "̻", "̼", "ͅ", "͇", "͈", "͉", "͍", "͎", "͓", "͔", "͕", "͖", "͙", "͚", "̣"],
    mid: ["̕", "̛", "̀", "́", "͘", "̡", "̢", "̧", "̨", "̴", "̵", "̶", "͜", "͝", "͞", "͟", "͠", "͢", "̸", "̷", "͡", " ҉"]
  };
  var r = [].concat(n.up, n.down, n.mid);
  function i(e) {
    return Math.floor(Math.random() * e);
  }
  function s(e) {
    var t = false;
    r.filter(function (n) {
      t = n === e;
    });
    return t;
  }
  return function (e, t) {
    var r;
    var o;
    var a = "";
    (t = t || {}).up = t.up === undefined || t.up;
    t.mid = t.mid === undefined || t.mid;
    t.down = t.down === undefined || t.down;
    t.size = t.size !== undefined ? t.size : "maxi";
    for (o in e = e.split("")) {
      if (!s(o)) {
        a += e[o];
        r = {
          up: 0,
          down: 0,
          mid: 0
        };
        switch (t.size) {
          case "mini":
            r.up = i(8);
            r.mid = i(2);
            r.down = i(8);
            break;
          case "maxi":
            r.up = i(16) + 3;
            r.mid = i(4) + 1;
            r.down = i(64) + 3;
            break;
          default:
            r.up = i(8) + 1;
            r.mid = i(6) / 2;
            r.down = i(8) + 1;
        }
        var l = ["up", "mid", "down"];
        for (var c in l) {
          for (var u = l[c], d = 0; d <= r[u]; d++) {
            if (t[u]) {
              a += n[u][i(n[u].length)];
            }
          }
        }
      }
    }
    return a;
  }(e, t);
};