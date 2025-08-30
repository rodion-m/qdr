var Module = Module !== undefined ? Module : {};
var TreeSitter = function () {
  var initPromise;
  var document = typeof window == "object" ? {
    currentScript: window.document.currentScript
  } : null;
  class Parser {
    constructor() {
      this.initialize();
    }
    initialize() {
      throw new Error("cannot construct a Parser before calling `init()`");
    }
    static init(moduleOptions) {
      return initPromise || (Module = Object.assign({}, Module, moduleOptions), initPromise = new Promise(resolveInitPromise => {
        var moduleOverrides = Object.assign({}, Module);
        var arguments_ = [];
        var thisProgram = "./this.program";
        var quit_ = (e, t) => {
          throw t;
        };
        var ENVIRONMENT_IS_WEB = typeof window == "object";
        var ENVIRONMENT_IS_WORKER = typeof importScripts == "function";
        var ENVIRONMENT_IS_NODE = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string";
        var scriptDirectory = "";
        var read_;
        var readAsync;
        var readBinary;
        var setWindowTitle;
        function locateFile(e) {
          if (Module.locateFile) {
            return Module.locateFile(e, scriptDirectory);
          } else {
            return scriptDirectory + e;
          }
        }
        if (ENVIRONMENT_IS_NODE) {
          var fs = require("./57147.js");
          var nodePath = require("./71017.js");
          scriptDirectory = ENVIRONMENT_IS_WORKER ? nodePath.dirname(scriptDirectory) + "/" : __dirname + "/";
          read_ = (e, t) => {
            e = isFileURI(e) ? new URL(e) : nodePath.normalize(e);
            return fs.readFileSync(e, t ? undefined : "utf8");
          };
          readBinary = e => {
            var t = read_(e, true);
            if (!t.buffer) {
              t = new Uint8Array(t);
            }
            return t;
          };
          readAsync = (e, t, n, r = true) => {
            e = isFileURI(e) ? new URL(e) : nodePath.normalize(e);
            fs.readFile(e, r ? undefined : "utf8", (e, i) => {
              if (e) {
                n(e);
              } else {
                t(r ? i.buffer : i);
              }
            });
          };
          if (!Module.thisProgram && process.argv.length > 1) {
            thisProgram = process.argv[1].replace(/\\/g, "/");
          }
          arguments_ = process.argv.slice(2);
          module.exports = Module;
          quit_ = (e, t) => {
            process.exitCode = e;
            throw t;
          };
          Module.inspect = () => "[Emscripten Module object]";
        } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
          if (ENVIRONMENT_IS_WORKER) {
            scriptDirectory = self.location.href;
          } else if (document !== undefined && document.currentScript) {
            scriptDirectory = document.currentScript.src;
          }
          scriptDirectory = scriptDirectory.indexOf("blob:") !== 0 ? scriptDirectory.substr(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "";
          read_ = e => {
            var t = new XMLHttpRequest();
            t.open("GET", e, false);
            t.send(null);
            return t.responseText;
          };
          if (ENVIRONMENT_IS_WORKER) {
            readBinary = e => {
              var t = new XMLHttpRequest();
              t.open("GET", e, false);
              t.responseType = "arraybuffer";
              t.send(null);
              return new Uint8Array(t.response);
            };
          }
          readAsync = (e, t, n) => {
            var r = new XMLHttpRequest();
            r.open("GET", e, true);
            r.responseType = "arraybuffer";
            r.onload = () => {
              if (r.status == 200 || r.status == 0 && r.response) {
                t(r.response);
              } else {
                n();
              }
            };
            r.onerror = n;
            r.send(null);
          };
          setWindowTitle = e => document.title = e;
        }
        var out = Module.print || console.log.bind(console);
        var err = Module.printErr || console.warn.bind(console);
        Object.assign(Module, moduleOverrides);
        moduleOverrides = null;
        if (Module.arguments) {
          arguments_ = Module.arguments;
        }
        if (Module.thisProgram) {
          thisProgram = Module.thisProgram;
        }
        if (Module.quit) {
          quit_ = Module.quit;
        }
        var dynamicLibraries = Module.dynamicLibraries || [];
        var wasmBinary;
        if (Module.wasmBinary) {
          wasmBinary = Module.wasmBinary;
        }
        var noExitRuntime = Module.noExitRuntime || true;
        var wasmMemory;
        if (typeof WebAssembly != "object") {
          abort("no native wasm support detected");
        }
        var ABORT = false;
        var EXITSTATUS;
        var HEAP8;
        var HEAPU8;
        var HEAP16;
        var HEAPU16;
        var HEAP32;
        var HEAPU32;
        var HEAPF32;
        var HEAPF64;
        function assert(e, t) {
          if (!e) {
            abort(t);
          }
        }
        function updateMemoryViews() {
          var e = wasmMemory.buffer;
          Module.HEAP8 = HEAP8 = new Int8Array(e);
          Module.HEAP16 = HEAP16 = new Int16Array(e);
          Module.HEAP32 = HEAP32 = new Int32Array(e);
          Module.HEAPU8 = HEAPU8 = new Uint8Array(e);
          Module.HEAPU16 = HEAPU16 = new Uint16Array(e);
          Module.HEAPU32 = HEAPU32 = new Uint32Array(e);
          Module.HEAPF32 = HEAPF32 = new Float32Array(e);
          Module.HEAPF64 = HEAPF64 = new Float64Array(e);
        }
        var INITIAL_MEMORY = Module.INITIAL_MEMORY || 33554432;
        assert(INITIAL_MEMORY >= 65536, "INITIAL_MEMORY should be larger than STACK_SIZE, was " + INITIAL_MEMORY + "! (STACK_SIZE=65536)");
        wasmMemory = Module.wasmMemory ? Module.wasmMemory : new WebAssembly.Memory({
          initial: INITIAL_MEMORY / 65536,
          maximum: 32768
        });
        updateMemoryViews();
        INITIAL_MEMORY = wasmMemory.buffer.byteLength;
        var wasmTable = new WebAssembly.Table({
          initial: 25,
          element: "anyfunc"
        });
        var __ATPRERUN__ = [];
        var __ATINIT__ = [];
        var __ATMAIN__ = [];
        var __ATPOSTRUN__ = [];
        var __RELOC_FUNCS__ = [];
        var runtimeInitialized = false;
        var runtimeKeepaliveCounter = 0;
        function keepRuntimeAlive() {
          return noExitRuntime || runtimeKeepaliveCounter > 0;
        }
        function preRun() {
          if (Module.preRun) {
            for (typeof Module.preRun == "function" && (Module.preRun = [Module.preRun]); Module.preRun.length;) {
              addOnPreRun(Module.preRun.shift());
            }
          }
          callRuntimeCallbacks(__ATPRERUN__);
        }
        function initRuntime() {
          runtimeInitialized = true;
          callRuntimeCallbacks(__RELOC_FUNCS__);
          callRuntimeCallbacks(__ATINIT__);
        }
        function preMain() {
          callRuntimeCallbacks(__ATMAIN__);
        }
        function postRun() {
          if (Module.postRun) {
            for (typeof Module.postRun == "function" && (Module.postRun = [Module.postRun]); Module.postRun.length;) {
              addOnPostRun(Module.postRun.shift());
            }
          }
          callRuntimeCallbacks(__ATPOSTRUN__);
        }
        function addOnPreRun(e) {
          __ATPRERUN__.unshift(e);
        }
        function addOnInit(e) {
          __ATINIT__.unshift(e);
        }
        function addOnPostRun(e) {
          __ATPOSTRUN__.unshift(e);
        }
        var runDependencies = 0;
        var runDependencyWatcher = null;
        var dependenciesFulfilled = null;
        function getUniqueRunDependency(e) {
          return e;
        }
        function addRunDependency(e) {
          runDependencies++;
          if (Module.monitorRunDependencies) {
            Module.monitorRunDependencies(runDependencies);
          }
        }
        function removeRunDependency(e) {
          runDependencies--;
          if (Module.monitorRunDependencies) {
            Module.monitorRunDependencies(runDependencies);
          }
          if (runDependencies == 0 && (runDependencyWatcher !== null && (clearInterval(runDependencyWatcher), runDependencyWatcher = null), dependenciesFulfilled)) {
            var t = dependenciesFulfilled;
            dependenciesFulfilled = null;
            t();
          }
        }
        function abort(e) {
          if (Module.onAbort) {
            Module.onAbort(e);
          }
          err(e = "Aborted(" + e + ")");
          ABORT = true;
          EXITSTATUS = 1;
          e += ". Build with -sASSERTIONS for more info.";
          throw new WebAssembly.RuntimeError(e);
        }
        var dataURIPrefix = "data:application/octet-stream;base64,";
        var wasmBinaryFile;
        var tempDouble;
        var tempI64;
        function isDataURI(e) {
          return e.startsWith(dataURIPrefix);
        }
        function isFileURI(e) {
          return e.startsWith("file://");
        }
        function getBinary(e) {
          try {
            if (e == wasmBinaryFile && wasmBinary) {
              return new Uint8Array(wasmBinary);
            }
            if (readBinary) {
              return readBinary(e);
            }
            throw "both async and sync fetching of the wasm failed";
          } catch (e) {
            abort(e);
          }
        }
        function getBinaryPromise(e) {
          if (!wasmBinary && (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER)) {
            if (typeof fetch == "function" && !isFileURI(e)) {
              return fetch(e, {
                credentials: "same-origin"
              }).then(t => {
                if (!t.ok) {
                  throw "failed to load wasm binary file at '" + e + "'";
                }
                return t.arrayBuffer();
              }).catch(() => getBinary(e));
            }
            if (readAsync) {
              return new Promise((t, n) => {
                readAsync(e, e => t(new Uint8Array(e)), n);
              });
            }
          }
          return Promise.resolve().then(() => getBinary(e));
        }
        function instantiateArrayBuffer(e, t, n) {
          return getBinaryPromise(e).then(e => WebAssembly.instantiate(e, t)).then(e => e).then(n, e => {
            err("failed to asynchronously prepare wasm: " + e);
            abort(e);
          });
        }
        function instantiateAsync(e, t, n, r) {
          if (e || typeof WebAssembly.instantiateStreaming != "function" || isDataURI(t) || isFileURI(t) || ENVIRONMENT_IS_NODE || typeof fetch != "function") {
            return instantiateArrayBuffer(t, n, r);
          } else {
            return fetch(t, {
              credentials: "same-origin"
            }).then(e => WebAssembly.instantiateStreaming(e, n).then(r, function (e) {
              err("wasm streaming compile failed: " + e);
              err("falling back to ArrayBuffer instantiation");
              return instantiateArrayBuffer(t, n, r);
            }));
          }
        }
        function createWasm() {
          var e = {
            env: wasmImports,
            wasi_snapshot_preview1: wasmImports,
            "GOT.mem": new Proxy(wasmImports, GOTHandler),
            "GOT.func": new Proxy(wasmImports, GOTHandler)
          };
          function t(e, t) {
            var n = e.exports;
            n = relocateExports(n, 1024);
            var r = getDylinkMetadata(t);
            if (r.neededDynlibs) {
              dynamicLibraries = r.neededDynlibs.concat(dynamicLibraries);
            }
            mergeLibSymbols(n, "main");
            Module.asm = n;
            addOnInit(Module.asm.__wasm_call_ctors);
            __RELOC_FUNCS__.push(Module.asm.__wasm_apply_data_relocs);
            removeRunDependency("wasm-instantiate");
            return n;
          }
          addRunDependency("wasm-instantiate");
          if (Module.instantiateWasm) {
            try {
              return Module.instantiateWasm(e, t);
            } catch (e) {
              err("Module.instantiateWasm callback failed with error: " + e);
              return false;
            }
          }
          instantiateAsync(wasmBinary, wasmBinaryFile, e, function (e) {
            t(e.instance, e.module);
          });
          return {};
        }
        wasmBinaryFile = "tree-sitter.wasm";
        if (!isDataURI(wasmBinaryFile)) {
          wasmBinaryFile = locateFile(wasmBinaryFile);
        }
        var ASM_CONSTS = {};
        function ExitStatus(e) {
          this.name = "ExitStatus";
          this.message = "Program terminated with exit(" + e + ")";
          this.status = e;
        }
        var GOT = {};
        var currentModuleWeakSymbols = new Set([]);
        var GOTHandler = {
          get: function (e, t) {
            var n = GOT[t];
            n ||= GOT[t] = new WebAssembly.Global({
              value: "i32",
              mutable: true
            });
            if (!currentModuleWeakSymbols.has(t)) {
              n.required = true;
            }
            return n;
          }
        };
        function callRuntimeCallbacks(e) {
          while (e.length > 0) {
            e.shift()(Module);
          }
        }
        var UTF8Decoder = typeof TextDecoder != "undefined" ? new TextDecoder("utf8") : undefined;
        function UTF8ArrayToString(e, t, n) {
          for (var r = t + n, i = t; e[i] && !(i >= r);) {
            ++i;
          }
          if (i - t > 16 && e.buffer && UTF8Decoder) {
            return UTF8Decoder.decode(e.subarray(t, i));
          }
          var s = "";
          for (; t < i;) {
            var o = e[t++];
            if (o & 128) {
              var a = e[t++] & 63;
              if ((o & 224) != 192) {
                var l = e[t++] & 63;
                if ((o = (o & 240) == 224 ? (o & 15) << 12 | a << 6 | l : (o & 7) << 18 | a << 12 | l << 6 | e[t++] & 63) < 65536) {
                  s += String.fromCharCode(o);
                } else {
                  var c = o - 65536;
                  s += String.fromCharCode(c >> 10 | 55296, c & 1023 | 56320);
                }
              } else {
                s += String.fromCharCode((o & 31) << 6 | a);
              }
            } else {
              s += String.fromCharCode(o);
            }
          }
          return s;
        }
        function getDylinkMetadata(e) {
          var t = 0;
          var n = 0;
          function r() {
            var n = 0;
            var r = 1;
            while (true) {
              var i = e[t++];
              n += (i & 127) * r;
              r *= 128;
              if (!(i & 128)) {
                break;
              }
            }
            return n;
          }
          function i() {
            var n = r();
            return UTF8ArrayToString(e, (t += n) - n, n);
          }
          function s(e, t) {
            if (e) {
              throw new Error(t);
            }
          }
          var o = "dylink.0";
          if (e instanceof WebAssembly.Module) {
            var a = WebAssembly.Module.customSections(e, o);
            if (a.length === 0) {
              o = "dylink";
              a = WebAssembly.Module.customSections(e, o);
            }
            s(a.length === 0, "need dylink section");
            n = (e = new Uint8Array(a[0])).length;
          } else {
            s(new Uint32Array(new Uint8Array(e.subarray(0, 24)).buffer)[0] != 1836278016, "need to see wasm magic number");
            s(e[8] !== 0, "need the dylink section to be first");
            t = 9;
            var l = r();
            n = t + l;
            o = i();
          }
          var c = {
            neededDynlibs: [],
            tlsExports: new Set(),
            weakImports: new Set()
          };
          if (o == "dylink") {
            c.memorySize = r();
            c.memoryAlign = r();
            c.tableSize = r();
            c.tableAlign = r();
            for (var u = r(), d = 0; d < u; ++d) {
              var _ = i();
              c.neededDynlibs.push(_);
            }
          } else {
            for (s(o !== "dylink.0"); t < n;) {
              var h = e[t++];
              var f = r();
              if (h === 1) {
                c.memorySize = r();
                c.memoryAlign = r();
                c.tableSize = r();
                c.tableAlign = r();
              } else if (h === 2) {
                u = r();
                d = 0;
                for (; d < u; ++d) {
                  _ = i();
                  c.neededDynlibs.push(_);
                }
              } else if (h === 3) {
                for (var p = r(); p--;) {
                  var m = i();
                  if (r() & 256) {
                    c.tlsExports.add(m);
                  }
                }
              } else if (h === 4) {
                for (p = r(); p--;) {
                  i();
                  m = i();
                  if ((r() & 3) == 1) {
                    c.weakImports.add(m);
                  }
                }
              } else {
                t += f;
              }
            }
          }
          return c;
        }
        function getValue(e, t = "i8") {
          if (t.endsWith("*")) {
            t = "*";
          }
          switch (t) {
            case "i1":
            case "i8":
              return HEAP8[e | 0];
            case "i16":
              return HEAP16[e >> 1];
            case "i32":
            case "i64":
              return HEAP32[e >> 2];
            case "float":
              return HEAPF32[e >> 2];
            case "double":
              return HEAPF64[e >> 3];
            case "*":
              return HEAPU32[e >> 2];
            default:
              abort("invalid type for getValue: " + t);
          }
        }
        function newDSO(e, t, n) {
          var r = {
            refcount: Infinity,
            name: e,
            exports: n,
            global: true
          };
          LDSO.loadedLibsByName[e] = r;
          if (t != null) {
            LDSO.loadedLibsByHandle[t] = r;
          }
          return r;
        }
        var LDSO = {
          loadedLibsByName: {},
          loadedLibsByHandle: {},
          init: () => newDSO("__main__", 0, wasmImports)
        };
        var ___heap_base = 78144;
        function zeroMemory(e, t) {
          HEAPU8.fill(0, e, e + t);
          return e;
        }
        function getMemory(e) {
          if (runtimeInitialized) {
            return zeroMemory(_malloc(e), e);
          }
          var t = ___heap_base;
          var n = t + e + 15 & -16;
          ___heap_base = n;
          GOT.__heap_base.value = n;
          return t;
        }
        function isInternalSym(e) {
          return ["__cpp_exception", "__c_longjmp", "__wasm_apply_data_relocs", "__dso_handle", "__tls_size", "__tls_align", "__set_stack_limits", "_emscripten_tls_init", "__wasm_init_tls", "__wasm_call_ctors", "__start_em_asm", "__stop_em_asm"].includes(e);
        }
        function uleb128Encode(e, t) {
          if (e < 128) {
            t.push(e);
          } else {
            t.push(e % 128 | 128, e >> 7);
          }
        }
        function sigToWasmTypes(e) {
          var t = {
            i: "i32",
            j: "i32",
            f: "f32",
            d: "f64",
            p: "i32"
          };
          var n = {
            parameters: [],
            results: e[0] == "v" ? [] : [t[e[0]]]
          };
          for (var r = 1; r < e.length; ++r) {
            n.parameters.push(t[e[r]]);
            if (e[r] === "j") {
              n.parameters.push("i32");
            }
          }
          return n;
        }
        function generateFuncType(e, t) {
          var n = e.slice(0, 1);
          var r = e.slice(1);
          var i = {
            i: 127,
            p: 127,
            j: 126,
            f: 125,
            d: 124
          };
          t.push(96);
          uleb128Encode(r.length, t);
          for (var s = 0; s < r.length; ++s) {
            t.push(i[r[s]]);
          }
          if (n == "v") {
            t.push(0);
          } else {
            t.push(1, i[n]);
          }
        }
        function convertJsFunctionToWasm(e, t) {
          if (typeof WebAssembly.Function == "function") {
            return new WebAssembly.Function(sigToWasmTypes(t), e);
          }
          var n = [1];
          generateFuncType(t, n);
          var r = [0, 97, 115, 109, 1, 0, 0, 0, 1];
          uleb128Encode(n.length, r);
          r.push.apply(r, n);
          r.push(2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0);
          var i = new WebAssembly.Module(new Uint8Array(r));
          return new WebAssembly.Instance(i, {
            e: {
              f: e
            }
          }).exports.f;
        }
        var wasmTableMirror = [];
        function getWasmTableEntry(e) {
          var t = wasmTableMirror[e];
          if (!t) {
            if (e >= wasmTableMirror.length) {
              wasmTableMirror.length = e + 1;
            }
            wasmTableMirror[e] = t = wasmTable.get(e);
          }
          return t;
        }
        function updateTableMap(e, t) {
          if (functionsInTableMap) {
            for (var n = e; n < e + t; n++) {
              var r = getWasmTableEntry(n);
              if (r) {
                functionsInTableMap.set(r, n);
              }
            }
          }
        }
        var functionsInTableMap = undefined;
        function getFunctionAddress(e) {
          if (!functionsInTableMap) {
            functionsInTableMap = new WeakMap();
            updateTableMap(0, wasmTable.length);
          }
          return functionsInTableMap.get(e) || 0;
        }
        var freeTableIndexes = [];
        function getEmptyTableSlot() {
          if (freeTableIndexes.length) {
            return freeTableIndexes.pop();
          }
          try {
            wasmTable.grow(1);
          } catch (e) {
            if (!(e instanceof RangeError)) {
              throw e;
            }
            throw "Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.";
          }
          return wasmTable.length - 1;
        }
        function setWasmTableEntry(e, t) {
          wasmTable.set(e, t);
          wasmTableMirror[e] = wasmTable.get(e);
        }
        function addFunction(e, t) {
          var n = getFunctionAddress(e);
          if (n) {
            return n;
          }
          var r = getEmptyTableSlot();
          try {
            setWasmTableEntry(r, e);
          } catch (n) {
            if (!(n instanceof TypeError)) {
              throw n;
            }
            setWasmTableEntry(r, convertJsFunctionToWasm(e, t));
          }
          functionsInTableMap.set(e, r);
          return r;
        }
        function updateGOT(e, t) {
          for (var n in e) {
            if (!isInternalSym(n)) {
              var r = e[n];
              if (n.startsWith("orig$")) {
                n = n.split("$")[1];
                t = true;
              }
              GOT[n] ||= new WebAssembly.Global({
                value: "i32",
                mutable: true
              });
              if (t || GOT[n].value == 0) {
                if (typeof r == "function") {
                  GOT[n].value = addFunction(r);
                } else if (typeof r == "number") {
                  GOT[n].value = r;
                } else {
                  err("unhandled export type for `" + n + "`: " + typeof r);
                }
              }
            }
          }
        }
        function relocateExports(e, t, n) {
          var r = {};
          for (var i in e) {
            var s = e[i];
            if (typeof s == "object") {
              s = s.value;
            }
            if (typeof s == "number") {
              s += t;
            }
            r[i] = s;
          }
          updateGOT(r, n);
          return r;
        }
        function isSymbolDefined(e) {
          var t = wasmImports[e];
          return !!t && !t.stub;
        }
        function resolveGlobalSymbol(e, t = false) {
          var n;
          if (t && "orig$" + e in wasmImports) {
            e = "orig$" + e;
          }
          if (isSymbolDefined(e)) {
            n = wasmImports[e];
          } else if (e.startsWith("invoke_")) {
            n = wasmImports[e] = createInvokeFunction(e.split("_")[1]);
          }
          return {
            sym: n,
            name: e
          };
        }
        function alignMemory(e, t) {
          return Math.ceil(e / t) * t;
        }
        function dynCallLegacy(e, t, n) {
          var r = Module["dynCall_" + e];
          if (n && n.length) {
            return r.apply(null, [t].concat(n));
          } else {
            return r.call(null, t);
          }
        }
        function dynCall(e, t, n) {
          if (e.includes("j")) {
            return dynCallLegacy(e, t, n);
          } else {
            return getWasmTableEntry(t).apply(null, n);
          }
        }
        function createInvokeFunction(e) {
          return function () {
            var t = stackSave();
            try {
              return dynCall(e, arguments[0], Array.prototype.slice.call(arguments, 1));
            } catch (e) {
              stackRestore(t);
              if (e !== e + 0) {
                throw e;
              }
              _setThrew(1, 0);
            }
          };
        }
        function UTF8ToString(e, t) {
          if (e) {
            return UTF8ArrayToString(HEAPU8, e, t);
          } else {
            return "";
          }
        }
        function loadWebAssemblyModule(binary, flags, localScope, handle) {
          var metadata = getDylinkMetadata(binary);
          function loadModule() {
            var firstLoad = !handle || !HEAP8[handle + 8 | 0];
            if (firstLoad) {
              var memAlign = Math.pow(2, metadata.memoryAlign);
              memAlign = Math.max(memAlign, 16);
              var memoryBase = metadata.memorySize ? alignMemory(getMemory(metadata.memorySize + memAlign), memAlign) : 0;
              var tableBase = metadata.tableSize ? wasmTable.length : 0;
              if (handle) {
                HEAP8[handle + 8 | 0] = 1;
                HEAPU32[handle + 12 >> 2] = memoryBase;
                HEAP32[handle + 16 >> 2] = metadata.memorySize;
                HEAPU32[handle + 20 >> 2] = tableBase;
                HEAP32[handle + 24 >> 2] = metadata.tableSize;
              }
            } else {
              memoryBase = HEAPU32[handle + 12 >> 2];
              tableBase = HEAPU32[handle + 20 >> 2];
            }
            var tableGrowthNeeded = tableBase + metadata.tableSize - wasmTable.length;
            var moduleExports;
            function resolveSymbol(e) {
              var t = resolveGlobalSymbol(e).sym;
              if (!t && localScope) {
                t = localScope[e];
              }
              t ||= moduleExports[e];
              return t;
            }
            if (tableGrowthNeeded > 0) {
              wasmTable.grow(tableGrowthNeeded);
            }
            var proxyHandler = {
              get: function (e, t) {
                switch (t) {
                  case "__memory_base":
                    return memoryBase;
                  case "__table_base":
                    return tableBase;
                }
                if (t in wasmImports && !wasmImports[t].stub) {
                  return wasmImports[t];
                } else {
                  if (!(t in e)) {
                    e[t] = function () {
                      n ||= resolveSymbol(t);
                      return n.apply(null, arguments);
                    };
                  }
                  return e[t];
                }
                var n;
              }
            };
            var proxy = new Proxy({}, proxyHandler);
            var info = {
              "GOT.mem": new Proxy({}, GOTHandler),
              "GOT.func": new Proxy({}, GOTHandler),
              env: proxy,
              wasi_snapshot_preview1: proxy
            };
            function postInstantiation(instance) {
              function addEmAsm(addr, body) {
                var args = [];
                for (var arity = 0; arity < 16 && body.indexOf("$" + arity) != -1; arity++) {
                  args.push("$" + arity);
                }
                args = args.join(",");
                var func = "(" + args + " ) => { " + body + "};";
                ASM_CONSTS[start] = eval(func);
              }
              updateTableMap(tableBase, metadata.tableSize);
              moduleExports = relocateExports(instance.exports, memoryBase);
              if (!flags.allowUndefined) {
                reportUndefinedSymbols();
              }
              if ("__start_em_asm" in moduleExports) {
                for (var start = moduleExports.__start_em_asm, stop = moduleExports.__stop_em_asm; start < stop;) {
                  var jsString = UTF8ToString(start);
                  addEmAsm(start, jsString);
                  start = HEAPU8.indexOf(0, start) + 1;
                }
              }
              var applyRelocs = moduleExports.__wasm_apply_data_relocs;
              if (applyRelocs) {
                if (runtimeInitialized) {
                  applyRelocs();
                } else {
                  __RELOC_FUNCS__.push(applyRelocs);
                }
              }
              var init = moduleExports.__wasm_call_ctors;
              if (init) {
                if (runtimeInitialized) {
                  init();
                } else {
                  __ATINIT__.push(init);
                }
              }
              return moduleExports;
            }
            if (flags.loadAsync) {
              if (binary instanceof WebAssembly.Module) {
                var instance = new WebAssembly.Instance(binary, info);
                return Promise.resolve(postInstantiation(instance));
              }
              return WebAssembly.instantiate(binary, info).then(e => postInstantiation(e.instance));
            }
            var module = binary instanceof WebAssembly.Module ? binary : new WebAssembly.Module(binary);
            var instance = new WebAssembly.Instance(module, info);
            return postInstantiation(instance);
          }
          currentModuleWeakSymbols = metadata.weakImports;
          if (flags.loadAsync) {
            return metadata.neededDynlibs.reduce((e, t) => e.then(() => loadDynamicLibrary(t, flags)), Promise.resolve()).then(loadModule);
          } else {
            metadata.neededDynlibs.forEach(e => loadDynamicLibrary(e, flags, localScope));
            return loadModule();
          }
        }
        function mergeLibSymbols(e, t) {
          for (var n in e) {
            if (!e.hasOwnProperty(n)) {
              continue;
            }
            const t = t => {
              if (!isSymbolDefined(t)) {
                wasmImports[t] = e[n];
              }
            };
            t(n);
            const r = "__main_argc_argv";
            if (n == "main") {
              t(r);
            }
            if (n == r) {
              t("main");
            }
            if (n.startsWith("dynCall_") && !Module.hasOwnProperty(n)) {
              Module[n] = e[n];
            }
          }
        }
        function asyncLoad(e, t, n, r) {
          var i = r ? "" : getUniqueRunDependency("al " + e);
          readAsync(e, n => {
            assert(n, "Loading data file \"" + e + "\" failed (no arrayBuffer).");
            t(new Uint8Array(n));
            if (i) {
              removeRunDependency(i);
            }
          }, t => {
            if (!n) {
              throw "Loading data file \"" + e + "\" failed.";
            }
            n();
          });
          if (i) {
            addRunDependency(i);
          }
        }
        function loadDynamicLibrary(e, t = {
          global: true,
          nodelete: true
        }, n, r) {
          var i = LDSO.loadedLibsByName[e];
          if (i) {
            if (t.global && !i.global) {
              i.global = true;
              if (i.exports !== "loading") {
                mergeLibSymbols(i.exports, e);
              }
            }
            if (t.nodelete && i.refcount !== Infinity) {
              i.refcount = Infinity;
            }
            i.refcount++;
            if (r) {
              LDSO.loadedLibsByHandle[r] = i;
            }
            return !t.loadAsync || Promise.resolve(true);
          }
          function s() {
            if (t.fs && t.fs.findObject(e)) {
              var n = t.fs.readFile(e, {
                encoding: "binary"
              });
              if (!(n instanceof Uint8Array)) {
                n = new Uint8Array(n);
              }
              if (t.loadAsync) {
                return Promise.resolve(n);
              } else {
                return n;
              }
            }
            var r = locateFile(e);
            if (t.loadAsync) {
              return new Promise(function (e, t) {
                asyncLoad(r, t => e(t), t);
              });
            }
            if (!readBinary) {
              throw new Error(r + ": file not found, and synchronous loading of external files is not available");
            }
            return readBinary(r);
          }
          function o() {
            if (typeof preloadedWasm != "undefined" && preloadedWasm[e]) {
              var i = preloadedWasm[e];
              if (t.loadAsync) {
                return Promise.resolve(i);
              } else {
                return i;
              }
            }
            if (t.loadAsync) {
              return s().then(e => loadWebAssemblyModule(e, t, n, r));
            } else {
              return loadWebAssemblyModule(s(), t, n, r);
            }
          }
          function a(t) {
            if (i.global) {
              mergeLibSymbols(t, e);
            } else if (n) {
              Object.assign(n, t);
            }
            i.exports = t;
          }
          (i = newDSO(e, r, "loading")).refcount = t.nodelete ? Infinity : 1;
          i.global = t.global;
          if (t.loadAsync) {
            return o().then(e => {
              a(e);
              return true;
            });
          } else {
            a(o());
            return true;
          }
        }
        function reportUndefinedSymbols() {
          for (var e in GOT) {
            if (GOT[e].value == 0) {
              var t = resolveGlobalSymbol(e, true).sym;
              if (!t && !GOT[e].required) {
                continue;
              }
              if (typeof t == "function") {
                GOT[e].value = addFunction(t, t.sig);
              } else {
                if (typeof t != "number") {
                  throw new Error("bad export type for `" + e + "`: " + typeof t);
                }
                GOT[e].value = t;
              }
            }
          }
        }
        function loadDylibs() {
          if (dynamicLibraries.length) {
            addRunDependency("loadDylibs");
            dynamicLibraries.reduce((e, t) => e.then(() => loadDynamicLibrary(t, {
              loadAsync: true,
              global: true,
              nodelete: true,
              allowUndefined: true
            })), Promise.resolve()).then(() => {
              reportUndefinedSymbols();
              removeRunDependency("loadDylibs");
            });
          } else {
            reportUndefinedSymbols();
          }
        }
        function setValue(e, t, n = "i8") {
          if (n.endsWith("*")) {
            n = "*";
          }
          switch (n) {
            case "i1":
            case "i8":
              HEAP8[e | 0] = t;
              break;
            case "i16":
              HEAP16[e >> 1] = t;
              break;
            case "i32":
              HEAP32[e >> 2] = t;
              break;
            case "i64":
              tempI64 = [t >>> 0, (tempDouble = t, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)];
              HEAP32[e >> 2] = tempI64[0];
              HEAP32[e + 4 >> 2] = tempI64[1];
              break;
            case "float":
              HEAPF32[e >> 2] = t;
              break;
            case "double":
              HEAPF64[e >> 3] = t;
              break;
            case "*":
              HEAPU32[e >> 2] = t;
              break;
            default:
              abort("invalid type for setValue: " + n);
          }
        }
        var ___memory_base = new WebAssembly.Global({
          value: "i32",
          mutable: false
        }, 1024);
        var ___stack_pointer = new WebAssembly.Global({
          value: "i32",
          mutable: true
        }, 78144);
        var ___table_base = new WebAssembly.Global({
          value: "i32",
          mutable: false
        }, 1);
        var nowIsMonotonic = true;
        var _emscripten_get_now;
        function __emscripten_get_now_is_monotonic() {
          return nowIsMonotonic;
        }
        function _abort() {
          abort("");
        }
        function _emscripten_date_now() {
          return Date.now();
        }
        function _emscripten_memcpy_big(e, t, n) {
          HEAPU8.copyWithin(e, t, t + n);
        }
        function getHeapMax() {
          return 2147483648;
        }
        function emscripten_realloc_buffer(e) {
          var t = wasmMemory.buffer;
          try {
            wasmMemory.grow(e - t.byteLength + 65535 >>> 16);
            updateMemoryViews();
            return 1;
          } catch (e) {}
        }
        function _emscripten_resize_heap(e) {
          var t = HEAPU8.length;
          e >>>= 0;
          var n;
          var r = getHeapMax();
          if (e > r) {
            return false;
          }
          for (var i = 1; i <= 4; i *= 2) {
            var s = t * (1 + 0.2 / i);
            s = Math.min(s, e + 100663296);
            if (emscripten_realloc_buffer(Math.min(r, (n = Math.max(e, s)) + (65536 - n % 65536) % 65536))) {
              return true;
            }
          }
          return false;
        }
        __emscripten_get_now_is_monotonic.sig = "i";
        _abort.sig = "v";
        _emscripten_date_now.sig = "d";
        _emscripten_get_now = ENVIRONMENT_IS_NODE ? () => {
          var e = process.hrtime();
          return e[0] * 1000 + e[1] / 1000000;
        } : () => performance.now();
        _emscripten_get_now.sig = "d";
        _emscripten_memcpy_big.sig = "vppp";
        _emscripten_resize_heap.sig = "ip";
        var SYSCALLS = {
          DEFAULT_POLLMASK: 5,
          calculateAt: function (e, t, n) {
            if (PATH.isAbs(t)) {
              return t;
            }
            var r;
            r = e === -100 ? FS.cwd() : SYSCALLS.getStreamFromFD(e).path;
            if (t.length == 0) {
              if (!n) {
                throw new FS.ErrnoError(44);
              }
              return r;
            }
            return PATH.join2(r, t);
          },
          doStat: function (e, t, n) {
            try {
              var r = e(t);
            } catch (e) {
              if (e && e.node && PATH.normalize(t) !== PATH.normalize(FS.getPath(e.node))) {
                return -54;
              }
              throw e;
            }
            HEAP32[n >> 2] = r.dev;
            HEAP32[n + 8 >> 2] = r.ino;
            HEAP32[n + 12 >> 2] = r.mode;
            HEAPU32[n + 16 >> 2] = r.nlink;
            HEAP32[n + 20 >> 2] = r.uid;
            HEAP32[n + 24 >> 2] = r.gid;
            HEAP32[n + 28 >> 2] = r.rdev;
            tempI64 = [r.size >>> 0, (tempDouble = r.size, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)];
            HEAP32[n + 40 >> 2] = tempI64[0];
            HEAP32[n + 44 >> 2] = tempI64[1];
            HEAP32[n + 48 >> 2] = 4096;
            HEAP32[n + 52 >> 2] = r.blocks;
            var i = r.atime.getTime();
            var s = r.mtime.getTime();
            var o = r.ctime.getTime();
            tempI64 = [Math.floor(i / 1000) >>> 0, (tempDouble = Math.floor(i / 1000), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)];
            HEAP32[n + 56 >> 2] = tempI64[0];
            HEAP32[n + 60 >> 2] = tempI64[1];
            HEAPU32[n + 64 >> 2] = i % 1000 * 1000;
            tempI64 = [Math.floor(s / 1000) >>> 0, (tempDouble = Math.floor(s / 1000), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)];
            HEAP32[n + 72 >> 2] = tempI64[0];
            HEAP32[n + 76 >> 2] = tempI64[1];
            HEAPU32[n + 80 >> 2] = s % 1000 * 1000;
            tempI64 = [Math.floor(o / 1000) >>> 0, (tempDouble = Math.floor(o / 1000), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)];
            HEAP32[n + 88 >> 2] = tempI64[0];
            HEAP32[n + 92 >> 2] = tempI64[1];
            HEAPU32[n + 96 >> 2] = o % 1000 * 1000;
            tempI64 = [r.ino >>> 0, (tempDouble = r.ino, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)];
            HEAP32[n + 104 >> 2] = tempI64[0];
            HEAP32[n + 108 >> 2] = tempI64[1];
            return 0;
          },
          doMsync: function (e, t, n, r, i) {
            if (!FS.isFile(t.node.mode)) {
              throw new FS.ErrnoError(43);
            }
            if (r & 2) {
              return 0;
            }
            var s = HEAPU8.slice(e, e + n);
            FS.msync(t, s, i, n, r);
          },
          varargs: undefined,
          get: function () {
            SYSCALLS.varargs += 4;
            return HEAP32[SYSCALLS.varargs - 4 >> 2];
          },
          getStr: function (e) {
            return UTF8ToString(e);
          },
          getStreamFromFD: function (e) {
            var t = FS.getStream(e);
            if (!t) {
              throw new FS.ErrnoError(8);
            }
            return t;
          }
        };
        function _fd_close(e) {
          try {
            var t = SYSCALLS.getStreamFromFD(e);
            FS.close(t);
            return 0;
          } catch (e) {
            if (typeof FS == "undefined" || e.name !== "ErrnoError") {
              throw e;
            }
            return e.errno;
          }
        }
        function convertI32PairToI53Checked(e, t) {
          if (t + 2097152 >>> 0 < 4194305 - !!e) {
            return (e >>> 0) + t * 4294967296;
          } else {
            return NaN;
          }
        }
        function _fd_seek(e, t, n, r, i) {
          try {
            var s = convertI32PairToI53Checked(t, n);
            if (isNaN(s)) {
              return 61;
            }
            var o = SYSCALLS.getStreamFromFD(e);
            FS.llseek(o, s, r);
            tempI64 = [o.position >>> 0, (tempDouble = o.position, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)];
            HEAP32[i >> 2] = tempI64[0];
            HEAP32[i + 4 >> 2] = tempI64[1];
            if (o.getdents && s === 0 && r === 0) {
              o.getdents = null;
            }
            return 0;
          } catch (e) {
            if (typeof FS == "undefined" || e.name !== "ErrnoError") {
              throw e;
            }
            return e.errno;
          }
        }
        function doWritev(e, t, n, r) {
          var i = 0;
          for (var s = 0; s < n; s++) {
            var o = HEAPU32[t >> 2];
            var a = HEAPU32[t + 4 >> 2];
            t += 8;
            var l = FS.write(e, HEAP8, o, a, r);
            if (l < 0) {
              return -1;
            }
            i += l;
            if (r !== undefined) {
              r += l;
            }
          }
          return i;
        }
        function _fd_write(e, t, n, r) {
          try {
            var i = doWritev(SYSCALLS.getStreamFromFD(e), t, n);
            HEAPU32[r >> 2] = i;
            return 0;
          } catch (e) {
            if (typeof FS == "undefined" || e.name !== "ErrnoError") {
              throw e;
            }
            return e.errno;
          }
        }
        function _tree_sitter_log_callback(e, t) {
          if (currentLogCallback) {
            const n = UTF8ToString(t);
            currentLogCallback(n, e !== 0);
          }
        }
        function _tree_sitter_parse_callback(e, t, n, r, i) {
          const s = currentParseCallback(t, {
            row: n,
            column: r
          });
          if (typeof s == "string") {
            setValue(i, s.length, "i32");
            stringToUTF16(s, e, 10240);
          } else {
            setValue(i, 0, "i32");
          }
        }
        function _proc_exit(e) {
          EXITSTATUS = e;
          if (!keepRuntimeAlive()) {
            if (Module.onExit) {
              Module.onExit(e);
            }
            ABORT = true;
          }
          quit_(e, new ExitStatus(e));
        }
        function exitJS(e, t) {
          EXITSTATUS = e;
          _proc_exit(e);
        }
        function handleException(e) {
          if (e instanceof ExitStatus || e == "unwind") {
            return EXITSTATUS;
          }
          quit_(1, e);
        }
        function lengthBytesUTF8(e) {
          var t = 0;
          for (var n = 0; n < e.length; ++n) {
            var r = e.charCodeAt(n);
            if (r <= 127) {
              t++;
            } else if (r <= 2047) {
              t += 2;
            } else if (r >= 55296 && r <= 57343) {
              t += 4;
              ++n;
            } else {
              t += 3;
            }
          }
          return t;
        }
        function stringToUTF8Array(e, t, n, r) {
          if (!(r > 0)) {
            return 0;
          }
          var i = n;
          var s = n + r - 1;
          for (var o = 0; o < e.length; ++o) {
            var a = e.charCodeAt(o);
            if (a >= 55296 && a <= 57343) {
              a = 65536 + ((a & 1023) << 10) | e.charCodeAt(++o) & 1023;
            }
            if (a <= 127) {
              if (n >= s) {
                break;
              }
              t[n++] = a;
            } else if (a <= 2047) {
              if (n + 1 >= s) {
                break;
              }
              t[n++] = a >> 6 | 192;
              t[n++] = a & 63 | 128;
            } else if (a <= 65535) {
              if (n + 2 >= s) {
                break;
              }
              t[n++] = a >> 12 | 224;
              t[n++] = a >> 6 & 63 | 128;
              t[n++] = a & 63 | 128;
            } else {
              if (n + 3 >= s) {
                break;
              }
              t[n++] = a >> 18 | 240;
              t[n++] = a >> 12 & 63 | 128;
              t[n++] = a >> 6 & 63 | 128;
              t[n++] = a & 63 | 128;
            }
          }
          t[n] = 0;
          return n - i;
        }
        function stringToUTF8(e, t, n) {
          return stringToUTF8Array(e, HEAPU8, t, n);
        }
        function stringToUTF8OnStack(e) {
          var t = lengthBytesUTF8(e) + 1;
          var n = stackAlloc(t);
          stringToUTF8(e, n, t);
          return n;
        }
        function stringToUTF16(e, t, n = 2147483647) {
          if (n < 2) {
            return 0;
          }
          var r = t;
          for (var i = (n -= 2) < e.length * 2 ? n / 2 : e.length, s = 0; s < i; ++s) {
            var o = e.charCodeAt(s);
            HEAP16[t >> 1] = o;
            t += 2;
          }
          HEAP16[t >> 1] = 0;
          return t - r;
        }
        function AsciiToString(e) {
          var t = "";
          for (;;) {
            var n = HEAPU8[e++ | 0];
            if (!n) {
              return t;
            }
            t += String.fromCharCode(n);
          }
        }
        _fd_close.sig = "ii";
        _fd_seek.sig = "iijip";
        _fd_write.sig = "iippp";
        _proc_exit.sig = "vi";
        var wasmImports = {
          __heap_base: ___heap_base,
          __indirect_function_table: wasmTable,
          __memory_base: ___memory_base,
          __stack_pointer: ___stack_pointer,
          __table_base: ___table_base,
          _emscripten_get_now_is_monotonic: __emscripten_get_now_is_monotonic,
          abort: _abort,
          emscripten_get_now: _emscripten_get_now,
          emscripten_memcpy_big: _emscripten_memcpy_big,
          emscripten_resize_heap: _emscripten_resize_heap,
          fd_close: _fd_close,
          fd_seek: _fd_seek,
          fd_write: _fd_write,
          memory: wasmMemory,
          tree_sitter_log_callback: _tree_sitter_log_callback,
          tree_sitter_parse_callback: _tree_sitter_parse_callback
        };
        var asm = createWasm();
        function ___wasm_call_ctors() {
          return (___wasm_call_ctors = Module.asm.__wasm_call_ctors).apply(null, arguments);
        }
        var ___wasm_apply_data_relocs = Module.___wasm_apply_data_relocs = function () {
          return (___wasm_apply_data_relocs = Module.___wasm_apply_data_relocs = Module.asm.__wasm_apply_data_relocs).apply(null, arguments);
        };
        var _malloc = Module._malloc = function () {
          return (_malloc = Module._malloc = Module.asm.malloc).apply(null, arguments);
        };
        var _calloc = Module._calloc = function () {
          return (_calloc = Module._calloc = Module.asm.calloc).apply(null, arguments);
        };
        var _realloc = Module._realloc = function () {
          return (_realloc = Module._realloc = Module.asm.realloc).apply(null, arguments);
        };
        var _free = Module._free = function () {
          return (_free = Module._free = Module.asm.free).apply(null, arguments);
        };
        var _ts_language_symbol_count = Module._ts_language_symbol_count = function () {
          return (_ts_language_symbol_count = Module._ts_language_symbol_count = Module.asm.ts_language_symbol_count).apply(null, arguments);
        };
        var _ts_language_state_count = Module._ts_language_state_count = function () {
          return (_ts_language_state_count = Module._ts_language_state_count = Module.asm.ts_language_state_count).apply(null, arguments);
        };
        var _ts_language_version = Module._ts_language_version = function () {
          return (_ts_language_version = Module._ts_language_version = Module.asm.ts_language_version).apply(null, arguments);
        };
        var _ts_language_field_count = Module._ts_language_field_count = function () {
          return (_ts_language_field_count = Module._ts_language_field_count = Module.asm.ts_language_field_count).apply(null, arguments);
        };
        var _ts_language_next_state = Module._ts_language_next_state = function () {
          return (_ts_language_next_state = Module._ts_language_next_state = Module.asm.ts_language_next_state).apply(null, arguments);
        };
        var _ts_language_symbol_name = Module._ts_language_symbol_name = function () {
          return (_ts_language_symbol_name = Module._ts_language_symbol_name = Module.asm.ts_language_symbol_name).apply(null, arguments);
        };
        var _ts_language_symbol_for_name = Module._ts_language_symbol_for_name = function () {
          return (_ts_language_symbol_for_name = Module._ts_language_symbol_for_name = Module.asm.ts_language_symbol_for_name).apply(null, arguments);
        };
        var _ts_language_symbol_type = Module._ts_language_symbol_type = function () {
          return (_ts_language_symbol_type = Module._ts_language_symbol_type = Module.asm.ts_language_symbol_type).apply(null, arguments);
        };
        var _ts_language_field_name_for_id = Module._ts_language_field_name_for_id = function () {
          return (_ts_language_field_name_for_id = Module._ts_language_field_name_for_id = Module.asm.ts_language_field_name_for_id).apply(null, arguments);
        };
        var _ts_lookahead_iterator_new = Module._ts_lookahead_iterator_new = function () {
          return (_ts_lookahead_iterator_new = Module._ts_lookahead_iterator_new = Module.asm.ts_lookahead_iterator_new).apply(null, arguments);
        };
        var _ts_lookahead_iterator_delete = Module._ts_lookahead_iterator_delete = function () {
          return (_ts_lookahead_iterator_delete = Module._ts_lookahead_iterator_delete = Module.asm.ts_lookahead_iterator_delete).apply(null, arguments);
        };
        var _ts_lookahead_iterator_reset_state = Module._ts_lookahead_iterator_reset_state = function () {
          return (_ts_lookahead_iterator_reset_state = Module._ts_lookahead_iterator_reset_state = Module.asm.ts_lookahead_iterator_reset_state).apply(null, arguments);
        };
        var _ts_lookahead_iterator_reset = Module._ts_lookahead_iterator_reset = function () {
          return (_ts_lookahead_iterator_reset = Module._ts_lookahead_iterator_reset = Module.asm.ts_lookahead_iterator_reset).apply(null, arguments);
        };
        var _ts_lookahead_iterator_next = Module._ts_lookahead_iterator_next = function () {
          return (_ts_lookahead_iterator_next = Module._ts_lookahead_iterator_next = Module.asm.ts_lookahead_iterator_next).apply(null, arguments);
        };
        var _ts_lookahead_iterator_current_symbol = Module._ts_lookahead_iterator_current_symbol = function () {
          return (_ts_lookahead_iterator_current_symbol = Module._ts_lookahead_iterator_current_symbol = Module.asm.ts_lookahead_iterator_current_symbol).apply(null, arguments);
        };
        var _memset = Module._memset = function () {
          return (_memset = Module._memset = Module.asm.memset).apply(null, arguments);
        };
        var _memcpy = Module._memcpy = function () {
          return (_memcpy = Module._memcpy = Module.asm.memcpy).apply(null, arguments);
        };
        var _ts_parser_delete = Module._ts_parser_delete = function () {
          return (_ts_parser_delete = Module._ts_parser_delete = Module.asm.ts_parser_delete).apply(null, arguments);
        };
        var _ts_parser_reset = Module._ts_parser_reset = function () {
          return (_ts_parser_reset = Module._ts_parser_reset = Module.asm.ts_parser_reset).apply(null, arguments);
        };
        var _ts_parser_set_language = Module._ts_parser_set_language = function () {
          return (_ts_parser_set_language = Module._ts_parser_set_language = Module.asm.ts_parser_set_language).apply(null, arguments);
        };
        var _ts_parser_timeout_micros = Module._ts_parser_timeout_micros = function () {
          return (_ts_parser_timeout_micros = Module._ts_parser_timeout_micros = Module.asm.ts_parser_timeout_micros).apply(null, arguments);
        };
        var _ts_parser_set_timeout_micros = Module._ts_parser_set_timeout_micros = function () {
          return (_ts_parser_set_timeout_micros = Module._ts_parser_set_timeout_micros = Module.asm.ts_parser_set_timeout_micros).apply(null, arguments);
        };
        var _memmove = Module._memmove = function () {
          return (_memmove = Module._memmove = Module.asm.memmove).apply(null, arguments);
        };
        var _memcmp = Module._memcmp = function () {
          return (_memcmp = Module._memcmp = Module.asm.memcmp).apply(null, arguments);
        };
        var _ts_query_new = Module._ts_query_new = function () {
          return (_ts_query_new = Module._ts_query_new = Module.asm.ts_query_new).apply(null, arguments);
        };
        var _ts_query_delete = Module._ts_query_delete = function () {
          return (_ts_query_delete = Module._ts_query_delete = Module.asm.ts_query_delete).apply(null, arguments);
        };
        var _iswspace = Module._iswspace = function () {
          return (_iswspace = Module._iswspace = Module.asm.iswspace).apply(null, arguments);
        };
        var _iswalnum = Module._iswalnum = function () {
          return (_iswalnum = Module._iswalnum = Module.asm.iswalnum).apply(null, arguments);
        };
        var _ts_query_pattern_count = Module._ts_query_pattern_count = function () {
          return (_ts_query_pattern_count = Module._ts_query_pattern_count = Module.asm.ts_query_pattern_count).apply(null, arguments);
        };
        var _ts_query_capture_count = Module._ts_query_capture_count = function () {
          return (_ts_query_capture_count = Module._ts_query_capture_count = Module.asm.ts_query_capture_count).apply(null, arguments);
        };
        var _ts_query_string_count = Module._ts_query_string_count = function () {
          return (_ts_query_string_count = Module._ts_query_string_count = Module.asm.ts_query_string_count).apply(null, arguments);
        };
        var _ts_query_capture_name_for_id = Module._ts_query_capture_name_for_id = function () {
          return (_ts_query_capture_name_for_id = Module._ts_query_capture_name_for_id = Module.asm.ts_query_capture_name_for_id).apply(null, arguments);
        };
        var _ts_query_string_value_for_id = Module._ts_query_string_value_for_id = function () {
          return (_ts_query_string_value_for_id = Module._ts_query_string_value_for_id = Module.asm.ts_query_string_value_for_id).apply(null, arguments);
        };
        var _ts_query_predicates_for_pattern = Module._ts_query_predicates_for_pattern = function () {
          return (_ts_query_predicates_for_pattern = Module._ts_query_predicates_for_pattern = Module.asm.ts_query_predicates_for_pattern).apply(null, arguments);
        };
        var _ts_tree_copy = Module._ts_tree_copy = function () {
          return (_ts_tree_copy = Module._ts_tree_copy = Module.asm.ts_tree_copy).apply(null, arguments);
        };
        var _ts_tree_delete = Module._ts_tree_delete = function () {
          return (_ts_tree_delete = Module._ts_tree_delete = Module.asm.ts_tree_delete).apply(null, arguments);
        };
        var _ts_init = Module._ts_init = function () {
          return (_ts_init = Module._ts_init = Module.asm.ts_init).apply(null, arguments);
        };
        var _ts_parser_new_wasm = Module._ts_parser_new_wasm = function () {
          return (_ts_parser_new_wasm = Module._ts_parser_new_wasm = Module.asm.ts_parser_new_wasm).apply(null, arguments);
        };
        var _ts_parser_enable_logger_wasm = Module._ts_parser_enable_logger_wasm = function () {
          return (_ts_parser_enable_logger_wasm = Module._ts_parser_enable_logger_wasm = Module.asm.ts_parser_enable_logger_wasm).apply(null, arguments);
        };
        var _ts_parser_parse_wasm = Module._ts_parser_parse_wasm = function () {
          return (_ts_parser_parse_wasm = Module._ts_parser_parse_wasm = Module.asm.ts_parser_parse_wasm).apply(null, arguments);
        };
        var _ts_language_type_is_named_wasm = Module._ts_language_type_is_named_wasm = function () {
          return (_ts_language_type_is_named_wasm = Module._ts_language_type_is_named_wasm = Module.asm.ts_language_type_is_named_wasm).apply(null, arguments);
        };
        var _ts_language_type_is_visible_wasm = Module._ts_language_type_is_visible_wasm = function () {
          return (_ts_language_type_is_visible_wasm = Module._ts_language_type_is_visible_wasm = Module.asm.ts_language_type_is_visible_wasm).apply(null, arguments);
        };
        var _ts_tree_root_node_wasm = Module._ts_tree_root_node_wasm = function () {
          return (_ts_tree_root_node_wasm = Module._ts_tree_root_node_wasm = Module.asm.ts_tree_root_node_wasm).apply(null, arguments);
        };
        var _ts_tree_edit_wasm = Module._ts_tree_edit_wasm = function () {
          return (_ts_tree_edit_wasm = Module._ts_tree_edit_wasm = Module.asm.ts_tree_edit_wasm).apply(null, arguments);
        };
        var _ts_tree_get_changed_ranges_wasm = Module._ts_tree_get_changed_ranges_wasm = function () {
          return (_ts_tree_get_changed_ranges_wasm = Module._ts_tree_get_changed_ranges_wasm = Module.asm.ts_tree_get_changed_ranges_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_new_wasm = Module._ts_tree_cursor_new_wasm = function () {
          return (_ts_tree_cursor_new_wasm = Module._ts_tree_cursor_new_wasm = Module.asm.ts_tree_cursor_new_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_delete_wasm = Module._ts_tree_cursor_delete_wasm = function () {
          return (_ts_tree_cursor_delete_wasm = Module._ts_tree_cursor_delete_wasm = Module.asm.ts_tree_cursor_delete_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_reset_wasm = Module._ts_tree_cursor_reset_wasm = function () {
          return (_ts_tree_cursor_reset_wasm = Module._ts_tree_cursor_reset_wasm = Module.asm.ts_tree_cursor_reset_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_reset_to_wasm = Module._ts_tree_cursor_reset_to_wasm = function () {
          return (_ts_tree_cursor_reset_to_wasm = Module._ts_tree_cursor_reset_to_wasm = Module.asm.ts_tree_cursor_reset_to_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_goto_first_child_wasm = Module._ts_tree_cursor_goto_first_child_wasm = function () {
          return (_ts_tree_cursor_goto_first_child_wasm = Module._ts_tree_cursor_goto_first_child_wasm = Module.asm.ts_tree_cursor_goto_first_child_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_goto_last_child_wasm = Module._ts_tree_cursor_goto_last_child_wasm = function () {
          return (_ts_tree_cursor_goto_last_child_wasm = Module._ts_tree_cursor_goto_last_child_wasm = Module.asm.ts_tree_cursor_goto_last_child_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_goto_next_sibling_wasm = Module._ts_tree_cursor_goto_next_sibling_wasm = function () {
          return (_ts_tree_cursor_goto_next_sibling_wasm = Module._ts_tree_cursor_goto_next_sibling_wasm = Module.asm.ts_tree_cursor_goto_next_sibling_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_goto_previous_sibling_wasm = Module._ts_tree_cursor_goto_previous_sibling_wasm = function () {
          return (_ts_tree_cursor_goto_previous_sibling_wasm = Module._ts_tree_cursor_goto_previous_sibling_wasm = Module.asm.ts_tree_cursor_goto_previous_sibling_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_goto_parent_wasm = Module._ts_tree_cursor_goto_parent_wasm = function () {
          return (_ts_tree_cursor_goto_parent_wasm = Module._ts_tree_cursor_goto_parent_wasm = Module.asm.ts_tree_cursor_goto_parent_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_current_node_type_id_wasm = Module._ts_tree_cursor_current_node_type_id_wasm = function () {
          return (_ts_tree_cursor_current_node_type_id_wasm = Module._ts_tree_cursor_current_node_type_id_wasm = Module.asm.ts_tree_cursor_current_node_type_id_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_current_node_state_id_wasm = Module._ts_tree_cursor_current_node_state_id_wasm = function () {
          return (_ts_tree_cursor_current_node_state_id_wasm = Module._ts_tree_cursor_current_node_state_id_wasm = Module.asm.ts_tree_cursor_current_node_state_id_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_current_node_is_named_wasm = Module._ts_tree_cursor_current_node_is_named_wasm = function () {
          return (_ts_tree_cursor_current_node_is_named_wasm = Module._ts_tree_cursor_current_node_is_named_wasm = Module.asm.ts_tree_cursor_current_node_is_named_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_current_node_is_missing_wasm = Module._ts_tree_cursor_current_node_is_missing_wasm = function () {
          return (_ts_tree_cursor_current_node_is_missing_wasm = Module._ts_tree_cursor_current_node_is_missing_wasm = Module.asm.ts_tree_cursor_current_node_is_missing_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_current_node_id_wasm = Module._ts_tree_cursor_current_node_id_wasm = function () {
          return (_ts_tree_cursor_current_node_id_wasm = Module._ts_tree_cursor_current_node_id_wasm = Module.asm.ts_tree_cursor_current_node_id_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_start_position_wasm = Module._ts_tree_cursor_start_position_wasm = function () {
          return (_ts_tree_cursor_start_position_wasm = Module._ts_tree_cursor_start_position_wasm = Module.asm.ts_tree_cursor_start_position_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_end_position_wasm = Module._ts_tree_cursor_end_position_wasm = function () {
          return (_ts_tree_cursor_end_position_wasm = Module._ts_tree_cursor_end_position_wasm = Module.asm.ts_tree_cursor_end_position_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_start_index_wasm = Module._ts_tree_cursor_start_index_wasm = function () {
          return (_ts_tree_cursor_start_index_wasm = Module._ts_tree_cursor_start_index_wasm = Module.asm.ts_tree_cursor_start_index_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_end_index_wasm = Module._ts_tree_cursor_end_index_wasm = function () {
          return (_ts_tree_cursor_end_index_wasm = Module._ts_tree_cursor_end_index_wasm = Module.asm.ts_tree_cursor_end_index_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_current_field_id_wasm = Module._ts_tree_cursor_current_field_id_wasm = function () {
          return (_ts_tree_cursor_current_field_id_wasm = Module._ts_tree_cursor_current_field_id_wasm = Module.asm.ts_tree_cursor_current_field_id_wasm).apply(null, arguments);
        };
        var _ts_tree_cursor_current_node_wasm = Module._ts_tree_cursor_current_node_wasm = function () {
          return (_ts_tree_cursor_current_node_wasm = Module._ts_tree_cursor_current_node_wasm = Module.asm.ts_tree_cursor_current_node_wasm).apply(null, arguments);
        };
        var _ts_node_symbol_wasm = Module._ts_node_symbol_wasm = function () {
          return (_ts_node_symbol_wasm = Module._ts_node_symbol_wasm = Module.asm.ts_node_symbol_wasm).apply(null, arguments);
        };
        var _ts_node_field_name_for_child_wasm = Module._ts_node_field_name_for_child_wasm = function () {
          return (_ts_node_field_name_for_child_wasm = Module._ts_node_field_name_for_child_wasm = Module.asm.ts_node_field_name_for_child_wasm).apply(null, arguments);
        };
        var _ts_node_grammar_symbol_wasm = Module._ts_node_grammar_symbol_wasm = function () {
          return (_ts_node_grammar_symbol_wasm = Module._ts_node_grammar_symbol_wasm = Module.asm.ts_node_grammar_symbol_wasm).apply(null, arguments);
        };
        var _ts_node_child_count_wasm = Module._ts_node_child_count_wasm = function () {
          return (_ts_node_child_count_wasm = Module._ts_node_child_count_wasm = Module.asm.ts_node_child_count_wasm).apply(null, arguments);
        };
        var _ts_node_named_child_count_wasm = Module._ts_node_named_child_count_wasm = function () {
          return (_ts_node_named_child_count_wasm = Module._ts_node_named_child_count_wasm = Module.asm.ts_node_named_child_count_wasm).apply(null, arguments);
        };
        var _ts_node_child_wasm = Module._ts_node_child_wasm = function () {
          return (_ts_node_child_wasm = Module._ts_node_child_wasm = Module.asm.ts_node_child_wasm).apply(null, arguments);
        };
        var _ts_node_named_child_wasm = Module._ts_node_named_child_wasm = function () {
          return (_ts_node_named_child_wasm = Module._ts_node_named_child_wasm = Module.asm.ts_node_named_child_wasm).apply(null, arguments);
        };
        var _ts_node_child_by_field_id_wasm = Module._ts_node_child_by_field_id_wasm = function () {
          return (_ts_node_child_by_field_id_wasm = Module._ts_node_child_by_field_id_wasm = Module.asm.ts_node_child_by_field_id_wasm).apply(null, arguments);
        };
        var _ts_node_next_sibling_wasm = Module._ts_node_next_sibling_wasm = function () {
          return (_ts_node_next_sibling_wasm = Module._ts_node_next_sibling_wasm = Module.asm.ts_node_next_sibling_wasm).apply(null, arguments);
        };
        var _ts_node_prev_sibling_wasm = Module._ts_node_prev_sibling_wasm = function () {
          return (_ts_node_prev_sibling_wasm = Module._ts_node_prev_sibling_wasm = Module.asm.ts_node_prev_sibling_wasm).apply(null, arguments);
        };
        var _ts_node_next_named_sibling_wasm = Module._ts_node_next_named_sibling_wasm = function () {
          return (_ts_node_next_named_sibling_wasm = Module._ts_node_next_named_sibling_wasm = Module.asm.ts_node_next_named_sibling_wasm).apply(null, arguments);
        };
        var _ts_node_prev_named_sibling_wasm = Module._ts_node_prev_named_sibling_wasm = function () {
          return (_ts_node_prev_named_sibling_wasm = Module._ts_node_prev_named_sibling_wasm = Module.asm.ts_node_prev_named_sibling_wasm).apply(null, arguments);
        };
        var _ts_node_parent_wasm = Module._ts_node_parent_wasm = function () {
          return (_ts_node_parent_wasm = Module._ts_node_parent_wasm = Module.asm.ts_node_parent_wasm).apply(null, arguments);
        };
        var _ts_node_descendant_for_index_wasm = Module._ts_node_descendant_for_index_wasm = function () {
          return (_ts_node_descendant_for_index_wasm = Module._ts_node_descendant_for_index_wasm = Module.asm.ts_node_descendant_for_index_wasm).apply(null, arguments);
        };
        var _ts_node_named_descendant_for_index_wasm = Module._ts_node_named_descendant_for_index_wasm = function () {
          return (_ts_node_named_descendant_for_index_wasm = Module._ts_node_named_descendant_for_index_wasm = Module.asm.ts_node_named_descendant_for_index_wasm).apply(null, arguments);
        };
        var _ts_node_descendant_for_position_wasm = Module._ts_node_descendant_for_position_wasm = function () {
          return (_ts_node_descendant_for_position_wasm = Module._ts_node_descendant_for_position_wasm = Module.asm.ts_node_descendant_for_position_wasm).apply(null, arguments);
        };
        var _ts_node_named_descendant_for_position_wasm = Module._ts_node_named_descendant_for_position_wasm = function () {
          return (_ts_node_named_descendant_for_position_wasm = Module._ts_node_named_descendant_for_position_wasm = Module.asm.ts_node_named_descendant_for_position_wasm).apply(null, arguments);
        };
        var _ts_node_start_point_wasm = Module._ts_node_start_point_wasm = function () {
          return (_ts_node_start_point_wasm = Module._ts_node_start_point_wasm = Module.asm.ts_node_start_point_wasm).apply(null, arguments);
        };
        var _ts_node_end_point_wasm = Module._ts_node_end_point_wasm = function () {
          return (_ts_node_end_point_wasm = Module._ts_node_end_point_wasm = Module.asm.ts_node_end_point_wasm).apply(null, arguments);
        };
        var _ts_node_start_index_wasm = Module._ts_node_start_index_wasm = function () {
          return (_ts_node_start_index_wasm = Module._ts_node_start_index_wasm = Module.asm.ts_node_start_index_wasm).apply(null, arguments);
        };
        var _ts_node_end_index_wasm = Module._ts_node_end_index_wasm = function () {
          return (_ts_node_end_index_wasm = Module._ts_node_end_index_wasm = Module.asm.ts_node_end_index_wasm).apply(null, arguments);
        };
        var _ts_node_to_string_wasm = Module._ts_node_to_string_wasm = function () {
          return (_ts_node_to_string_wasm = Module._ts_node_to_string_wasm = Module.asm.ts_node_to_string_wasm).apply(null, arguments);
        };
        var _ts_node_children_wasm = Module._ts_node_children_wasm = function () {
          return (_ts_node_children_wasm = Module._ts_node_children_wasm = Module.asm.ts_node_children_wasm).apply(null, arguments);
        };
        var _ts_node_named_children_wasm = Module._ts_node_named_children_wasm = function () {
          return (_ts_node_named_children_wasm = Module._ts_node_named_children_wasm = Module.asm.ts_node_named_children_wasm).apply(null, arguments);
        };
        var _ts_node_descendants_of_type_wasm = Module._ts_node_descendants_of_type_wasm = function () {
          return (_ts_node_descendants_of_type_wasm = Module._ts_node_descendants_of_type_wasm = Module.asm.ts_node_descendants_of_type_wasm).apply(null, arguments);
        };
        var _ts_node_is_named_wasm = Module._ts_node_is_named_wasm = function () {
          return (_ts_node_is_named_wasm = Module._ts_node_is_named_wasm = Module.asm.ts_node_is_named_wasm).apply(null, arguments);
        };
        var _ts_node_has_changes_wasm = Module._ts_node_has_changes_wasm = function () {
          return (_ts_node_has_changes_wasm = Module._ts_node_has_changes_wasm = Module.asm.ts_node_has_changes_wasm).apply(null, arguments);
        };
        var _ts_node_has_error_wasm = Module._ts_node_has_error_wasm = function () {
          return (_ts_node_has_error_wasm = Module._ts_node_has_error_wasm = Module.asm.ts_node_has_error_wasm).apply(null, arguments);
        };
        var _ts_node_is_error_wasm = Module._ts_node_is_error_wasm = function () {
          return (_ts_node_is_error_wasm = Module._ts_node_is_error_wasm = Module.asm.ts_node_is_error_wasm).apply(null, arguments);
        };
        var _ts_node_is_missing_wasm = Module._ts_node_is_missing_wasm = function () {
          return (_ts_node_is_missing_wasm = Module._ts_node_is_missing_wasm = Module.asm.ts_node_is_missing_wasm).apply(null, arguments);
        };
        var _ts_node_parse_state_wasm = Module._ts_node_parse_state_wasm = function () {
          return (_ts_node_parse_state_wasm = Module._ts_node_parse_state_wasm = Module.asm.ts_node_parse_state_wasm).apply(null, arguments);
        };
        var _ts_node_next_parse_state_wasm = Module._ts_node_next_parse_state_wasm = function () {
          return (_ts_node_next_parse_state_wasm = Module._ts_node_next_parse_state_wasm = Module.asm.ts_node_next_parse_state_wasm).apply(null, arguments);
        };
        var _ts_query_matches_wasm = Module._ts_query_matches_wasm = function () {
          return (_ts_query_matches_wasm = Module._ts_query_matches_wasm = Module.asm.ts_query_matches_wasm).apply(null, arguments);
        };
        var _ts_query_captures_wasm = Module._ts_query_captures_wasm = function () {
          return (_ts_query_captures_wasm = Module._ts_query_captures_wasm = Module.asm.ts_query_captures_wasm).apply(null, arguments);
        };
        function ___errno_location() {
          return (___errno_location = Module.asm.__errno_location).apply(null, arguments);
        }
        var _iswdigit = Module._iswdigit = function () {
          return (_iswdigit = Module._iswdigit = Module.asm.iswdigit).apply(null, arguments);
        };
        var _iswalpha = Module._iswalpha = function () {
          return (_iswalpha = Module._iswalpha = Module.asm.iswalpha).apply(null, arguments);
        };
        var _iswblank = Module._iswblank = function () {
          return (_iswblank = Module._iswblank = Module.asm.iswblank).apply(null, arguments);
        };
        var _iswlower = Module._iswlower = function () {
          return (_iswlower = Module._iswlower = Module.asm.iswlower).apply(null, arguments);
        };
        var _iswupper = Module._iswupper = function () {
          return (_iswupper = Module._iswupper = Module.asm.iswupper).apply(null, arguments);
        };
        var _iswxdigit = Module._iswxdigit = function () {
          return (_iswxdigit = Module._iswxdigit = Module.asm.iswxdigit).apply(null, arguments);
        };
        var _memchr = Module._memchr = function () {
          return (_memchr = Module._memchr = Module.asm.memchr).apply(null, arguments);
        };
        var _strlen = Module._strlen = function () {
          return (_strlen = Module._strlen = Module.asm.strlen).apply(null, arguments);
        };
        var _strcmp = Module._strcmp = function () {
          return (_strcmp = Module._strcmp = Module.asm.strcmp).apply(null, arguments);
        };
        var _strncpy = Module._strncpy = function () {
          return (_strncpy = Module._strncpy = Module.asm.strncpy).apply(null, arguments);
        };
        var _towlower = Module._towlower = function () {
          return (_towlower = Module._towlower = Module.asm.towlower).apply(null, arguments);
        };
        var _towupper = Module._towupper = function () {
          return (_towupper = Module._towupper = Module.asm.towupper).apply(null, arguments);
        };
        function _setThrew() {
          return (_setThrew = Module.asm.setThrew).apply(null, arguments);
        }
        function stackSave() {
          return (stackSave = Module.asm.stackSave).apply(null, arguments);
        }
        function stackRestore() {
          return (stackRestore = Module.asm.stackRestore).apply(null, arguments);
        }
        function stackAlloc() {
          return (stackAlloc = Module.asm.stackAlloc).apply(null, arguments);
        }
        var dynCall_jiji = Module.dynCall_jiji = function () {
          return (dynCall_jiji = Module.dynCall_jiji = Module.asm.dynCall_jiji).apply(null, arguments);
        };
        var _orig$ts_parser_timeout_micros = Module._orig$ts_parser_timeout_micros = function () {
          return (_orig$ts_parser_timeout_micros = Module._orig$ts_parser_timeout_micros = Module.asm.orig$ts_parser_timeout_micros).apply(null, arguments);
        };
        var _orig$ts_parser_set_timeout_micros = Module._orig$ts_parser_set_timeout_micros = function () {
          return (_orig$ts_parser_set_timeout_micros = Module._orig$ts_parser_set_timeout_micros = Module.asm.orig$ts_parser_set_timeout_micros).apply(null, arguments);
        };
        var calledRun;
        function callMain(e = []) {
          var t = resolveGlobalSymbol("main").sym;
          if (t) {
            e.unshift(thisProgram);
            var n = e.length;
            var r = stackAlloc((n + 1) * 4);
            var i = r >> 2;
            e.forEach(e => {
              HEAP32[i++] = stringToUTF8OnStack(e);
            });
            HEAP32[i] = 0;
            try {
              var s = t(n, r);
              exitJS(s, true);
              return s;
            } catch (e) {
              return handleException(e);
            }
          }
        }
        Module.AsciiToString = AsciiToString;
        Module.stringToUTF16 = stringToUTF16;
        dependenciesFulfilled = function e() {
          if (!calledRun) {
            run();
          }
          if (!calledRun) {
            dependenciesFulfilled = e;
          }
        };
        var dylibsLoaded = false;
        function run(e = arguments_) {
          function t() {
            if (!calledRun) {
              calledRun = true;
              Module.calledRun = true;
              if (!ABORT) {
                initRuntime();
                preMain();
                if (Module.onRuntimeInitialized) {
                  Module.onRuntimeInitialized();
                }
                if (shouldRunNow) {
                  callMain(e);
                }
                postRun();
              }
            }
          }
          if (!(runDependencies > 0) && (!!dylibsLoaded || !(loadDylibs(), dylibsLoaded = true, runDependencies > 0))) {
            preRun();
            if (!(runDependencies > 0)) {
              if (Module.setStatus) {
                Module.setStatus("Running...");
                setTimeout(function () {
                  setTimeout(function () {
                    Module.setStatus("");
                  }, 1);
                  t();
                }, 1);
              } else {
                t();
              }
            }
          }
        }
        LDSO.init();
        if (Module.preInit) {
          for (typeof Module.preInit == "function" && (Module.preInit = [Module.preInit]); Module.preInit.length > 0;) {
            Module.preInit.pop()();
          }
        }
        var shouldRunNow = true;
        if (Module.noInitialRun) {
          shouldRunNow = false;
        }
        run();
        const C = Module;
        const INTERNAL = {};
        const SIZE_OF_INT = 4;
        const SIZE_OF_CURSOR = SIZE_OF_INT * 3;
        const SIZE_OF_NODE = SIZE_OF_INT * 5;
        const SIZE_OF_POINT = SIZE_OF_INT * 2;
        const SIZE_OF_RANGE = SIZE_OF_INT * 2 + SIZE_OF_POINT * 2;
        const ZERO_POINT = {
          row: 0,
          column: 0
        };
        const QUERY_WORD_REGEX = /[\w-.]*/g;
        const PREDICATE_STEP_TYPE_CAPTURE = 1;
        const PREDICATE_STEP_TYPE_STRING = 2;
        const LANGUAGE_FUNCTION_REGEX = /^_?tree_sitter_\w+/;
        let VERSION;
        let MIN_COMPATIBLE_VERSION;
        let TRANSFER_BUFFER;
        let currentParseCallback;
        let currentLogCallback;
        class ParserImpl {
          static init() {
            TRANSFER_BUFFER = C._ts_init();
            VERSION = getValue(TRANSFER_BUFFER, "i32");
            MIN_COMPATIBLE_VERSION = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
          }
          initialize() {
            C._ts_parser_new_wasm();
            this[0] = getValue(TRANSFER_BUFFER, "i32");
            this[1] = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
          }
          delete() {
            C._ts_parser_delete(this[0]);
            C._free(this[1]);
            this[0] = 0;
            this[1] = 0;
          }
          setLanguage(e) {
            let t;
            if (e) {
              if (e.constructor !== Language) {
                throw new Error("Argument must be a Language");
              }
              {
                t = e[0];
                const n = C._ts_language_version(t);
                if (n < MIN_COMPATIBLE_VERSION || VERSION < n) {
                  throw new Error(`Incompatible language version ${n}. Compatibility range ${MIN_COMPATIBLE_VERSION} through ${VERSION}.`);
                }
              }
            } else {
              t = 0;
              e = null;
            }
            this.language = e;
            C._ts_parser_set_language(this[0], t);
            return this;
          }
          getLanguage() {
            return this.language;
          }
          parse(e, t, n) {
            if (typeof e == "string") {
              currentParseCallback = (t, n, r) => e.slice(t, r);
            } else {
              if (typeof e != "function") {
                throw new Error("Argument must be a string or a function");
              }
              currentParseCallback = e;
            }
            if (this.logCallback) {
              currentLogCallback = this.logCallback;
              C._ts_parser_enable_logger_wasm(this[0], 1);
            } else {
              currentLogCallback = null;
              C._ts_parser_enable_logger_wasm(this[0], 0);
            }
            let r = 0;
            let i = 0;
            if (n && n.includedRanges) {
              r = n.includedRanges.length;
              i = C._calloc(r, SIZE_OF_RANGE);
              let e = i;
              for (let t = 0; t < r; t++) {
                marshalRange(e, n.includedRanges[t]);
                e += SIZE_OF_RANGE;
              }
            }
            const s = C._ts_parser_parse_wasm(this[0], this[1], t ? t[0] : 0, i, r);
            if (!s) {
              currentParseCallback = null;
              currentLogCallback = null;
              throw new Error("Parsing failed");
            }
            const o = new Tree(INTERNAL, s, this.language, currentParseCallback);
            currentParseCallback = null;
            currentLogCallback = null;
            return o;
          }
          reset() {
            C._ts_parser_reset(this[0]);
          }
          setTimeoutMicros(e) {
            C._ts_parser_set_timeout_micros(this[0], e);
          }
          getTimeoutMicros() {
            return C._ts_parser_timeout_micros(this[0]);
          }
          setLogger(e) {
            if (e) {
              if (typeof e != "function") {
                throw new Error("Logger callback must be a function");
              }
            } else {
              e = null;
            }
            this.logCallback = e;
            return this;
          }
          getLogger() {
            return this.logCallback;
          }
        }
        class Tree {
          constructor(e, t, n, r) {
            assertInternal(e);
            this[0] = t;
            this.language = n;
            this.textCallback = r;
          }
          copy() {
            const e = C._ts_tree_copy(this[0]);
            return new Tree(INTERNAL, e, this.language, this.textCallback);
          }
          delete() {
            C._ts_tree_delete(this[0]);
            this[0] = 0;
          }
          edit(e) {
            marshalEdit(e);
            C._ts_tree_edit_wasm(this[0]);
          }
          get rootNode() {
            C._ts_tree_root_node_wasm(this[0]);
            return unmarshalNode(this);
          }
          getLanguage() {
            return this.language;
          }
          walk() {
            return this.rootNode.walk();
          }
          getChangedRanges(e) {
            if (e.constructor !== Tree) {
              throw new TypeError("Argument must be a Tree");
            }
            C._ts_tree_get_changed_ranges_wasm(this[0], e[0]);
            const t = getValue(TRANSFER_BUFFER, "i32");
            const n = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
            const r = new Array(t);
            if (t > 0) {
              let e = n;
              for (let n = 0; n < t; n++) {
                r[n] = unmarshalRange(e);
                e += SIZE_OF_RANGE;
              }
              C._free(n);
            }
            return r;
          }
        }
        class Node {
          constructor(e, t) {
            assertInternal(e);
            this.tree = t;
          }
          get typeId() {
            marshalNode(this);
            return C._ts_node_symbol_wasm(this.tree[0]);
          }
          get grammarId() {
            marshalNode(this);
            return C._ts_node_grammar_symbol_wasm(this.tree[0]);
          }
          get type() {
            return this.tree.language.types[this.typeId] || "ERROR";
          }
          get grammarType() {
            return this.tree.language.types[this.grammarId] || "ERROR";
          }
          get endPosition() {
            marshalNode(this);
            C._ts_node_end_point_wasm(this.tree[0]);
            return unmarshalPoint(TRANSFER_BUFFER);
          }
          get endIndex() {
            marshalNode(this);
            return C._ts_node_end_index_wasm(this.tree[0]);
          }
          get text() {
            return getText(this.tree, this.startIndex, this.endIndex);
          }
          get parseState() {
            marshalNode(this);
            return C._ts_node_parse_state_wasm(this.tree[0]);
          }
          get nextParseState() {
            marshalNode(this);
            return C._ts_node_next_parse_state_wasm(this.tree[0]);
          }
          isNamed() {
            marshalNode(this);
            return C._ts_node_is_named_wasm(this.tree[0]) === 1;
          }
          hasError() {
            marshalNode(this);
            return C._ts_node_has_error_wasm(this.tree[0]) === 1;
          }
          hasChanges() {
            marshalNode(this);
            return C._ts_node_has_changes_wasm(this.tree[0]) === 1;
          }
          isError() {
            marshalNode(this);
            return C._ts_node_is_error_wasm(this.tree[0]) === 1;
          }
          isMissing() {
            marshalNode(this);
            return C._ts_node_is_missing_wasm(this.tree[0]) === 1;
          }
          equals(e) {
            return this.id === e.id;
          }
          child(e) {
            marshalNode(this);
            C._ts_node_child_wasm(this.tree[0], e);
            return unmarshalNode(this.tree);
          }
          fieldNameForChild(e) {
            marshalNode(this);
            const t = C._ts_node_field_name_for_child_wasm(this.tree[0], e);
            if (t) {
              return AsciiToString(t);
            } else {
              return null;
            }
          }
          namedChild(e) {
            marshalNode(this);
            C._ts_node_named_child_wasm(this.tree[0], e);
            return unmarshalNode(this.tree);
          }
          childForFieldId(e) {
            marshalNode(this);
            C._ts_node_child_by_field_id_wasm(this.tree[0], e);
            return unmarshalNode(this.tree);
          }
          childForFieldName(e) {
            const t = this.tree.language.fields.indexOf(e);
            if (t !== -1) {
              return this.childForFieldId(t);
            }
          }
          get childCount() {
            marshalNode(this);
            return C._ts_node_child_count_wasm(this.tree[0]);
          }
          get namedChildCount() {
            marshalNode(this);
            return C._ts_node_named_child_count_wasm(this.tree[0]);
          }
          get firstChild() {
            return this.child(0);
          }
          get firstNamedChild() {
            return this.namedChild(0);
          }
          get lastChild() {
            return this.child(this.childCount - 1);
          }
          get lastNamedChild() {
            return this.namedChild(this.namedChildCount - 1);
          }
          get children() {
            if (!this._children) {
              marshalNode(this);
              C._ts_node_children_wasm(this.tree[0]);
              const e = getValue(TRANSFER_BUFFER, "i32");
              const t = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
              this._children = new Array(e);
              if (e > 0) {
                let n = t;
                for (let t = 0; t < e; t++) {
                  this._children[t] = unmarshalNode(this.tree, n);
                  n += SIZE_OF_NODE;
                }
                C._free(t);
              }
            }
            return this._children;
          }
          get namedChildren() {
            if (!this._namedChildren) {
              marshalNode(this);
              C._ts_node_named_children_wasm(this.tree[0]);
              const e = getValue(TRANSFER_BUFFER, "i32");
              const t = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
              this._namedChildren = new Array(e);
              if (e > 0) {
                let n = t;
                for (let t = 0; t < e; t++) {
                  this._namedChildren[t] = unmarshalNode(this.tree, n);
                  n += SIZE_OF_NODE;
                }
                C._free(t);
              }
            }
            return this._namedChildren;
          }
          descendantsOfType(e, t, n) {
            if (!Array.isArray(e)) {
              e = [e];
            }
            t ||= ZERO_POINT;
            n ||= ZERO_POINT;
            const r = [];
            const i = this.tree.language.types;
            for (let t = 0, n = i.length; t < n; t++) {
              if (e.includes(i[t])) {
                r.push(t);
              }
            }
            const s = C._malloc(SIZE_OF_INT * r.length);
            for (let e = 0, t = r.length; e < t; e++) {
              setValue(s + e * SIZE_OF_INT, r[e], "i32");
            }
            marshalNode(this);
            C._ts_node_descendants_of_type_wasm(this.tree[0], s, r.length, t.row, t.column, n.row, n.column);
            const o = getValue(TRANSFER_BUFFER, "i32");
            const a = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
            const l = new Array(o);
            if (o > 0) {
              let e = a;
              for (let t = 0; t < o; t++) {
                l[t] = unmarshalNode(this.tree, e);
                e += SIZE_OF_NODE;
              }
            }
            C._free(a);
            C._free(s);
            return l;
          }
          get nextSibling() {
            marshalNode(this);
            C._ts_node_next_sibling_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          get previousSibling() {
            marshalNode(this);
            C._ts_node_prev_sibling_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          get nextNamedSibling() {
            marshalNode(this);
            C._ts_node_next_named_sibling_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          get previousNamedSibling() {
            marshalNode(this);
            C._ts_node_prev_named_sibling_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          get parent() {
            marshalNode(this);
            C._ts_node_parent_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          descendantForIndex(e, t = e) {
            if (typeof e != "number" || typeof t != "number") {
              throw new Error("Arguments must be numbers");
            }
            marshalNode(this);
            const n = TRANSFER_BUFFER + SIZE_OF_NODE;
            setValue(n, e, "i32");
            setValue(n + SIZE_OF_INT, t, "i32");
            C._ts_node_descendant_for_index_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          namedDescendantForIndex(e, t = e) {
            if (typeof e != "number" || typeof t != "number") {
              throw new Error("Arguments must be numbers");
            }
            marshalNode(this);
            const n = TRANSFER_BUFFER + SIZE_OF_NODE;
            setValue(n, e, "i32");
            setValue(n + SIZE_OF_INT, t, "i32");
            C._ts_node_named_descendant_for_index_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          descendantForPosition(e, t = e) {
            if (!isPoint(e) || !isPoint(t)) {
              throw new Error("Arguments must be {row, column} objects");
            }
            marshalNode(this);
            const n = TRANSFER_BUFFER + SIZE_OF_NODE;
            marshalPoint(n, e);
            marshalPoint(n + SIZE_OF_POINT, t);
            C._ts_node_descendant_for_position_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          namedDescendantForPosition(e, t = e) {
            if (!isPoint(e) || !isPoint(t)) {
              throw new Error("Arguments must be {row, column} objects");
            }
            marshalNode(this);
            const n = TRANSFER_BUFFER + SIZE_OF_NODE;
            marshalPoint(n, e);
            marshalPoint(n + SIZE_OF_POINT, t);
            C._ts_node_named_descendant_for_position_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          walk() {
            marshalNode(this);
            C._ts_tree_cursor_new_wasm(this.tree[0]);
            return new TreeCursor(INTERNAL, this.tree);
          }
          toString() {
            marshalNode(this);
            const e = C._ts_node_to_string_wasm(this.tree[0]);
            const t = AsciiToString(e);
            C._free(e);
            return t;
          }
        }
        class TreeCursor {
          constructor(e, t) {
            assertInternal(e);
            this.tree = t;
            unmarshalTreeCursor(this);
          }
          delete() {
            marshalTreeCursor(this);
            C._ts_tree_cursor_delete_wasm(this.tree[0]);
            this[0] = this[1] = this[2] = 0;
          }
          reset(e) {
            marshalNode(e);
            marshalTreeCursor(this, TRANSFER_BUFFER + SIZE_OF_NODE);
            C._ts_tree_cursor_reset_wasm(this.tree[0]);
            unmarshalTreeCursor(this);
          }
          resetTo(e) {
            marshalTreeCursor(this, TRANSFER_BUFFER);
            marshalTreeCursor(e, TRANSFER_BUFFER + SIZE_OF_CURSOR);
            C._ts_tree_cursor_reset_to_wasm(this.tree[0], e.tree[0]);
            unmarshalTreeCursor(this);
          }
          get nodeType() {
            return this.tree.language.types[this.nodeTypeId] || "ERROR";
          }
          get nodeTypeId() {
            marshalTreeCursor(this);
            return C._ts_tree_cursor_current_node_type_id_wasm(this.tree[0]);
          }
          get nodeStateId() {
            marshalTreeCursor(this);
            return C._ts_tree_cursor_current_node_state_id_wasm(this.tree[0]);
          }
          get nodeId() {
            marshalTreeCursor(this);
            return C._ts_tree_cursor_current_node_id_wasm(this.tree[0]);
          }
          get nodeIsNamed() {
            marshalTreeCursor(this);
            return C._ts_tree_cursor_current_node_is_named_wasm(this.tree[0]) === 1;
          }
          get nodeIsMissing() {
            marshalTreeCursor(this);
            return C._ts_tree_cursor_current_node_is_missing_wasm(this.tree[0]) === 1;
          }
          get nodeText() {
            marshalTreeCursor(this);
            const e = C._ts_tree_cursor_start_index_wasm(this.tree[0]);
            const t = C._ts_tree_cursor_end_index_wasm(this.tree[0]);
            return getText(this.tree, e, t);
          }
          get startPosition() {
            marshalTreeCursor(this);
            C._ts_tree_cursor_start_position_wasm(this.tree[0]);
            return unmarshalPoint(TRANSFER_BUFFER);
          }
          get endPosition() {
            marshalTreeCursor(this);
            C._ts_tree_cursor_end_position_wasm(this.tree[0]);
            return unmarshalPoint(TRANSFER_BUFFER);
          }
          get startIndex() {
            marshalTreeCursor(this);
            return C._ts_tree_cursor_start_index_wasm(this.tree[0]);
          }
          get endIndex() {
            marshalTreeCursor(this);
            return C._ts_tree_cursor_end_index_wasm(this.tree[0]);
          }
          currentNode() {
            marshalTreeCursor(this);
            C._ts_tree_cursor_current_node_wasm(this.tree[0]);
            return unmarshalNode(this.tree);
          }
          currentFieldId() {
            marshalTreeCursor(this);
            return C._ts_tree_cursor_current_field_id_wasm(this.tree[0]);
          }
          currentFieldName() {
            return this.tree.language.fields[this.currentFieldId()];
          }
          gotoFirstChild() {
            marshalTreeCursor(this);
            const e = C._ts_tree_cursor_goto_first_child_wasm(this.tree[0]);
            unmarshalTreeCursor(this);
            return e === 1;
          }
          gotoLastChild() {
            marshalTreeCursor(this);
            const e = C._ts_tree_cursor_goto_last_child_wasm(this.tree[0]);
            unmarshalTreeCursor(this);
            return e === 1;
          }
          gotoNextSibling() {
            marshalTreeCursor(this);
            const e = C._ts_tree_cursor_goto_next_sibling_wasm(this.tree[0]);
            unmarshalTreeCursor(this);
            return e === 1;
          }
          gotoPreviousSibling() {
            marshalTreeCursor(this);
            const e = C._ts_tree_cursor_goto_previous_sibling_wasm(this.tree[0]);
            unmarshalTreeCursor(this);
            return e === 1;
          }
          gotoParent() {
            marshalTreeCursor(this);
            const e = C._ts_tree_cursor_goto_parent_wasm(this.tree[0]);
            unmarshalTreeCursor(this);
            return e === 1;
          }
        }
        class Language {
          constructor(e, t) {
            assertInternal(e);
            this[0] = t;
            this.types = new Array(C._ts_language_symbol_count(this[0]));
            for (let e = 0, t = this.types.length; e < t; e++) {
              if (C._ts_language_symbol_type(this[0], e) < 2) {
                this.types[e] = UTF8ToString(C._ts_language_symbol_name(this[0], e));
              }
            }
            this.fields = new Array(C._ts_language_field_count(this[0]) + 1);
            for (let e = 0, t = this.fields.length; e < t; e++) {
              const t = C._ts_language_field_name_for_id(this[0], e);
              this.fields[e] = t !== 0 ? UTF8ToString(t) : null;
            }
          }
          get version() {
            return C._ts_language_version(this[0]);
          }
          get fieldCount() {
            return this.fields.length - 1;
          }
          get stateCount() {
            return C._ts_language_state_count(this[0]);
          }
          fieldIdForName(e) {
            const t = this.fields.indexOf(e);
            if (t !== -1) {
              return t;
            } else {
              return null;
            }
          }
          fieldNameForId(e) {
            return this.fields[e] || null;
          }
          idForNodeType(e, t) {
            const n = lengthBytesUTF8(e);
            const r = C._malloc(n + 1);
            stringToUTF8(e, r, n + 1);
            const i = C._ts_language_symbol_for_name(this[0], r, n, t);
            C._free(r);
            return i || null;
          }
          get nodeTypeCount() {
            return C._ts_language_symbol_count(this[0]);
          }
          nodeTypeForId(e) {
            const t = C._ts_language_symbol_name(this[0], e);
            if (t) {
              return UTF8ToString(t);
            } else {
              return null;
            }
          }
          nodeTypeIsNamed(e) {
            return !!C._ts_language_type_is_named_wasm(this[0], e);
          }
          nodeTypeIsVisible(e) {
            return !!C._ts_language_type_is_visible_wasm(this[0], e);
          }
          nextState(e, t) {
            return C._ts_language_next_state(this[0], e, t);
          }
          lookaheadIterator(e) {
            const t = C._ts_lookahead_iterator_new(this[0], e);
            if (t) {
              return new LookaheadIterable(INTERNAL, t, this);
            }
          }
          query(e) {
            const t = lengthBytesUTF8(e);
            const n = C._malloc(t + 1);
            stringToUTF8(e, n, t + 1);
            const r = C._ts_query_new(this[0], n, t, TRANSFER_BUFFER, TRANSFER_BUFFER + SIZE_OF_INT);
            if (!r) {
              const t = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
              const r = UTF8ToString(n, getValue(TRANSFER_BUFFER, "i32")).length;
              const i = e.substr(r, 100).split("\n")[0];
              let s;
              let o = i.match(QUERY_WORD_REGEX)[0];
              switch (t) {
                case 2:
                  s = new RangeError(`Bad node name '${o}'`);
                  break;
                case 3:
                  s = new RangeError(`Bad field name '${o}'`);
                  break;
                case 4:
                  s = new RangeError(`Bad capture name @${o}`);
                  break;
                case 5:
                  s = new TypeError(`Bad pattern structure at offset ${r}: '${i}'...`);
                  o = "";
                  break;
                default:
                  s = new SyntaxError(`Bad syntax at offset ${r}: '${i}'...`);
                  o = "";
              }
              s.index = r;
              s.length = o.length;
              C._free(n);
              throw s;
            }
            const i = C._ts_query_string_count(r);
            const s = C._ts_query_capture_count(r);
            const o = C._ts_query_pattern_count(r);
            const a = new Array(s);
            const l = new Array(i);
            for (let e = 0; e < s; e++) {
              const t = C._ts_query_capture_name_for_id(r, e, TRANSFER_BUFFER);
              const n = getValue(TRANSFER_BUFFER, "i32");
              a[e] = UTF8ToString(t, n);
            }
            for (let e = 0; e < i; e++) {
              const t = C._ts_query_string_value_for_id(r, e, TRANSFER_BUFFER);
              const n = getValue(TRANSFER_BUFFER, "i32");
              l[e] = UTF8ToString(t, n);
            }
            const c = new Array(o);
            const u = new Array(o);
            const d = new Array(o);
            const _ = new Array(o);
            const h = new Array(o);
            for (let e = 0; e < o; e++) {
              const t = C._ts_query_predicates_for_pattern(r, e, TRANSFER_BUFFER);
              const n = getValue(TRANSFER_BUFFER, "i32");
              _[e] = [];
              h[e] = [];
              const i = [];
              let s = t;
              for (let t = 0; t < n; t++) {
                const t = getValue(s, "i32");
                s += SIZE_OF_INT;
                const n = getValue(s, "i32");
                s += SIZE_OF_INT;
                if (t === PREDICATE_STEP_TYPE_CAPTURE) {
                  i.push({
                    type: "capture",
                    name: a[n]
                  });
                } else if (t === PREDICATE_STEP_TYPE_STRING) {
                  i.push({
                    type: "string",
                    value: l[n]
                  });
                } else if (i.length > 0) {
                  if (i[0].type !== "string") {
                    throw new Error("Predicates must begin with a literal value");
                  }
                  const t = i[0].value;
                  let n;
                  let r = true;
                  let s = true;
                  switch (t) {
                    case "any-not-eq?":
                    case "not-eq?":
                      r = false;
                    case "any-eq?":
                    case "eq?":
                      if (i.length !== 3) {
                        throw new Error(`Wrong number of arguments to \`#${t}\` predicate. Expected 2, got ${i.length - 1}`);
                      }
                      if (i[1].type !== "capture") {
                        throw new Error(`First argument of \`#${t}\` predicate must be a capture. Got "${i[1].value}"`);
                      }
                      s = !t.startsWith("any-");
                      if (i[2].type === "capture") {
                        const t = i[1].name;
                        const n = i[2].name;
                        h[e].push(function (e) {
                          const i = [];
                          const o = [];
                          for (const r of e) {
                            if (r.name === t) {
                              i.push(r.node);
                            }
                            if (r.name === n) {
                              o.push(r.node);
                            }
                          }
                          const a = (e, t, n) => n ? e.text === t.text : e.text !== t.text;
                          if (s) {
                            return i.every(e => o.some(t => a(e, t, r)));
                          } else {
                            return i.some(e => o.some(t => a(e, t, r)));
                          }
                        });
                      } else {
                        n = i[1].name;
                        const t = i[2].value;
                        const o = e => e.text === t;
                        const a = e => e.text !== t;
                        h[e].push(function (e) {
                          const t = [];
                          for (const r of e) {
                            if (r.name === n) {
                              t.push(r.node);
                            }
                          }
                          const i = r ? o : a;
                          if (s) {
                            return t.every(i);
                          } else {
                            return t.some(i);
                          }
                        });
                      }
                      break;
                    case "any-not-match?":
                    case "not-match?":
                      r = false;
                    case "any-match?":
                    case "match?":
                      if (i.length !== 3) {
                        throw new Error(`Wrong number of arguments to \`#${t}\` predicate. Expected 2, got ${i.length - 1}.`);
                      }
                      if (i[1].type !== "capture") {
                        throw new Error(`First argument of \`#${t}\` predicate must be a capture. Got "${i[1].value}".`);
                      }
                      if (i[2].type !== "string") {
                        throw new Error(`Second argument of \`#${t}\` predicate must be a string. Got @${i[2].value}.`);
                      }
                      n = i[1].name;
                      const o = new RegExp(i[2].value);
                      s = !t.startsWith("any-");
                      h[e].push(function (e) {
                        const t = [];
                        for (const r of e) {
                          if (r.name === n) {
                            t.push(r.node.text);
                          }
                        }
                        const i = (e, t) => t ? o.test(e) : !o.test(e);
                        if (t.length === 0) {
                          return !r;
                        } else if (s) {
                          return t.every(e => i(e, r));
                        } else {
                          return t.some(e => i(e, r));
                        }
                      });
                      break;
                    case "set!":
                      if (i.length < 2 || i.length > 3) {
                        throw new Error(`Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${i.length - 1}.`);
                      }
                      if (i.some(e => e.type !== "string")) {
                        throw new Error("Arguments to `#set!` predicate must be a strings.\".");
                      }
                      c[e] ||= {};
                      c[e][i[1].value] = i[2] ? i[2].value : null;
                      break;
                    case "is?":
                    case "is-not?":
                      if (i.length < 2 || i.length > 3) {
                        throw new Error(`Wrong number of arguments to \`#${t}\` predicate. Expected 1 or 2. Got ${i.length - 1}.`);
                      }
                      if (i.some(e => e.type !== "string")) {
                        throw new Error(`Arguments to \`#${t}\` predicate must be a strings.".`);
                      }
                      const a = t === "is?" ? u : d;
                      a[e] ||= {};
                      a[e][i[1].value] = i[2] ? i[2].value : null;
                      break;
                    case "not-any-of?":
                      r = false;
                    case "any-of?":
                      if (i.length < 2) {
                        throw new Error(`Wrong number of arguments to \`#${t}\` predicate. Expected at least 1. Got ${i.length - 1}.`);
                      }
                      if (i[1].type !== "capture") {
                        throw new Error(`First argument of \`#${t}\` predicate must be a capture. Got "${i[1].value}".`);
                      }
                      for (let e = 2; e < i.length; e++) {
                        if (i[e].type !== "string") {
                          throw new Error(`Arguments to \`#${t}\` predicate must be a strings.".`);
                        }
                      }
                      n = i[1].name;
                      const l = i.slice(2).map(e => e.value);
                      h[e].push(function (e) {
                        const t = [];
                        for (const r of e) {
                          if (r.name === n) {
                            t.push(r.node.text);
                          }
                        }
                        if (t.length === 0) {
                          return !r;
                        } else {
                          return t.every(e => l.includes(e)) === r;
                        }
                      });
                      break;
                    default:
                      _[e].push({
                        operator: t,
                        operands: i.slice(1)
                      });
                  }
                  i.length = 0;
                }
              }
              Object.freeze(c[e]);
              Object.freeze(u[e]);
              Object.freeze(d[e]);
            }
            C._free(n);
            return new Query(INTERNAL, r, a, h, _, Object.freeze(c), Object.freeze(u), Object.freeze(d));
          }
          static load(e) {
            let t;
            if (e instanceof Uint8Array) {
              t = Promise.resolve(e);
            } else {
              const n = e;
              if (typeof process != "undefined" && process.versions && process.versions.node) {
                const e = require("./57147.js");
                t = Promise.resolve(e.readFileSync(n));
              } else {
                t = fetch(n).then(e => e.arrayBuffer().then(t => {
                  if (e.ok) {
                    return new Uint8Array(t);
                  }
                  {
                    const n = new TextDecoder("utf-8").decode(t);
                    throw new Error(`Language.load failed with status ${e.status}.\n\n${n}`);
                  }
                }));
              }
            }
            return t.then(e => loadWebAssemblyModule(e, {
              loadAsync: true
            })).then(e => {
              const t = Object.keys(e);
              const n = t.find(e => LANGUAGE_FUNCTION_REGEX.test(e) && !e.includes("external_scanner_"));
              if (!n) {
                console.log(`Couldn't find language function in WASM file. Symbols:\n${JSON.stringify(t, null, 2)}`);
              }
              const r = e[n]();
              return new Language(INTERNAL, r);
            });
          }
        }
        class LookaheadIterable {
          constructor(e, t, n) {
            assertInternal(e);
            this[0] = t;
            this.language = n;
          }
          get currentTypeId() {
            return C._ts_lookahead_iterator_current_symbol(this[0]);
          }
          get currentType() {
            return this.language.types[this.currentTypeId] || "ERROR";
          }
          delete() {
            C._ts_lookahead_iterator_delete(this[0]);
            this[0] = 0;
          }
          resetState(e) {
            return C._ts_lookahead_iterator_reset_state(this[0], e);
          }
          reset(e, t) {
            return !!C._ts_lookahead_iterator_reset(this[0], e[0], t) && (this.language = e, true);
          }
          [Symbol.iterator]() {
            const e = this;
            return {
              next: () => C._ts_lookahead_iterator_next(e[0]) ? {
                done: false,
                value: e.currentType
              } : {
                done: true,
                value: ""
              }
            };
          }
        }
        class Query {
          constructor(e, t, n, r, i, s, o, a) {
            assertInternal(e);
            this[0] = t;
            this.captureNames = n;
            this.textPredicates = r;
            this.predicates = i;
            this.setProperties = s;
            this.assertedProperties = o;
            this.refutedProperties = a;
            this.exceededMatchLimit = false;
          }
          delete() {
            C._ts_query_delete(this[0]);
            this[0] = 0;
          }
          matches(e, t, n, r) {
            t ||= ZERO_POINT;
            n ||= ZERO_POINT;
            r ||= {};
            let i = r.matchLimit;
            if (i === undefined) {
              i = 0;
            } else if (typeof i != "number") {
              throw new Error("Arguments must be numbers");
            }
            marshalNode(e);
            C._ts_query_matches_wasm(this[0], e.tree[0], t.row, t.column, n.row, n.column, i);
            const s = getValue(TRANSFER_BUFFER, "i32");
            const o = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
            const a = getValue(TRANSFER_BUFFER + SIZE_OF_INT * 2, "i32");
            const l = new Array(s);
            this.exceededMatchLimit = !!a;
            let c = 0;
            let u = o;
            for (let t = 0; t < s; t++) {
              const t = getValue(u, "i32");
              u += SIZE_OF_INT;
              const n = getValue(u, "i32");
              u += SIZE_OF_INT;
              const r = new Array(n);
              u = unmarshalCaptures(this, e.tree, u, r);
              if (this.textPredicates[t].every(e => e(r))) {
                l[c] = {
                  pattern: t,
                  captures: r
                };
                const e = this.setProperties[t];
                if (e) {
                  l[c].setProperties = e;
                }
                const n = this.assertedProperties[t];
                if (n) {
                  l[c].assertedProperties = n;
                }
                const i = this.refutedProperties[t];
                if (i) {
                  l[c].refutedProperties = i;
                }
                c++;
              }
            }
            l.length = c;
            C._free(o);
            return l;
          }
          captures(e, t, n, r) {
            t ||= ZERO_POINT;
            n ||= ZERO_POINT;
            r ||= {};
            let i = r.matchLimit;
            if (i === undefined) {
              i = 0;
            } else if (typeof i != "number") {
              throw new Error("Arguments must be numbers");
            }
            marshalNode(e);
            C._ts_query_captures_wasm(this[0], e.tree[0], t.row, t.column, n.row, n.column, i);
            const s = getValue(TRANSFER_BUFFER, "i32");
            const o = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
            const a = getValue(TRANSFER_BUFFER + SIZE_OF_INT * 2, "i32");
            const l = [];
            this.exceededMatchLimit = !!a;
            const c = [];
            let u = o;
            for (let t = 0; t < s; t++) {
              const t = getValue(u, "i32");
              u += SIZE_OF_INT;
              const n = getValue(u, "i32");
              u += SIZE_OF_INT;
              const r = getValue(u, "i32");
              u += SIZE_OF_INT;
              c.length = n;
              u = unmarshalCaptures(this, e.tree, u, c);
              if (this.textPredicates[t].every(e => e(c))) {
                const e = c[r];
                const n = this.setProperties[t];
                if (n) {
                  e.setProperties = n;
                }
                const i = this.assertedProperties[t];
                if (i) {
                  e.assertedProperties = i;
                }
                const s = this.refutedProperties[t];
                if (s) {
                  e.refutedProperties = s;
                }
                l.push(e);
              }
            }
            C._free(o);
            return l;
          }
          predicatesForPattern(e) {
            return this.predicates[e];
          }
          didExceedMatchLimit() {
            return this.exceededMatchLimit;
          }
        }
        function getText(e, t, n) {
          const r = n - t;
          let i = e.textCallback(t, null, n);
          for (t += i.length; t < n;) {
            const r = e.textCallback(t, null, n);
            if (!r || !(r.length > 0)) {
              break;
            }
            t += r.length;
            i += r;
          }
          if (t > n) {
            i = i.slice(0, r);
          }
          return i;
        }
        function unmarshalCaptures(e, t, n, r) {
          for (let i = 0, s = r.length; i < s; i++) {
            const s = getValue(n, "i32");
            const o = unmarshalNode(t, n += SIZE_OF_INT);
            n += SIZE_OF_NODE;
            r[i] = {
              name: e.captureNames[s],
              node: o
            };
          }
          return n;
        }
        function assertInternal(e) {
          if (e !== INTERNAL) {
            throw new Error("Illegal constructor");
          }
        }
        function isPoint(e) {
          return e && typeof e.row == "number" && typeof e.column == "number";
        }
        function marshalNode(e) {
          let t = TRANSFER_BUFFER;
          setValue(t, e.id, "i32");
          t += SIZE_OF_INT;
          setValue(t, e.startIndex, "i32");
          t += SIZE_OF_INT;
          setValue(t, e.startPosition.row, "i32");
          t += SIZE_OF_INT;
          setValue(t, e.startPosition.column, "i32");
          t += SIZE_OF_INT;
          setValue(t, e[0], "i32");
        }
        function unmarshalNode(e, t = TRANSFER_BUFFER) {
          const n = getValue(t, "i32");
          if (n === 0) {
            return null;
          }
          const r = getValue(t += SIZE_OF_INT, "i32");
          const i = getValue(t += SIZE_OF_INT, "i32");
          const s = getValue(t += SIZE_OF_INT, "i32");
          const o = getValue(t += SIZE_OF_INT, "i32");
          const a = new Node(INTERNAL, e);
          a.id = n;
          a.startIndex = r;
          a.startPosition = {
            row: i,
            column: s
          };
          a[0] = o;
          return a;
        }
        function marshalTreeCursor(e, t = TRANSFER_BUFFER) {
          setValue(t + SIZE_OF_INT * 0, e[0], "i32");
          setValue(t + SIZE_OF_INT * 1, e[1], "i32");
          setValue(t + SIZE_OF_INT * 2, e[2], "i32");
        }
        function unmarshalTreeCursor(e) {
          e[0] = getValue(TRANSFER_BUFFER + SIZE_OF_INT * 0, "i32");
          e[1] = getValue(TRANSFER_BUFFER + SIZE_OF_INT * 1, "i32");
          e[2] = getValue(TRANSFER_BUFFER + SIZE_OF_INT * 2, "i32");
        }
        function marshalPoint(e, t) {
          setValue(e, t.row, "i32");
          setValue(e + SIZE_OF_INT, t.column, "i32");
        }
        function unmarshalPoint(e) {
          return {
            row: getValue(e, "i32"),
            column: getValue(e + SIZE_OF_INT, "i32")
          };
        }
        function marshalRange(e, t) {
          marshalPoint(e, t.startPosition);
          marshalPoint(e += SIZE_OF_POINT, t.endPosition);
          setValue(e += SIZE_OF_POINT, t.startIndex, "i32");
          setValue(e += SIZE_OF_INT, t.endIndex, "i32");
          e += SIZE_OF_INT;
        }
        function unmarshalRange(e) {
          const t = {};
          t.startPosition = unmarshalPoint(e);
          e += SIZE_OF_POINT;
          t.endPosition = unmarshalPoint(e);
          e += SIZE_OF_POINT;
          t.startIndex = getValue(e, "i32");
          e += SIZE_OF_INT;
          t.endIndex = getValue(e, "i32");
          return t;
        }
        function marshalEdit(e) {
          let t = TRANSFER_BUFFER;
          marshalPoint(t, e.startPosition);
          t += SIZE_OF_POINT;
          marshalPoint(t, e.oldEndPosition);
          t += SIZE_OF_POINT;
          marshalPoint(t, e.newEndPosition);
          t += SIZE_OF_POINT;
          setValue(t, e.startIndex, "i32");
          t += SIZE_OF_INT;
          setValue(t, e.oldEndIndex, "i32");
          t += SIZE_OF_INT;
          setValue(t, e.newEndIndex, "i32");
          t += SIZE_OF_INT;
        }
        for (const e of Object.getOwnPropertyNames(ParserImpl.prototype)) {
          Object.defineProperty(Parser.prototype, e, {
            value: ParserImpl.prototype[e],
            enumerable: false,
            writable: false
          });
        }
        Parser.Language = Language;
        Module.onRuntimeInitialized = () => {
          ParserImpl.init();
          resolveInitPromise();
        };
      }));
    }
  }
  return Parser;
}();
module.exports = TreeSitter;