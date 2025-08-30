Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getUrlConfig = o;
exports.getUrl = a;
exports.getPersonalAccessTokenUrl = function () {
  return a("personalAccessTokenUrl");
};
exports.getAccountRegistrationUrl = function () {
  return a("accountRegistrationUrl");
};
exports.getHomepageUrl = function () {
  return a("homepageUrl");
};
exports.getHelpDocumentationUrl = function () {
  return a("helpDocumentationUrl");
};
exports.getProjectRulesDocUrl = function () {
  return a("projectRulesDocUrl");
};
exports.getMcpUsageDocUrl = function () {
  return a("mcpUsageDocUrl");
};
exports.getMcpFaqDocUrl = function () {
  return a("mcpFaqDocUrl");
};
exports.getProfileSettingsDocUrl = function () {
  return a("profileSettingsDocUrl");
};
exports.getFeedbackUrl = function () {
  return a("feedbackUrl");
};
exports.getForumUrl = function () {
  return a("forumUrl");
};
exports.getGettingStartedUrl = function () {
  return a("gettingStartedUrl");
};
exports.getPricingUrl = function () {
  return a("pricingUrl");
};
exports.getDevopsSearchUrl = function () {
  return a("devopsSearchUrl");
};
exports.getDownloadUrl = function () {
  return a("downloadUrl");
};
exports.getTerminalDocUrl = function () {
  return a("terminalDocUrl");
};
exports.getPolicyUrl = function () {
  return a("policyUrl");
};
exports.getInternationalPolicyUrl = function () {
  return a("internationalPolicyUrl");
};
const r = require("./41809.js");
const i = {
  personalAccessTokenUrl: "https://qoder.com",
  accountRegistrationUrl: "https://qoder.com",
  homepageUrl: "https://qoder.com",
  helpDocumentationUrl: "https://docs.qoder.com",
  projectRulesDocUrl: "https://docs.qoder.com/user-guide/rules",
  mcpUsageDocUrl: "https://docs.qoder.com/user-guide/chat/model-context-protocol",
  mcpFaqDocUrl: "https://docs.qoder.com/troubleshooting/mcp-common-issue",
  profileSettingsDocUrl: "https://qoder.com/privacy-policy",
  terminalDocUrl: "https://docs.qoder.com/troubleshooting/terminal-execution-exceptions",
  feedbackUrl: "https://forum.qoder.com",
  forumUrl: "https://forum.qoder.com/c/feature-requests",
  gettingStartedUrl: "https://docs.qoder.com/quicks-start",
  pricingUrl: "https://qoder.com",
  policyUrl: "https://qoder.com/privacy-policy",
  internationalPolicyUrl: "https://qoder.com",
  devopsSearchUrl: "https://qoder.com",
  downloadUrl: "https://qoder.com/download"
};
const s = {
  personalAccessTokenUrl: "https://account-devops.aliyun.com/settings/personalAccessToken",
  accountRegistrationUrl: "https://www.aliyun.com",
  homepageUrl: "https://tongyi.aliyun.com/lingma",
  helpDocumentationUrl: "https://help.aliyun.com/zh/lingma",
  projectRulesDocUrl: "https://help.aliyun.com/document_detail/2872908.html",
  mcpUsageDocUrl: "https://help.aliyun.com/zh/lingma/use-of-mcp",
  mcpFaqDocUrl: "https://help.aliyun.com/document_detail/2922563.html",
  profileSettingsDocUrl: "https://help.aliyun.com/document_detail/2590617.html",
  terminalDocUrl: "https://help.aliyun.com/document_detail/2881385.html",
  feedbackUrl: "https://survey.aliyun.com/apps/zhiliao/gLgsYL8mB",
  forumUrl: "https://forum.aliyun.com/t/lingma",
  gettingStartedUrl: "https://help.aliyun.com/zh/lingma/getting-started",
  pricingUrl: "https://lingma.aliyun.com/pricing",
  policyUrl: "https://help.aliyun.com/document_detail/2590617.html",
  internationalPolicyUrl: "https://www.alibabacloud.com/help/zh/legal/latest/alibaba-cloud-international-website-product-terms-of-service",
  devopsSearchUrl: "https://devops.aliyun.com/search",
  downloadUrl: "https://tongyi-code.oss-cn-hangzhou.aliyuncs.com/vscode/tongyi-lingma-latest.vsix"
};
function o() {
  if ((0, r.isQIDE)()) {
    return i;
  } else {
    return s;
  }
}
function a(e) {
  return o()[e];
}