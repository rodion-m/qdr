Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getWikiStatus = async function () {
  try {
    if (r.Global.languageClient) {
      return await r.Global.languageClient.getWikiStatus();
    } else {
      console.warn("LanguageClient not initialized");
      return;
    }
  } catch (e) {
    console.error("Failed to get wiki status:", e);
    throw e;
  }
};
exports.getWikiCatalogs = async function () {
  try {
    if (r.Global.languageClient) {
      return await r.Global.languageClient.getWikiCatalogs();
    } else {
      console.warn("LanguageClient not initialized");
      return;
    }
  } catch (e) {
    console.error("Failed to get wiki catalogs:", e);
    throw e;
  }
};
exports.getWikiContent = async function (e) {
  try {
    if (r.Global.languageClient) {
      return await r.Global.languageClient.getWikiContent(e);
    } else {
      console.warn("LanguageClient not initialized");
      return;
    }
  } catch (e) {
    console.error("Failed to get wiki content:", e);
    throw e;
  }
};
exports.pauseWikiGeneration = async function () {
  try {
    if (r.Global.languageClient) {
      return await r.Global.languageClient.pauseWikiGeneration();
    } else {
      console.warn("LanguageClient not initialized");
      return;
    }
  } catch (e) {
    console.error("Failed to pause wiki generation:", e);
    throw e;
  }
};
exports.startWikiGeneration = async function () {
  try {
    if (r.Global.languageClient) {
      return await r.Global.languageClient.startWikiGeneration();
    } else {
      console.warn("LanguageClient not initialized");
      return;
    }
  } catch (e) {
    console.error("Failed to start wiki generation:", e);
    throw e;
  }
};
exports.regenerateWikiContent = async function (e) {
  try {
    if (r.Global.languageClient) {
      return await r.Global.languageClient.regenerateWikiContent(e);
    } else {
      console.warn("LanguageClient not initialized");
      return;
    }
  } catch (e) {
    console.error("Failed to regenerate wiki content:", e);
    throw e;
  }
};
const r = require("./77893.js");