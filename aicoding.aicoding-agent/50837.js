(function (e) {
  "use strict";

  e.defineLocale("el", {
    monthsNominativeEl: "Ιανουάριος_Φεβρουάριος_Μάρτιος_Απρίλιος_Μάιος_Ιούνιος_Ιούλιος_Αύγουστος_Σεπτέμβριος_Οκτώβριος_Νοέμβριος_Δεκέμβριος".split("_"),
    monthsGenitiveEl: "Ιανουαρίου_Φεβρουαρίου_Μαρτίου_Απριλίου_Μαΐου_Ιουνίου_Ιουλίου_Αυγούστου_Σεπτεμβρίου_Οκτωβρίου_Νοεμβρίου_Δεκεμβρίου".split("_"),
    months: function (e, t) {
      if (e) {
        if (typeof t == "string" && /D/.test(t.substring(0, t.indexOf("MMMM")))) {
          return this._monthsGenitiveEl[e.month()];
        } else {
          return this._monthsNominativeEl[e.month()];
        }
      } else {
        return this._monthsNominativeEl;
      }
    },
    monthsShort: "Ιαν_Φεβ_Μαρ_Απρ_Μαϊ_Ιουν_Ιουλ_Αυγ_Σεπ_Οκτ_Νοε_Δεκ".split("_"),
    weekdays: "Κυριακή_Δευτέρα_Τρίτη_Τετάρτη_Πέμπτη_Παρασκευή_Σάββατο".split("_"),
    weekdaysShort: "Κυρ_Δευ_Τρι_Τετ_Πεμ_Παρ_Σαβ".split("_"),
    weekdaysMin: "Κυ_Δε_Τρ_Τε_Πε_Πα_Σα".split("_"),
    meridiem: function (e, t, n) {
      if (e > 11) {
        if (n) {
          return "μμ";
        } else {
          return "ΜΜ";
        }
      } else if (n) {
        return "πμ";
      } else {
        return "ΠΜ";
      }
    },
    isPM: function (e) {
      return (e + "").toLowerCase()[0] === "μ";
    },
    meridiemParse: /[ΠΜ]\.?Μ?\.?/i,
    longDateFormat: {
      LT: "h:mm A",
      LTS: "h:mm:ss A",
      L: "DD/MM/YYYY",
      LL: "D MMMM YYYY",
      LLL: "D MMMM YYYY h:mm A",
      LLLL: "dddd, D MMMM YYYY h:mm A"
    },
    calendarEl: {
      sameDay: "[Σήμερα {}] LT",
      nextDay: "[Αύριο {}] LT",
      nextWeek: "dddd [{}] LT",
      lastDay: "[Χθες {}] LT",
      lastWeek: function () {
        if (this.day() === 6) {
          return "[το προηγούμενο] dddd [{}] LT";
        } else {
          return "[την προηγούμενη] dddd [{}] LT";
        }
      },
      sameElse: "L"
    },
    calendar: function (e, t) {
      var n;
      var r = this._calendarEl[e];
      var i = t && t.hours();
      n = r;
      if (typeof Function != "undefined" && n instanceof Function || Object.prototype.toString.call(n) === "[object Function]") {
        r = r.apply(t);
      }
      return r.replace("{}", i % 12 == 1 ? "στη" : "στις");
    },
    relativeTime: {
      future: "σε %s",
      past: "%s πριν",
      s: "λίγα δευτερόλεπτα",
      ss: "%d δευτερόλεπτα",
      m: "ένα λεπτό",
      mm: "%d λεπτά",
      h: "μία ώρα",
      hh: "%d ώρες",
      d: "μία μέρα",
      dd: "%d μέρες",
      M: "ένας μήνας",
      MM: "%d μήνες",
      y: "ένας χρόνος",
      yy: "%d χρόνια"
    },
    dayOfMonthOrdinalParse: /\d{1,2}η/,
    ordinal: "%dη",
    week: {
      dow: 1,
      doy: 4
    }
  });
})(require("./30381.js"));