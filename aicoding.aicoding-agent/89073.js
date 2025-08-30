Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.InitializeParamsWithConfig = undefined;
exports.InitializeParamsWithConfig = class {
  constructor() {}
  set capabilities(e) {
    this._capabilities = e;
  }
  set processId(e) {
    this._processId = e;
  }
  set rootUri(e) {
    this._rootUri = e;
  }
  getIdeSeries() {
    return this.ideSeries;
  }
  setIdeSeries(e) {
    this.ideSeries = e;
  }
  getIdePlatform() {
    return this.idePlatform;
  }
  setIdePlatform(e) {
    this.idePlatform = e;
  }
  getIdeVersion() {
    return this.ideVersion;
  }
  setIdeVersion(e) {
    this.ideVersion = e;
  }
  getPluginVersion() {
    return this.pluginVersion;
  }
  setPluginVersion(e) {
    this.pluginVersion = e;
  }
  getAllowStatistics() {
    return this.allowStatistics;
  }
  setAllowStatistics(e) {
    this.allowStatistics = e;
  }
  getInferenceMode() {
    return this.inferenceMode;
  }
  setInferenceMode(e) {
    this.inferenceMode = e;
  }
  getAppRoot() {
    return this.appRoot;
  }
  setAppRoot(e) {
    this.appRoot = e;
  }
  getMaxCandidateNum() {
    return this.maxCandidateNum;
  }
  setMaxCandidateNum(e) {
    this.maxCandidateNum = e;
  }
  getPreferredLanguage() {
    return this.preferredLanguage;
  }
  setPreferredLanguage(e) {
    this.preferredLanguage = e;
  }
  getAutoGenerateMemory() {
    return this.isEnableAutoMemory;
  }
  setAutoGenerateMemory(e) {
    this.isEnableAutoMemory = e;
  }
};