Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JavaCompletionHandler = undefined;
exports.JavaCompletionHandler = class {
  handle(...e) {
    return Promise.resolve(null);
  }
  interestedMessage() {
    return "redhat/completion";
  }
};