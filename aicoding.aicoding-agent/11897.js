(function (e) {
  "use strict";

  var t = "nolla yksi kaksi kolme neljä viisi kuusi seitsemän kahdeksan yhdeksän".split(" ");
  var n = ["nolla", "yhden", "kahden", "kolmen", "neljän", "viiden", "kuuden", t[7], t[8], t[9]];
  function r(e, r, i, s) {
    var o = "";
    switch (i) {
      case "s":
        if (s) {
          return "muutaman sekunnin";
        } else {
          return "muutama sekunti";
        }
      case "ss":
        o = s ? "sekunnin" : "sekuntia";
        break;
      case "m":
        if (s) {
          return "minuutin";
        } else {
          return "minuutti";
        }
      case "mm":
        o = s ? "minuutin" : "minuuttia";
        break;
      case "h":
        if (s) {
          return "tunnin";
        } else {
          return "tunti";
        }
      case "hh":
        o = s ? "tunnin" : "tuntia";
        break;
      case "d":
        if (s) {
          return "päivän";
        } else {
          return "päivä";
        }
      case "dd":
        o = s ? "päivän" : "päivää";
        break;
      case "M":
        if (s) {
          return "kuukauden";
        } else {
          return "kuukausi";
        }
      case "MM":
        o = s ? "kuukauden" : "kuukautta";
        break;
      case "y":
        if (s) {
          return "vuoden";
        } else {
          return "vuosi";
        }
      case "yy":
        o = s ? "vuoden" : "vuotta";
    }
    return function (e, r) {
      if (e < 10) {
        if (r) {
          return n[e];
        } else {
          return t[e];
        }
      } else {
        return e;
      }
    }(e, s) + " " + o;
  }
  e.defineLocale("fi", {
    months: "tammikuu_helmikuu_maaliskuu_huhtikuu_toukokuu_kesäkuu_heinäkuu_elokuu_syyskuu_lokakuu_marraskuu_joulukuu".split("_"),
    monthsShort: "tammi_helmi_maalis_huhti_touko_kesä_heinä_elo_syys_loka_marras_joulu".split("_"),
    weekdays: "sunnuntai_maanantai_tiistai_keskiviikko_torstai_perjantai_lauantai".split("_"),
    weekdaysShort: "su_ma_ti_ke_to_pe_la".split("_"),
    weekdaysMin: "su_ma_ti_ke_to_pe_la".split("_"),
    longDateFormat: {
      LT: "HH.mm",
      LTS: "HH.mm.ss",
      L: "DD.MM.YYYY",
      LL: "Do MMMM[ta] YYYY",
      LLL: "Do MMMM[ta] YYYY, [klo] HH.mm",
      LLLL: "dddd, Do MMMM[ta] YYYY, [klo] HH.mm",
      l: "D.M.YYYY",
      ll: "Do MMM YYYY",
      lll: "Do MMM YYYY, [klo] HH.mm",
      llll: "ddd, Do MMM YYYY, [klo] HH.mm"
    },
    calendar: {
      sameDay: "[tänään] [klo] LT",
      nextDay: "[huomenna] [klo] LT",
      nextWeek: "dddd [klo] LT",
      lastDay: "[eilen] [klo] LT",
      lastWeek: "[viime] dddd[na] [klo] LT",
      sameElse: "L"
    },
    relativeTime: {
      future: "%s päästä",
      past: "%s sitten",
      s: r,
      ss: r,
      m: r,
      mm: r,
      h: r,
      hh: r,
      d: r,
      dd: r,
      M: r,
      MM: r,
      y: r,
      yy: r
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: "%d.",
    week: {
      dow: 1,
      doy: 4
    }
  });
})(require("./30381.js"));