const r = require("./79235.js");
module.exports = r((e, t) => t.message ? (e.message = `[${t.label}] ${e.message}`, e) : (e.label = t.label, e));