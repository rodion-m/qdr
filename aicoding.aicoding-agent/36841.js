(function (e) {
  "use strict";

  function t(e, t, n, r) {
    var i = {
      m: ["eng Minutt", "enger Minutt"],
      h: ["eng Stonn", "enger Stonn"],
      d: ["een Dag", "engem Dag"],
      M: ["ee Mount", "engem Mount"],
      y: ["ee Joer", "engem Joer"]
    };
    if (t) {
      return i[n][0];
    } else {
      return i[n][1];
    }
  }
  function n(e) {
    e = parseInt(e, 10);
    if (isNaN(e)) {
      return false;
    }
    if (e < 0) {
      return true;
    }
    if (e < 10) {
      return e >= 4 && e <= 7;
    }
    if (e < 100) {
      var t = e % 10;
      return n(t === 0 ? e / 10 : t);
    }
    if (e < 10000) {
      while (e >= 10) {
        e /= 10;
      }
      return n(e);
    }
    return n(e /= 1000);
  }
  e.defineLocale("lb", {
    months: "Januar_Februar_Mäerz_Abrëll_Mee_Juni_Juli_August_September_Oktober_November_Dezember".split("_"),
    monthsShort: "Jan._Febr._Mrz._Abr._Mee_Jun._Jul._Aug._Sept._Okt._Nov._Dez.".split("_"),
    monthsParseExact: true,
    weekdays: "Sonndeg_Méindeg_Dënschdeg_Mëttwoch_Donneschdeg_Freideg_Samschdeg".split("_"),
    weekdaysShort: "So._Mé._Dë._Më._Do._Fr._Sa.".split("_"),
    weekdaysMin: "So_Mé_Dë_Më_Do_Fr_Sa".split("_"),
    weekdaysParseExact: true,
    longDateFormat: {
      LT: "H:mm [Auer]",
      LTS: "H:mm:ss [Auer]",
      L: "DD.MM.YYYY",
      LL: "D. MMMM YYYY",
      LLL: "D. MMMM YYYY H:mm [Auer]",
      LLLL: "dddd, D. MMMM YYYY H:mm [Auer]"
    },
    calendar: {
      sameDay: "[Haut um] LT",
      sameElse: "L",
      nextDay: "[Muer um] LT",
      nextWeek: "dddd [um] LT",
      lastDay: "[Gëschter um] LT",
      lastWeek: function () {
        switch (this.day()) {
          case 2:
          case 4:
            return "[Leschten] dddd [um] LT";
          default:
            return "[Leschte] dddd [um] LT";
        }
      }
    },
    relativeTime: {
      future: function (e) {
        if (n(e.substr(0, e.indexOf(" ")))) {
          return "a " + e;
        } else {
          return "an " + e;
        }
      },
      past: function (e) {
        if (n(e.substr(0, e.indexOf(" ")))) {
          return "viru " + e;
        } else {
          return "virun " + e;
        }
      },
      s: "e puer Sekonnen",
      ss: "%d Sekonnen",
      m: t,
      mm: "%d Minutten",
      h: t,
      hh: "%d Stonnen",
      d: t,
      dd: "%d Deeg",
      M: t,
      MM: "%d Méint",
      y: t,
      yy: "%d Joer"
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: "%d.",
    week: {
      dow: 1,
      doy: 4
    }
  });
})(require("./30381.js"));