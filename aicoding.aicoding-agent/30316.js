(function (e) {
  "use strict";

  function t(e, t, n) {
    var r = e + " ";
    switch (n) {
      case "ss":
        return r + (e === 1 ? "sekunda" : e === 2 || e === 3 || e === 4 ? "sekunde" : "sekundi");
      case "m":
        if (t) {
          return "jedna minuta";
        } else {
          return "jedne minute";
        }
      case "mm":
        return r + (e === 1 ? "minuta" : e === 2 || e === 3 || e === 4 ? "minute" : "minuta");
      case "h":
        if (t) {
          return "jedan sat";
        } else {
          return "jednog sata";
        }
      case "hh":
        return r + (e === 1 ? "sat" : e === 2 || e === 3 || e === 4 ? "sata" : "sati");
      case "dd":
        return r + (e === 1 ? "dan" : "dana");
      case "MM":
        return r + (e === 1 ? "mjesec" : e === 2 || e === 3 || e === 4 ? "mjeseca" : "mjeseci");
      case "yy":
        return r + (e === 1 ? "godina" : e === 2 || e === 3 || e === 4 ? "godine" : "godina");
    }
  }
  e.defineLocale("hr", {
    months: {
      format: "siječnja_veljače_ožujka_travnja_svibnja_lipnja_srpnja_kolovoza_rujna_listopada_studenoga_prosinca".split("_"),
      standalone: "siječanj_veljača_ožujak_travanj_svibanj_lipanj_srpanj_kolovoz_rujan_listopad_studeni_prosinac".split("_")
    },
    monthsShort: "sij._velj._ožu._tra._svi._lip._srp._kol._ruj._lis._stu._pro.".split("_"),
    monthsParseExact: true,
    weekdays: "nedjelja_ponedjeljak_utorak_srijeda_četvrtak_petak_subota".split("_"),
    weekdaysShort: "ned._pon._uto._sri._čet._pet._sub.".split("_"),
    weekdaysMin: "ne_po_ut_sr_če_pe_su".split("_"),
    weekdaysParseExact: true,
    longDateFormat: {
      LT: "H:mm",
      LTS: "H:mm:ss",
      L: "DD.MM.YYYY",
      LL: "Do MMMM YYYY",
      LLL: "Do MMMM YYYY H:mm",
      LLLL: "dddd, Do MMMM YYYY H:mm"
    },
    calendar: {
      sameDay: "[danas u] LT",
      nextDay: "[sutra u] LT",
      nextWeek: function () {
        switch (this.day()) {
          case 0:
            return "[u] [nedjelju] [u] LT";
          case 3:
            return "[u] [srijedu] [u] LT";
          case 6:
            return "[u] [subotu] [u] LT";
          case 1:
          case 2:
          case 4:
          case 5:
            return "[u] dddd [u] LT";
        }
      },
      lastDay: "[jučer u] LT",
      lastWeek: function () {
        switch (this.day()) {
          case 0:
            return "[prošlu] [nedjelju] [u] LT";
          case 3:
            return "[prošlu] [srijedu] [u] LT";
          case 6:
            return "[prošle] [subote] [u] LT";
          case 1:
          case 2:
          case 4:
          case 5:
            return "[prošli] dddd [u] LT";
        }
      },
      sameElse: "L"
    },
    relativeTime: {
      future: "za %s",
      past: "prije %s",
      s: "par sekundi",
      ss: t,
      m: t,
      mm: t,
      h: t,
      hh: t,
      d: "dan",
      dd: t,
      M: "mjesec",
      MM: t,
      y: "godinu",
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