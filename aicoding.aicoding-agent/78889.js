var r;
var i;
var s;
var o;
var a;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatSession = exports.developerDefaultValue = exports.chatDefaultValue = undefined;
const l = require("./52426.js");
const c = require("./78262.js");
const u = require("./24106.js");
const d = require("./58694.js");
const _ = require("./37038.js");
const h = require("./96486.js");
const f = require("./77893.js");
exports.chatDefaultValue = {
  historyStack: [],
  CLEAR_CONTEXT_ASK_ANSWER: {
    ...new l.AskAnswer(),
    chatTask: u.ChatTaskEnum.CLEAR_CONTEXT,
    answerStatus: d.ChatAnswerStatus.FINISHED
  },
  HELP_ASK_ANSWER: {
    ...new l.AskAnswer(),
    chatTask: u.ChatTaskEnum.HELP,
    answerStatus: d.ChatAnswerStatus.FINISHED
  }
};
exports.developerDefaultValue = {
  historyStack: [],
  CLEAR_CONTEXT_ASK_ANSWER: {
    ...new l.AskAnswer(),
    chatTask: u.ChatTaskEnum.CLEAR_CONTEXT,
    answerStatus: d.ChatAnswerStatus.FINISHED
  }
};
exports.ChatSession = class {
  constructor(e, n) {
    this[r] = f.Global.activeSession?.[_.SessionTypeEnum.CHAT] || undefined;
    this[i] = f.Global.activeSession?.[_.SessionTypeEnum.DEVELOPER] || undefined;
    this[s] = f.Global.activeSession?.[_.SessionTypeEnum.ASSISTANT] || undefined;
    this[o] = f.Global.activeSession?.[_.SessionTypeEnum.INLINE] || undefined;
    this[a] = undefined;
    if (n) {
      const r = {
        sessionId: n.sessionId,
        historyStack: n?.chatRecords?.map(e => ({
          ...e,
          answerStatus: d.ChatAnswerStatus.FINISHED
        })) || []
      };
      this[e] = e === _.SessionTypeEnum.CHAT ? {
        ...(0, h.cloneDeep)(exports.chatDefaultValue),
        ...r
      } : {
        ...(0, h.cloneDeep)(exports.developerDefaultValue),
        ...r
      };
    } else {
      this[e] = e === _.SessionTypeEnum.CHAT ? {
        ...(0, h.cloneDeep)(exports.chatDefaultValue),
        sessionId: c.CosyUtils.generateUUID()
      } : {
        ...(0, h.cloneDeep)(exports.developerDefaultValue),
        sessionId: c.CosyUtils.generateUUID()
      };
    }
  }
  push(e, t) {
    this[e]?.historyStack.push(t);
  }
  peek(e) {
    if (this[e]) {
      return this[e].historyStack[this[e].historyStack.length - 1];
    } else {
      return null;
    }
  }
  isEmpty(e) {
    return this[e].historyStack.length === 0;
  }
  isNewChatSession(e) {
    return this[e]?.historyStack.length === 0 || this.peek(e)?.chatTask === u.ChatTaskEnum.CLEAR_CONTEXT;
  }
  finishLastAnswer(e) {
    this.lastAnswer(e).answerStatus = d.ChatAnswerStatus.FINISHED;
  }
  terminatedLastAnswer(e) {
    this.lastAnswer(e).answerStatus = d.ChatAnswerStatus.TERMINATED;
  }
  continueLastAnswer(e) {
    this.lastAnswer(e).answerStatus = d.ChatAnswerStatus.CONTINUING;
  }
  isLastAnswerFinished(e) {
    return this.lastAnswer(e).answerStatus === d.ChatAnswerStatus.FINISHED || this.lastAnswer(e).answerStatus === d.ChatAnswerStatus.TERMINATED;
  }
  searchSessionTypeByRequestId(e) {
    if (this[_.SessionTypeEnum.CHAT]?.historyStack.find(t => t.requestId === e)) {
      return _.SessionTypeEnum.CHAT;
    } else if (this[_.SessionTypeEnum.ASSISTANT]?.historyStack.find(t => t.requestId === e)) {
      return _.SessionTypeEnum.ASSISTANT;
    } else {
      return _.SessionTypeEnum.DEVELOPER;
    }
  }
  getChatModeByRequestId(e) {
    if (this[_.SessionTypeEnum.ASSISTANT]?.historyStack.find(t => t.requestId === e)) {
      const t = this[_.SessionTypeEnum.ASSISTANT]?.historyStack.find(t => t.requestId === e);
      return t.mode;
    }
    if (this[_.SessionTypeEnum.CHAT]?.historyStack.find(t => t.requestId === e)) {
      const t = this[_.SessionTypeEnum.CHAT]?.historyStack.find(t => t.requestId === e);
      return t.mode;
    }
    if (this[_.SessionTypeEnum.DEVELOPER]?.historyStack.find(t => t.requestId === e)) {
      const t = this[_.SessionTypeEnum.DEVELOPER]?.historyStack.find(t => t.requestId === e);
      return t.mode;
    }
  }
  deleteHistory(e) {
    const t = this.searchSessionTypeByRequestId(e);
    this[t].historyStack = this[t].historyStack.filter(t => t.requestId !== e);
  }
  lastAnswer(e) {
    return this[e].historyStack[this[e].historyStack.length - 1];
  }
};
r = _.SessionTypeEnum.CHAT;
i = _.SessionTypeEnum.DEVELOPER;
s = _.SessionTypeEnum.ASSISTANT;
o = _.SessionTypeEnum.INLINE;
a = _.SessionTypeEnum.QUEST;