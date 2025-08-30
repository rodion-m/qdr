const t = e => e !== null && typeof e == "object" && typeof e.pipe == "function";
t.writable = e => t(e) && e.writable !== false && typeof e._write == "function" && typeof e._writableState == "object";
t.readable = e => t(e) && e.readable !== false && typeof e._read == "function" && typeof e._readableState == "object";
t.duplex = e => t.writable(e) && t.readable(e);
t.transform = e => t.duplex(e) && typeof e._transform == "function";
module.exports = t;