Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NextEditSuggestionAction = undefined;
const r = require("./78262.js");
const i = require("./86564.js");
exports.NextEditSuggestionAction = class {
  constructor(e) {
    this.nextEditActions = [];
    this.currentActionIndex = 0;
    this.totalOffset = 0;
    this.id = e || this.generateSessionId();
    this.currentActionIndex = 0;
  }
  generateSessionId() {
    return r.CosyUtils.generateUUID();
  }
  getId() {
    return this.id;
  }
  addNextEditAction(e) {
    this.nextEditActions.push(e);
  }
  getCurrentNextEditAction() {
    if (this.nextEditActions.length > 0) {
      return this.nextEditActions[0];
    } else {
      return null;
    }
  }
  removeCurrentNextEditAction() {
    if (this.nextEditActions.length > 0) {
      this.nextEditActions.shift();
    }
  }
  getNextEditActions() {
    return this.nextEditActions;
  }
  updateNextEditPosition(e) {
    const t = this.getCurrentNextEditAction();
    const n = this.nextEditActions[1];
    if (t && n) {
      const r = t.data.content.split("\n").length - (t.data.editRange.end.line - t.data.editRange.start.line);
      this.totalOffset += r;
      if (n.action === i.NextEditAction.NextEdit) {
        this.currentActionIndex += 1;
        const e = this.nextEditActions[1];
        const t = e.data.editRange;
        const n = t.start.line + this.totalOffset;
        const r = t.end.line + this.totalOffset;
        this.nextEditActions.splice(0, 2, {
          ...e,
          data: {
            ...e.data,
            editRange: {
              start: {
                line: n
              },
              end: {
                line: r
              }
            }
          }
        });
        return {
          lineNumber: n,
          column: 0
        };
      }
      if (n.action === i.NextEditAction.TriggerEdit) {
        if (n.data.type === "specify_caret") {
          const e = n.data.row + this.totalOffset;
          this.nextEditActions.splice(0, 2, {
            ...n,
            data: {
              ...n.data,
              row: e,
              column: n.data.column || 0
            }
          });
          return {
            lineNumber: e,
            column: n.data.column || 0
          };
        }
        if (n.data.type === "current_caret" && e) {
          const t = e + this.totalOffset;
          this.nextEditActions.splice(0, 2, {
            ...n,
            data: {
              ...n.data,
              row: t,
              column: n.data.column || 0
            }
          });
          return {
            lineNumber: t,
            column: n.data.column || 0
          };
        }
        return null;
      }
      return null;
    }
    return null;
  }
  clearActions() {
    this.nextEditActions = [];
    this.currentActionIndex = 0;
    this.totalOffset = 0;
  }
  getCurrentActionIndex() {
    return this.currentActionIndex;
  }
};