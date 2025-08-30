(function (e) {
  "use strict";

  var t = {
    standalone: "leden_únor_březen_duben_květen_červen_červenec_srpen_září_říjen_listopad_prosinec".split("_"),
    format: "ledna_února_března_dubna_května_června_července_srpna_září_října_listopadu_prosince".split("_"),
    isFormat: /DD?[o.]?(\[[^\[\]]*\]|\s)+MMMM/
  };
  var n = "led_úno_bře_dub_kvě_čvn_čvc_srp_zář_říj_lis_pro".split("_");
  var r = [/^led/i, /^úno/i, /^bře/i, /^dub/i, /^kvě/i, /^(čvn|červen$|června)/i, /^(čvc|červenec|července)/i, /^srp/i, /^zář/i, /^říj/i, /^lis/i, /^pro/i];
  var i = /^(leden|únor|březen|duben|květen|červenec|července|červen|června|srpen|září|říjen|listopad|prosinec|led|úno|bře|dub|kvě|čvn|čvc|srp|zář|říj|lis|pro)/i;
  function s(e) {
    return e > 1 && e < 5 && ~~(e / 10) != 1;
  }
  function o(e, t, n, r) {
    var i = e + " ";
    switch (n) {
      case "s":
        if (t || r) {
          return "pár sekund";
        } else {
          return "pár sekundami";
        }
      case "ss":
        if (t || r) {
          return i + (s(e) ? "sekundy" : "sekund");
        } else {
          return i + "sekundami";
        }
      case "m":
        if (t) {
          return "minuta";
        } else if (r) {
          return "minutu";
        } else {
          return "minutou";
        }
      case "mm":
        if (t || r) {
          return i + (s(e) ? "minuty" : "minut");
        } else {
          return i + "minutami";
        }
      case "h":
        if (t) {
          return "hodina";
        } else if (r) {
          return "hodinu";
        } else {
          return "hodinou";
        }
      case "hh":
        if (t || r) {
          return i + (s(e) ? "hodiny" : "hodin");
        } else {
          return i + "hodinami";
        }
      case "d":
        if (t || r) {
          return "den";
        } else {
          return "dnem";
        }
      case "dd":
        if (t || r) {
          return i + (s(e) ? "dny" : "dní");
        } else {
          return i + "dny";
        }
      case "M":
        if (t || r) {
          return "měsíc";
        } else {
          return "měsícem";
        }
      case "MM":
        if (t || r) {
          return i + (s(e) ? "měsíce" : "měsíců");
        } else {
          return i + "měsíci";
        }
      case "y":
        if (t || r) {
          return "rok";
        } else {
          return "rokem";
        }
      case "yy":
        if (t || r) {
          return i + (s(e) ? "roky" : "let");
        } else {
          return i + "lety";
        }
    }
  }
  e.defineLocale("cs", {
    months: t,
    monthsShort: n,
    monthsRegex: i,
    monthsShortRegex: i,
    monthsStrictRegex: /^(leden|ledna|února|únor|březen|března|duben|dubna|květen|května|červenec|července|červen|června|srpen|srpna|září|říjen|října|listopadu|listopad|prosinec|prosince)/i,
    monthsShortStrictRegex: /^(led|úno|bře|dub|kvě|čvn|čvc|srp|zář|říj|lis|pro)/i,
    monthsParse: r,
    longMonthsParse: r,
    shortMonthsParse: r,
    weekdays: "neděle_pondělí_úterý_středa_čtvrtek_pátek_sobota".split("_"),
    weekdaysShort: "ne_po_út_st_čt_pá_so".split("_"),
    weekdaysMin: "ne_po_út_st_čt_pá_so".split("_"),
    longDateFormat: {
      LT: "H:mm",
      LTS: "H:mm:ss",
      L: "DD.MM.YYYY",
      LL: "D. MMMM YYYY",
      LLL: "D. MMMM YYYY H:mm",
      LLLL: "dddd D. MMMM YYYY H:mm",
      l: "D. M. YYYY"
    },
    calendar: {
      sameDay: "[dnes v] LT",
      nextDay: "[zítra v] LT",
      nextWeek: function () {
        switch (this.day()) {
          case 0:
            return "[v neděli v] LT";
          case 1:
          case 2:
            return "[v] dddd [v] LT";
          case 3:
            return "[ve středu v] LT";
          case 4:
            return "[ve čtvrtek v] LT";
          case 5:
            return "[v pátek v] LT";
          case 6:
            return "[v sobotu v] LT";
        }
      },
      lastDay: "[včera v] LT",
      lastWeek: function () {
        switch (this.day()) {
          case 0:
            return "[minulou neděli v] LT";
          case 1:
          case 2:
            return "[minulé] dddd [v] LT";
          case 3:
            return "[minulou středu v] LT";
          case 4:
          case 5:
            return "[minulý] dddd [v] LT";
          case 6:
            return "[minulou sobotu v] LT";
        }
      },
      sameElse: "L"
    },
    relativeTime: {
      future: "za %s",
      past: "před %s",
      s: o,
      ss: o,
      m: o,
      mm: o,
      h: o,
      hh: o,
      d: o,
      dd: o,
      M: o,
      MM: o,
      y: o,
      yy: o
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: "%d.",
    week: {
      dow: 1,
      doy: 4
    }
  });
})(require("./30381.js"));