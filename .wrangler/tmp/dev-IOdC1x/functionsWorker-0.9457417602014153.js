var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// .wrangler/tmp/pages-IRVfys/functionsWorker-0.9457417602014153.mjs
import { Writable } from "node:stream";
import { EventEmitter } from "node:events";
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
__name2(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name2(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
__name2(notImplemented, "notImplemented");
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");
__name2(notImplementedClass, "notImplementedClass");
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  static {
    __name2(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark2");
  }
  static {
    __name2(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  static {
    __name2(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  static {
    __name2(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  static {
    __name2(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  static {
    __name2(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  static {
    __name2(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto)) {
    if (key !== "constructor" && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      if (desc) {
        Object.defineProperty(performance, key, desc);
      }
    }
  }
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;
var noop_default = Object.assign(() => {
}, { __unenv__: true });
var _console = globalThis.console;
var _ignoreErrors = true;
var _stderr = new Writable();
var _stdout = new Writable();
var log = _console?.log ?? noop_default;
var info = _console?.info ?? log;
var trace = _console?.trace ?? info;
var debug = _console?.debug ?? log;
var table = _console?.table ?? log;
var error = _console?.error ?? log;
var warn = _console?.warn ?? error;
var createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
var clear = _console?.clear ?? noop_default;
var count = _console?.count ?? noop_default;
var countReset = _console?.countReset ?? noop_default;
var dir = _console?.dir ?? noop_default;
var dirxml = _console?.dirxml ?? noop_default;
var group = _console?.group ?? noop_default;
var groupEnd = _console?.groupEnd ?? noop_default;
var groupCollapsed = _console?.groupCollapsed ?? noop_default;
var profile = _console?.profile ?? noop_default;
var profileEnd = _console?.profileEnd ?? noop_default;
var time = _console?.time ?? noop_default;
var timeEnd = _console?.timeEnd ?? noop_default;
var timeLog = _console?.timeLog ?? noop_default;
var timeStamp = _console?.timeStamp ?? noop_default;
var Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
var _times = /* @__PURE__ */ new Map();
var _stdoutErrorHandler = noop_default;
var _stderrErrorHandler = noop_default;
var workerdConsole = globalThis["console"];
var {
  assert,
  clear: clear2,
  // @ts-expect-error undocumented public API
  context,
  count: count2,
  countReset: countReset2,
  // @ts-expect-error undocumented public API
  createTask: createTask2,
  debug: debug2,
  dir: dir2,
  dirxml: dirxml2,
  error: error2,
  group: group2,
  groupCollapsed: groupCollapsed2,
  groupEnd: groupEnd2,
  info: info2,
  log: log2,
  profile: profile2,
  profileEnd: profileEnd2,
  table: table2,
  time: time2,
  timeEnd: timeEnd2,
  timeLog: timeLog2,
  timeStamp: timeStamp2,
  trace: trace2,
  warn: warn2
} = workerdConsole;
Object.assign(workerdConsole, {
  Console,
  _ignoreErrors,
  _stderr,
  _stderrErrorHandler,
  _stdout,
  _stdoutErrorHandler,
  _times
});
var console_default = workerdConsole;
globalThis.console = console_default;
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime2"), "hrtime"), { bigint: /* @__PURE__ */ __name2(/* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint"), "bigint") });
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  static {
    __name2(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  static {
    __name2(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir3, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count3, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};
var NODE_VERSION = "22.14.0";
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "_Process");
  }
  static {
    __name2(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw /* @__PURE__ */ createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw /* @__PURE__ */ createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw /* @__PURE__ */ createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw /* @__PURE__ */ createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw /* @__PURE__ */ createNotImplementedError("process.kill");
  }
  abort() {
    throw /* @__PURE__ */ createNotImplementedError("process.abort");
  }
  dlopen() {
    throw /* @__PURE__ */ createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw /* @__PURE__ */ createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw /* @__PURE__ */ createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw /* @__PURE__ */ createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw /* @__PURE__ */ createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw /* @__PURE__ */ createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw /* @__PURE__ */ createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw /* @__PURE__ */ createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw /* @__PURE__ */ createNotImplementedError("process.openStdin");
  }
  assert() {
    throw /* @__PURE__ */ createNotImplementedError("process.assert");
  }
  binding() {
    throw /* @__PURE__ */ createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name2(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  _channel,
  _debugEnd,
  _debugProcess,
  _disconnect,
  _events,
  _eventsCount,
  _exiting,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _handleQueue,
  _kill,
  _linkedBinding,
  _maxListeners,
  _pendingMessage,
  _preload_modules,
  _rawDebug,
  _send,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  assert: assert2,
  availableMemory,
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  disconnect,
  dlopen,
  domain,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  hrtime: hrtime3,
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  mainModule,
  memoryUsage,
  moduleLoadList,
  nextTick,
  off,
  on,
  once,
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;
globalThis.process = process_default;
var enc = new TextEncoder();
var hex = /* @__PURE__ */ __name2((b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""), "hex");
var sha = /* @__PURE__ */ __name2(async (s) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s))), "sha");
var rand = /* @__PURE__ */ __name2((n) => hex(crypto.getRandomValues(new Uint8Array(n))), "rand");
var json = /* @__PURE__ */ __name2((o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...h } }), "json");
var Err = class extends Error {
  static {
    __name(this, "Err");
  }
  static {
    __name2(this, "Err");
  }
  constructor(s, m) {
    super(m);
    this.s = s;
  }
};
var same = /* @__PURE__ */ __name2((a, b) => {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}, "same");
async function pbk(p, salt) {
  const k = await crypto.subtle.importKey("raw", enc.encode(p), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 1e5 }, k, 256));
}
__name(pbk, "pbk");
__name2(pbk, "pbk");
var txt = /* @__PURE__ */ __name2((v, n) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n), "txt");
var int = /* @__PURE__ */ __name2((v, a, b) => Number.isInteger(v) && v >= a && v <= b ? v : null, "int");
var okId = /* @__PURE__ */ __name2((v) => typeof v === "string" && /^[\w-]{1,64}$/.test(v), "okId");
var DAY = 864e5;
var TYPES = ["sale", "in", "loss", "count"];
var REASONS = ["abime", "perime", "perdu"];
var monthOf = /* @__PURE__ */ __name2((ts) => new Date(ts).toISOString().slice(0, 7), "monthOf");
var mStart = /* @__PURE__ */ __name2((m) => Date.parse(m + "-01T00:00:00Z"), "mStart");
var mAdd = /* @__PURE__ */ __name2((m, d) => {
  const x = new Date(mStart(m));
  x.setUTCMonth(x.getUTCMonth() + d);
  return x.toISOString().slice(0, 7);
}, "mAdd");
async function guard(db, keys) {
  const t = Date.now() - 9e5;
  for (const [k, max] of keys) {
    const r = await db.prepare("SELECT COUNT(*) c FROM attempts WHERE k=? AND t>?").bind(k, t).first();
    if (r.c >= max) throw new Err(429, "Trop d\u2019essais. Attendez 15 minutes.");
  }
}
__name(guard, "guard");
__name2(guard, "guard");
var fail = /* @__PURE__ */ __name2((db, keys) => db.batch([db.prepare("DELETE FROM attempts WHERE t<?").bind(Date.now() - DAY), ...keys.map(([k]) => db.prepare("INSERT INTO attempts VALUES(?,?)").bind(k, Date.now()))]), "fail");
async function saveMedia(db, d, kind) {
  const m = /^data:(image\/(?:jpeg|webp|png)|audio\/(?:webm|mp4|ogg|mpeg|aac))(?:;codecs=[\w.,"-]+)?;base64,([A-Za-z0-9+/=]+)$/.exec(d || "");
  if (!m || !m[1].startsWith(kind) || m[2].length > 7e5) return "";
  const id = rand(16);
  await db.prepare("INSERT INTO media VALUES(?,?,?,?)").bind(id, m[1], m[2], Date.now()).run();
  return "/stock/api/media/" + id;
}
__name(saveMedia, "saveMedia");
__name2(saveMedia, "saveMedia");
async function catalog(db, all) {
  const [p, s] = await db.batch([db.prepare(`SELECT id,name,cat,photo,audio,active,is_new,pos,created_by FROM products ${all ? "" : "WHERE active=1"} ORDER BY pos,rowid`), db.prepare(`SELECT id,product_id,label,price,low,active FROM skus ${all ? "" : "WHERE active=1"} ORDER BY pos,rowid`)]);
  const by = {};
  for (const k of s.results) (by[k.product_id] ??= []).push({ id: k.id, label: k.label, price: k.price, ...all ? { low: k.low, active: k.active } : {} });
  return p.results.map((x) => ({ ...x, skus: by[x.id] || [] })).filter((x) => all || x.skus.length);
}
__name(catalog, "catalog");
__name2(catalog, "catalog");
function apply(st, e, r) {
  const s = st[e.sku_id] ??= { q: 0, known: 0 };
  if (e.type === "in") {
    s.q += e.qty;
    if (r) r.in += e.qty;
  } else if (e.type === "sale") {
    s.q -= e.qty;
    if (r) {
      r.sold += e.qty;
      r.ca += e.qty * e.price;
    }
  } else if (e.type === "loss") {
    s.q -= e.qty;
    if (r) r.lost += e.qty;
  } else {
    const d = e.qty - s.q;
    if (r) {
      if (s.known) r.gap += d;
      else r.start += d;
      r.counted = e.ts;
      r.count = e.qty;
    }
    s.q = e.qty;
    s.known = 1;
  }
}
__name(apply, "apply");
__name2(apply, "apply");
var evs = /* @__PURE__ */ __name2((db, shop, a, b) => db.prepare("SELECT type,sku_id,qty,price,ts FROM events WHERE shop_id=? AND ts>=? AND ts<? AND void=0 ORDER BY ts,n").bind(shop, a, b).all().then((r) => r.results), "evs");
async function stateAt(db, shop, month) {
  const prev = mAdd(month, -1), sn = await db.prepare("SELECT month,data FROM snaps WHERE shop_id=? AND month<=? ORDER BY month DESC LIMIT 1").bind(shop, prev).first();
  const st = sn ? JSON.parse(sn.data) : {};
  if (sn?.month === prev) return st;
  for (const e of await evs(db, shop, sn ? mStart(mAdd(sn.month, 1)) : 0, mStart(month))) apply(st, e);
  if (Date.now() > mStart(month) + DAY) await db.prepare("INSERT OR REPLACE INTO snaps VALUES(?,?,?)").bind(prev, shop, JSON.stringify(st)).run();
  return st;
}
__name(stateAt, "stateAt");
__name2(stateAt, "stateAt");
async function report2(db, shop, a, b) {
  const m = monthOf(a), st = await stateAt(db, shop, m), rows = {};
  if (a > mStart(m)) for (const e of await evs(db, shop, mStart(m), a)) apply(st, e);
  const row = /* @__PURE__ */ __name2((id) => rows[id] ??= { start: st[id]?.q || 0, in: 0, sold: 0, lost: 0, gap: 0, ca: 0, counted: 0, count: null }, "row");
  for (const id in st) row(id);
  for (const e of await evs(db, shop, a, b)) apply(st, e, row(e.sku_id));
  for (const id in rows) {
    rows[id].end = st[id].q;
    rows[id].known = st[id].known;
  }
  return rows;
}
__name(report2, "report2");
__name2(report2, "report");
function periode(per, jour) {
  const d = /^20\d\d-\d\d-\d\d$/.test(jour || "") ? Date.parse(jour + "T00:00:00Z") : NaN;
  if (!Number.isFinite(d)) throw new Err(400, "Date incorrecte.");
  if (per === "jour") return [d, d + DAY];
  if (per === "semaine") {
    const l = d - (new Date(d).getUTCDay() + 6) % 7 * DAY;
    return [l, l + 7 * DAY];
  }
  if (per === "mois") {
    const m = monthOf(d);
    return [mStart(m), mStart(mAdd(m, 1))];
  }
  throw new Err(400, "P\xE9riode incorrecte.");
}
__name(periode, "periode");
__name2(periode, "periode");
var setting = /* @__PURE__ */ __name2(async (db, k) => (await db.prepare("SELECT v FROM settings WHERE k=?").bind(k).first())?.v || "", "setting");
async function rapport(db, s, b) {
  const now = Date.now(), [from, to] = periode(b.per, new Date(now).toISOString().slice(0, 10)), rows = await report2(db, s.shop_id, from, to), lignes = [];
  let jamais = 0;
  for (const p of await catalog(db, true)) for (const k of p.skus) {
    const r = rows[k.id], on2 = p.active && k.active;
    if (on2 && !r?.known) jamais++;
    if (!r || !(r.in || r.sold || r.lost || r.gap || r.known && (on2 || r.start || r.end))) continue;
    lignes.push({ nom: p.name || "Produit \xE0 nommer", format: k.label, prix: k.price, ...r });
  }
  return { per: b.per, from, to, now, shop: s.shop, par: s.name, wa: await setting(db, "wa"), jamais, lignes };
}
__name(rapport, "rapport");
__name2(rapport, "rapport");
var touch = /* @__PURE__ */ __name2((db, shop, ts) => [
  db.prepare("DELETE FROM snaps WHERE shop_id=? AND month>=?").bind(shop, monthOf(ts)),
  db.prepare("INSERT INTO settings VALUES(?,'1') ON CONFLICT(k) DO UPDATE SET v=CAST(v AS INTEGER)+1").bind("v:" + shop)
], "touch");
async function live(db, shop) {
  const v = await setting(db, "v:" + shop), c = await db.prepare("SELECT data FROM snaps WHERE shop_id=? AND month='live'").bind(shop).first();
  if (c) {
    const d = JSON.parse(c.data);
    if (d.v === v) return d.st;
  }
  const m = monthOf(Date.now()), st = await stateAt(db, shop, m);
  for (const e of await evs(db, shop, mStart(m), mStart(mAdd(m, 1)))) apply(st, e);
  await db.prepare("INSERT OR REPLACE INTO snaps VALUES('live',?,?)").bind(shop, JSON.stringify({ v, st })).run();
  return st;
}
__name(live, "live");
__name2(live, "live");
async function sellerOf(req, db) {
  const t = /^Bearer ([a-f0-9]{64})$/.exec(req.headers.get("authorization") || "");
  if (!t) throw new Err(401, "Code demand\xE9");
  const s = await db.prepare("SELECT s.id,s.name,s.shop_id,s.voice,h.name shop FROM tokens t JOIN sellers s ON s.id=t.seller_id JOIN shops h ON h.id=s.shop_id WHERE t.hash=? AND s.active=1").bind(await sha(t[1])).first();
  if (!s) throw new Err(401, "Code demand\xE9");
  return s;
}
__name(sellerOf, "sellerOf");
__name2(sellerOf, "sellerOf");
async function sync(db, s, b) {
  const now = Date.now(), ok = [], refused = [];
  const skew = Number.isFinite(b.now) && Math.abs(now - b.now) > 12e4 ? now - b.now : 0;
  const time3 = /* @__PURE__ */ __name2((t) => {
    t = Number.isFinite(t) ? Math.round(t + skew) : now;
    return t > now || t < now - 90 * DAY ? now : t;
  }, "time");
  for (const p of (Array.isArray(b.products) ? b.products : []).slice(0, 5)) {
    if (!okId(p?.id) || int(p.price, 0, 1e7) === null) {
      refused.push(p?.id);
      continue;
    }
    if (!await db.prepare("SELECT 1 x FROM products WHERE id=?").bind(p.id).first()) {
      const photo = await saveMedia(db, p.photo, "image/"), audio = await saveMedia(db, p.audio, "audio/");
      await db.batch([
        db.prepare("INSERT OR IGNORE INTO products(id,name,cat,photo,audio,is_new,pos,created_by) VALUES(?,?,?,?,?,1,?,?)").bind(p.id, txt(p.name, 60), "Nouveaux", photo, audio, Math.floor(now / 1e3), s.id),
        db.prepare("INSERT OR IGNORE INTO skus(id,product_id,price,pos) VALUES(?,?,?,1)").bind(p.id + "-1", p.id, p.price)
      ]);
    }
    ok.push(p.id);
  }
  const list = (Array.isArray(b.events) ? b.events : []).slice(0, 100);
  if (list.length) {
    const known = new Set((await db.prepare("SELECT id FROM skus").all()).results.map((x) => x.id)), q = [];
    let min = now;
    for (const e of list) {
      if (!okId(e?.id) || !TYPES.includes(e.type) || !known.has(e.sku) || int(e.qty, e.type === "count" ? 0 : 1, 99999) === null) {
        refused.push(e?.id);
        continue;
      }
      const ts = time3(e.ts);
      min = Math.min(min, ts);
      q.push(db.prepare("INSERT OR IGNORE INTO events(id,ts,got,type,shop_id,seller_id,sku_id,qty,price,reason) VALUES(?,?,?,?,?,?,?,?,?,?)").bind(e.id, ts, now, e.type, s.shop_id, s.id, e.sku, e.qty, int(e.price, 0, 1e7) ?? 0, REASONS.includes(e.reason) ? e.reason : ""));
      ok.push(e.id);
    }
    if (q.length) await db.batch([...q, ...touch(db, s.shop_id, min)]);
  }
  for (const id of (Array.isArray(b.voids) ? b.voids : []).slice(0, 100)) {
    if (!okId(id)) continue;
    const e = await db.prepare("SELECT ts,shop_id FROM events WHERE id=? AND seller_id=? AND ts>?").bind(id, s.id, now - 3 * DAY).first();
    if (e) await db.batch([db.prepare("UPDATE events SET void=1,void_by=? WHERE id=? AND void=0").bind(s.id, id), ...touch(db, e.shop_id, e.ts)]);
    ok.push("void:" + id);
  }
  await db.prepare("UPDATE sellers SET last_seen=? WHERE id=?").bind(now, s.id).run();
  const st = await live(db, s.shop_id), stock = {};
  for (const k in st) if (st[k].known) stock[k] = st[k].q;
  return { ok, refused, seller: pub(s), catalog: await catalog(db), stock };
}
__name(sync, "sync");
__name2(sync, "sync");
var pub = /* @__PURE__ */ __name2((s) => ({ id: s.id, name: s.name, shop: s.shop, voice: !!s.voice }), "pub");
async function ownerOk(req, db) {
  const m = /(?:^|;\s*)mr=([a-f0-9]{64})/.exec(req.headers.get("cookie") || "");
  if (!m) return false;
  return !!await db.prepare("SELECT 1 x FROM sessions WHERE hash=? AND exp>?").bind(await sha(m[1]), Date.now()).first();
}
__name(ownerOk, "ownerOk");
__name2(ownerOk, "ownerOk");
async function open(db) {
  const t = rand(32);
  await db.batch([db.prepare("DELETE FROM sessions WHERE exp<?").bind(Date.now()), db.prepare("INSERT INTO sessions VALUES(?,?)").bind(await sha(t), Date.now() + 30 * DAY)]);
  return json({ ok: 1 }, 200, { "set-cookie": `mr=${t}; Path=/stock/api/patron; HttpOnly; Secure; SameSite=Strict; Max-Age=2592000` });
}
__name(open, "open");
__name2(open, "open");
var goodPw = /* @__PURE__ */ __name2((p) => typeof p === "string" && p.length >= 8 && p.length <= 128, "goodPw");
async function patron(req, db, act, b, url, ip) {
  const o = await db.prepare("SELECT * FROM owner WHERE id=1").first(), G = [["o:" + ip, 8]];
  if (act === "etat") return json({ pret: !!o?.hash, ouvert: await ownerOk(req, db) });
  if (act === "activer") {
    if (o?.hash) throw new Err(409, "Le panneau est d\xE9j\xE0 activ\xE9.");
    await guard(db, G);
    if (!o || !same(await sha(txt(b.cle, 40).toUpperCase()), o.setup)) {
      await fail(db, G);
      throw new Err(403, "Cl\xE9 d\u2019activation incorrecte.");
    }
    if (!goodPw(b.mdp)) throw new Err(400, "Le mot de passe doit avoir au moins 8 caract\xE8res.");
    const salt = rand(16), r = await db.prepare("UPDATE owner SET salt=?,hash=?,setup=NULL WHERE id=1 AND hash IS NULL").bind(salt, await pbk(b.mdp, salt)).run();
    if (!r.meta.changes) throw new Err(409, "Le panneau est d\xE9j\xE0 activ\xE9.");
    return open(db);
  }
  if (act === "connexion") {
    await guard(db, G);
    if (!o?.hash || !same(await pbk(String(b.mdp || "").slice(0, 128), o.salt), o.hash)) {
      await fail(db, G);
      throw new Err(403, "Mot de passe incorrect.");
    }
    return open(db);
  }
  if (!await ownerOk(req, db)) throw new Err(401, "Connectez-vous.");
  const run = /* @__PURE__ */ __name2((s, ...a) => db.prepare(s).bind(...a).run(), "run");
  if (act === "deconnexion") {
    await run("DELETE FROM sessions WHERE hash=?", await sha(/mr=([a-f0-9]{64})/.exec(req.headers.get("cookie"))[1]));
    return json({ ok: 1 }, 200, { "set-cookie": "mr=; Path=/stock/api/patron; HttpOnly; Secure; SameSite=Strict; Max-Age=0" });
  }
  if (act === "motdepasse") {
    await guard(db, G);
    if (!same(await pbk(String(b.ancien || "").slice(0, 128), o.salt), o.hash)) {
      await fail(db, G);
      throw new Err(403, "Ancien mot de passe incorrect.");
    }
    if (!goodPw(b.mdp)) throw new Err(400, "Le mot de passe doit avoir au moins 8 caract\xE8res.");
    const salt = rand(16);
    await db.batch([db.prepare("UPDATE owner SET salt=?,hash=? WHERE id=1").bind(salt, await pbk(b.mdp, salt)), db.prepare("DELETE FROM sessions")]);
    return open(db);
  }
  const shops = (await db.prepare("SELECT id,name FROM shops ORDER BY pos").all()).results, month = monthOf(Date.now());
  const shopOk = /* @__PURE__ */ __name2((id) => {
    if (!shops.some((s) => s.id === id)) throw new Err(400, "Boutique inconnue.");
    return id;
  }, "shopOk");
  if (act === "donnees") {
    const stock = {};
    for (const s of shops) stock[s.id] = await report2(db, s.id, ...periode("mois", month + "-01"));
    const d0 = Math.floor(Date.now() / DAY) * DAY;
    const [sel, jours] = await db.batch([
      db.prepare("SELECT id,name,shop_id,voice,active,last_seen FROM sellers ORDER BY active DESC,name"),
      db.prepare(`SELECT shop_id,ts/${DAY} j,SUM(qty*price) ca,SUM(qty) q FROM events WHERE type='sale' AND void=0 AND ts>=? GROUP BY shop_id,j`).bind(d0 - 13 * DAY)
    ]);
    return json({ shops, sellers: sel.results, products: await catalog(db, true), stock, jours: jours.results, wa: await setting(db, "wa"), aujourdhui: d0 / DAY, mois: month });
  }
  if (act === "inventaire") {
    const s = shopOk(url.searchParams.get("shop")), [from, to] = periode(url.searchParams.get("per"), url.searchParams.get("jour"));
    return json({ from, to, rows: await report2(db, s, from, to) });
  }
  if (act === "journal") {
    const j = Date.parse((url.searchParams.get("jour") || "") + "T00:00:00Z");
    if (!Number.isFinite(j)) throw new Err(400, "Jour incorrect.");
    return json({ events: (await db.prepare("SELECT id,ts,type,shop_id,seller_id,sku_id,qty,price,reason,void FROM events WHERE ts>=? AND ts<? ORDER BY ts DESC,n DESC LIMIT 1000").bind(j, j + DAY).all()).results });
  }
  if (req.method !== "POST") throw new Err(404, "Introuvable");
  if (act === "annuler") {
    const e = okId(b.id) && await db.prepare("SELECT ts,shop_id FROM events WHERE id=?").bind(b.id).first();
    if (!e) throw new Err(404, "Introuvable");
    await db.batch([db.prepare("UPDATE events SET void=?,void_by=? WHERE id=?").bind(b.retablir ? 0 : 1, "patron", b.id), ...touch(db, e.shop_id, e.ts)]);
    return json({ ok: 1 });
  }
  if (act === "stock") {
    const shop = shopOk(b.shop), L = Array.isArray(b.items) ? b.items : [], ty = b.type;
    if (!["in", "count", "loss"].includes(ty) || !okId(b.lot) || !L.length || L.length > 300) throw new Err(400, "Rien \xE0 enregistrer.");
    const pr = new Map((await db.prepare("SELECT id,price FROM skus").all()).results.map((x) => [x.id, x.price]));
    if (L.some((x) => !pr.has(x?.sku) || int(x.qty, ty === "count" ? 0 : 1, 99999) === null)) throw new Err(400, "V\xE9rifiez les quantit\xE9s.");
    const t = Date.now();
    await db.batch([...L.map((x, i) => db.prepare("INSERT OR IGNORE INTO events(id,ts,got,type,shop_id,seller_id,sku_id,qty,price,reason) VALUES(?,?,?,?,?,'patron',?,?,?,?)").bind(b.lot + "-" + i, t, t, ty, shop, x.sku, x.qty, pr.get(x.sku), ty === "loss" ? "perdu" : "")), ...touch(db, shop, t)]);
    return json({ ok: L.length });
  }
  if (act === "whatsapp") {
    let n = String(b.wa || "").replace(/\D/g, "").replace(/^00/, "");
    if (n.length === 8) n = "228" + n;
    if (n && (n.length < 10 || n.length > 15)) throw new Err(400, "Num\xE9ro incorrect.");
    await run("INSERT OR REPLACE INTO settings VALUES(?,?)", "wa", n);
    return json({ wa: n });
  }
  if (act === "boutique") {
    const n = txt(b.name, 40);
    if (!n) throw new Err(400, "Donnez un nom.");
    if (b.id) {
      await run("UPDATE shops SET name=? WHERE id=?", n, shopOk(b.id));
      return json({ id: b.id });
    }
    if (shops.length >= 20) throw new Err(400, "20 boutiques au maximum.");
    if (shops.some((s) => s.name.toLowerCase() === n.toLowerCase())) throw new Err(400, "Cette boutique existe d\xE9j\xE0.");
    const id = rand(6);
    await run("INSERT INTO shops VALUES(?,?,?)", id, n, shops.length + 1);
    return json({ id });
  }
  if (act === "vendeuse") {
    const n = txt(b.name, 40);
    if (!n) throw new Err(400, "Donnez un pr\xE9nom.");
    shopOk(b.shop_id);
    const id = okId(b.id) ? b.id : rand(8), on2 = b.active === false ? 0 : 1;
    await run("INSERT INTO sellers(id,name,shop_id,voice,active) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,shop_id=excluded.shop_id,voice=excluded.voice,active=excluded.active", id, n, b.shop_id, b.voice ? 1 : 0, on2);
    if (!on2) await db.batch([db.prepare("DELETE FROM tokens WHERE seller_id=?").bind(id), db.prepare("UPDATE sellers SET code=NULL WHERE id=?").bind(id)]);
    return json({ id });
  }
  if (act === "couper") {
    if (!okId(b.id)) throw new Err(400, "?");
    await db.batch([db.prepare("DELETE FROM tokens WHERE seller_id=?").bind(b.id), db.prepare("UPDATE sellers SET code=NULL WHERE id=?").bind(b.id)]);
    return json({ ok: 1 });
  }
  if (act === "code") {
    let c;
    do {
      c = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");
    } while (await db.prepare("SELECT 1 x FROM sellers WHERE code=? AND code_exp>?").bind(c, Date.now()).first());
    const r = await run("UPDATE sellers SET code=?,code_exp=? WHERE id=? AND active=1", c, Date.now() + DAY, okId(b.id) ? b.id : "");
    if (!r.meta.changes) throw new Err(404, "Vendeuse introuvable.");
    return json({ code: c });
  }
  if (act === "photo") {
    const f = await saveMedia(db, b.photoData, "image/");
    if (!f || !okId(b.id)) throw new Err(400, "Photo non accept\xE9e.");
    await run("UPDATE products SET photo=? WHERE id=?", f, b.id);
    return json({ photo: f });
  }
  if (act === "produit") {
    const n = txt(b.name, 60);
    if (!n) throw new Err(400, "Donnez un nom au produit.");
    const sk = (Array.isArray(b.skus) ? b.skus : []).slice(0, 12);
    if (!sk.some((k) => k.active !== 0) || sk.some((k) => int(k.price, 0, 1e7) === null || int(k.low, 0, 99999) === null)) throw new Err(400, "V\xE9rifiez les prix.");
    const id = okId(b.id) ? b.id : rand(8), photo = b.photoData ? await saveMedia(db, b.photoData, "image/") : "";
    if (b.photoData && !photo) throw new Err(400, "Photo non accept\xE9e.");
    const own = new Set((await db.prepare("SELECT id FROM skus WHERE product_id=?").bind(id).all()).results.map((x) => x.id));
    await db.batch([
      db.prepare(`INSERT INTO products(id,name,cat,photo,active,pos) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,cat=excluded.cat,active=excluded.active,is_new=0,photo=CASE WHEN excluded.photo='' THEN products.photo ELSE excluded.photo END`).bind(id, n, txt(b.cat, 40), photo, b.active === 0 ? 0 : 1, Math.floor(Date.now() / 1e3)),
      ...sk.map((k, i) => own.has(k.id) ? db.prepare("UPDATE skus SET label=?,price=?,low=?,active=?,pos=? WHERE id=?").bind(txt(k.label, 20), k.price, k.low, k.active === 0 ? 0 : 1, i + 1, k.id) : db.prepare("INSERT INTO skus(id,product_id,label,price,low,pos) VALUES(?,?,?,?,?,?)").bind(rand(8), id, txt(k.label, 20), k.price, k.low, i + 1))
    ]);
    return json({ id });
  }
  throw new Err(404, "Introuvable");
}
__name(patron, "patron");
__name2(patron, "patron");
async function onRequest({ request: req, env: env2 }) {
  const db = env2.DB, url = new URL(req.url), p = url.pathname.replace(/^\/stock\/api\/?/, "").split("/"), ip = (await sha("ip:" + (req.headers.get("cf-connecting-ip") || "0"))).slice(0, 24);
  try {
    if (p[0] === "media" && req.method === "GET") {
      const m = /^[a-f0-9]{32}$/.test(p[1] || "") && await db.prepare("SELECT type,data FROM media WHERE id=?").bind(p[1]).first();
      if (!m) throw new Err(404, "Introuvable");
      return new Response(Uint8Array.from(atob(m.data), (c) => c.charCodeAt(0)), { headers: { "content-type": m.type, "cache-control": "public,max-age=31536000,immutable", "x-content-type-options": "nosniff" } });
    }
    let b = {};
    if (req.method === "POST") {
      if (!(req.headers.get("content-type") || "").startsWith("application/json")) throw new Err(415, "Format");
      if (+(req.headers.get("content-length") || 0) > 6e6) throw new Err(413, "Trop lourd");
      b = await req.json().catch(() => null);
      if (!b || typeof b !== "object") throw new Err(400, "Format");
    } else if (req.method !== "GET") throw new Err(405, "Format");
    if (p[0] === "patron") {
      if (["activer", "connexion", "deconnexion", "motdepasse"].includes(p[1]) && req.method !== "POST") throw new Err(405, "Format");
      return await patron(req, db, p[1], b, url, ip);
    }
    if (req.method === "POST" && p[0] === "entrer") {
      const G = [["c:" + ip, 10], ["c:*", 150]];
      await guard(db, G);
      const s = /^\d{6}$/.test(b.code || "") && await db.prepare("SELECT s.id,s.name,s.voice,h.name shop FROM sellers s JOIN shops h ON h.id=s.shop_id WHERE s.code=? AND s.code_exp>? AND s.active=1").bind(b.code, Date.now()).first();
      if (!s) {
        await fail(db, G);
        throw new Err(403, "Ce code ne marche pas.");
      }
      const t = rand(32);
      await db.prepare("INSERT INTO tokens VALUES(?,?,?)").bind(await sha(t), s.id, Date.now()).run();
      return json({ token: t, seller: pub(s) });
    }
    if (req.method === "POST" && p[0] === "sync") return json(await sync(db, await sellerOf(req, db), b));
    if (req.method === "POST" && p[0] === "rapport") return json(await rapport(db, await sellerOf(req, db), b));
    throw new Err(404, "Introuvable");
  } catch (e) {
    if (e instanceof Err) return json({ erreur: e.message }, e.s);
    console.error(e);
    return json({ erreur: "Probl\xE8me du serveur. R\xE9essayez." }, 500);
  }
}
__name(onRequest, "onRequest");
__name2(onRequest, "onRequest");
var routes = [
  {
    routePath: "/stock/api/:path*",
    mountPath: "/stock/api",
    method: "",
    middlewares: [],
    modules: [onRequest]
  }
];
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count3 = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count3--;
          if (count3 === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count3++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count3)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
__name2(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name2(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name2(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name2(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name2(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name2(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open2 = tryConsume("OPEN");
    if (open2) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
__name2(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
__name2(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name2(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
__name2(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
__name2(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
__name2(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
__name2(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
__name2(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
__name2(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
__name2(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");
__name2(pathToRegexp, "pathToRegexp");
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
__name2(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
__name2(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env2, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name2(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context2 = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env: env2,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name2(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context2);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error3) {
      if (isFailOpen) {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error3;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name2((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
var drainBody = /* @__PURE__ */ __name2(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
__name2(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name2(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = pages_template_worker_default;
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
__name2(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
__name2(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env2, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");
__name2(__facade_invoke__, "__facade_invoke__");
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  static {
    __name(this, "___Facade_ScheduledController__");
  }
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name2(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name2(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name2(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
__name2(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name2((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name2((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
__name2(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;

// ../stock/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody2 = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default2 = drainBody2;

// ../stock/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError2(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError2(e.cause)
  };
}
__name(reduceError2, "reduceError");
var jsonError2 = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError2(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default2 = jsonError2;

// .wrangler/tmp/bundle-0KKpZn/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__2 = [
  middleware_ensure_req_body_drained_default2,
  middleware_miniflare3_json_error_default2
];
var middleware_insertion_facade_default2 = middleware_loader_entry_default;

// ../stock/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__2 = [];
function __facade_register__2(...args) {
  __facade_middleware__2.push(...args.flat());
}
__name(__facade_register__2, "__facade_register__");
function __facade_invokeChain__2(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__2(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__2, "__facade_invokeChain__");
function __facade_invoke__2(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__2(request, env2, ctx, dispatch, [
    ...__facade_middleware__2,
    finalMiddleware
  ]);
}
__name(__facade_invoke__2, "__facade_invoke__");

// .wrangler/tmp/bundle-0KKpZn/middleware-loader.entry.ts
var __Facade_ScheduledController__2 = class ___Facade_ScheduledController__2 {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__2)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler2(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__2(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__2(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler2, "wrapExportedHandler");
function wrapWorkerEntrypoint2(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__2(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__2(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint2, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY2;
if (typeof middleware_insertion_facade_default2 === "object") {
  WRAPPED_ENTRY2 = wrapExportedHandler2(middleware_insertion_facade_default2);
} else if (typeof middleware_insertion_facade_default2 === "function") {
  WRAPPED_ENTRY2 = wrapWorkerEntrypoint2(middleware_insertion_facade_default2);
}
var middleware_loader_entry_default2 = WRAPPED_ENTRY2;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__2 as __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default2 as default
};
//# sourceMappingURL=functionsWorker-0.9457417602014153.js.map
