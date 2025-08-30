module.exports = function (e) {
  var t = new e();
  var n = t;
  return {
    get: function () {
      var r = t;
      if (r.next) {
        t = r.next;
      } else {
        t = new e();
        n = t;
      }
      r.next = null;
      return r;
    },
    release: function (e) {
      n.next = e;
      n = e;
    }
  };
};