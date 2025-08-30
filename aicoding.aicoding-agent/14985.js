(function (e) {
  "use strict";

  function t(e, t, n, r) {
    var i = e + " ";
    switch (n) {
      case "s":
        if (t || r) {
          return "nekaj sekund";
        } else {
          return "nekaj sekundami";
        }
      case "ss":
        return i + (e === 1 ? t ? "sekundo" : "sekundi" : e === 2 ? t || r ? "sekundi" : "sekundah" : e < 5 ? t || r ? "sekunde" : "sekundah" : "sekund");
      case "m":
        if (t) {
          return "ena minuta";
        } else {
          return "eno minuto";
        }
      case "mm":
        return i + (e === 1 ? t ? "minuta" : "minuto" : e === 2 ? t || r ? "minuti" : "minutama" : e < 5 ? t || r ? "minute" : "minutami" : t || r ? "minut" : "minutami");
      case "h":
        if (t) {
          return "ena ura";
        } else {
          return "eno uro";
        }
      case "hh":
        return i + (e === 1 ? t ? "ura" : "uro" : e === 2 ? t || r ? "uri" : "urama" : e < 5 ? t || r ? "ure" : "urami" : t || r ? "ur" : "urami");
      case "d":
        if (t || r) {
          return "en dan";
        } else {
          return "enim dnem";
        }
      case "dd":
        return i + (e === 1 ? t || r ? "dan" : "dnem" : e === 2 ? t || r ? "dni" : "dnevoma" : t || r ? "dni" : "dnevi");
      case "M":
        if (t || r) {
          return "en mesec";
        } else {
          return "enim mesecem";
        }
      case "MM":
        return i + (e === 1 ? t || r ? "mesec" : "mesecem" : e === 2 ? t || r ? "meseca" : "mesecema" : e < 5 ? t || r ? "mesece" : "meseci" : t || r ? "mesecev" : "meseci");
      case "y":
        if (t || r) {
          return "eno leto";
        } else {
          return "enim letom";
        }
      case "yy":
        return i + (e === 1 ? t || r ? "leto" : "letom" : e === 2 ? t || r ? "leti" : "letoma" : e < 5 ? t || r ? "leta" : "leti" : t || r ? "let" : "leti");
    }
  }
  e.defineLocale("sl", {
    months: "januar_februar_marec_april_maj_junij_julij_avgust_september_oktober_november_december".split("_"),
    monthsShort: "jan._feb._mar._apr._maj._jun._jul._avg._sep._okt._nov._dec.".split("_"),
    monthsParseExact: true,
    weekdays: "nedelja_ponedeljek_torek_sreda_četrtek_petek_sobota".split("_"),
    weekdaysShort: "ned._pon._tor._sre._čet._pet._sob.".split("_"),
    weekdaysMin: "ne_po_to_sr_če_pe_so".split("_"),
    weekdaysParseExact: true,
    longDateFormat: {
      LT: "H:mm",
      LTS: "H:mm:ss",
      L: "DD. MM. YYYY",
      LL: "D. MMMM YYYY",
      LLL: "D. MMMM YYYY H:mm",
      LLLL: "dddd, D. MMMM YYYY H:mm"
    },
    calendar: {
      sameDay: "[danes ob] LT",
      nextDay: "[jutri ob] LT",
      nextWeek: function () {
        switch (this.day()) {
          case 0:
            return "[v] [nedeljo] [ob] LT";
          case 3:
            return "[v] [sredo] [ob] LT";
          case 6:
            return "[v] [soboto] [ob] LT";
          case 1:
          case 2:
          case 4:
          case 5:
            return "[v] dddd [ob] LT";
        }
      },
      lastDay: "[včeraj ob] LT",
      lastWeek: function () {
        switch (this.day()) {
          case 0:
            return "[prejšnjo] [nedeljo] [ob] LT";
          case 3:
            return "[prejšnjo] [sredo] [ob] LT";
          case 6:
            return "[prejšnjo] [soboto] [ob] LT";
          case 1:
          case 2:
          case 4:
          case 5:
            return "[prejšnji] dddd [ob] LT";
        }
      },
      sameElse: "L"
    },
    relativeTime: {
      future: "čez %s",
      past: "pred %s",
      s: t,
      ss: t,
      m: t,
      mm: t,
      h: t,
      hh: t,
      d: t,
      dd: t,
      M: t,
      MM: t,
      y: t,
      yy: t
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: "%d.",
    week: {
      dow: 1,
      doy: 7
    }
  });
})(require("./30381.js"));