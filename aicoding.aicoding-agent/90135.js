(function (e) {
  "use strict";

  function t(e) {
    return e % 100 == 11 || e % 10 != 1;
  }
  function n(e, n, r, i) {
    var s = e + " ";
    switch (r) {
      case "s":
        if (n || i) {
          return "nokkrar sekúndur";
        } else {
          return "nokkrum sekúndum";
        }
      case "ss":
        if (t(e)) {
          return s + (n || i ? "sekúndur" : "sekúndum");
        } else {
          return s + "sekúnda";
        }
      case "m":
        if (n) {
          return "mínúta";
        } else {
          return "mínútu";
        }
      case "mm":
        if (t(e)) {
          return s + (n || i ? "mínútur" : "mínútum");
        } else if (n) {
          return s + "mínúta";
        } else {
          return s + "mínútu";
        }
      case "hh":
        if (t(e)) {
          return s + (n || i ? "klukkustundir" : "klukkustundum");
        } else {
          return s + "klukkustund";
        }
      case "d":
        if (n) {
          return "dagur";
        } else if (i) {
          return "dag";
        } else {
          return "degi";
        }
      case "dd":
        if (t(e)) {
          if (n) {
            return s + "dagar";
          } else {
            return s + (i ? "daga" : "dögum");
          }
        } else if (n) {
          return s + "dagur";
        } else {
          return s + (i ? "dag" : "degi");
        }
      case "M":
        if (n) {
          return "mánuður";
        } else if (i) {
          return "mánuð";
        } else {
          return "mánuði";
        }
      case "MM":
        if (t(e)) {
          if (n) {
            return s + "mánuðir";
          } else {
            return s + (i ? "mánuði" : "mánuðum");
          }
        } else if (n) {
          return s + "mánuður";
        } else {
          return s + (i ? "mánuð" : "mánuði");
        }
      case "y":
        if (n || i) {
          return "ár";
        } else {
          return "ári";
        }
      case "yy":
        if (t(e)) {
          return s + (n || i ? "ár" : "árum");
        } else {
          return s + (n || i ? "ár" : "ári");
        }
    }
  }
  e.defineLocale("is", {
    months: "janúar_febrúar_mars_apríl_maí_júní_júlí_ágúst_september_október_nóvember_desember".split("_"),
    monthsShort: "jan_feb_mar_apr_maí_jún_júl_ágú_sep_okt_nóv_des".split("_"),
    weekdays: "sunnudagur_mánudagur_þriðjudagur_miðvikudagur_fimmtudagur_föstudagur_laugardagur".split("_"),
    weekdaysShort: "sun_mán_þri_mið_fim_fös_lau".split("_"),
    weekdaysMin: "Su_Má_Þr_Mi_Fi_Fö_La".split("_"),
    longDateFormat: {
      LT: "H:mm",
      LTS: "H:mm:ss",
      L: "DD.MM.YYYY",
      LL: "D. MMMM YYYY",
      LLL: "D. MMMM YYYY [kl.] H:mm",
      LLLL: "dddd, D. MMMM YYYY [kl.] H:mm"
    },
    calendar: {
      sameDay: "[í dag kl.] LT",
      nextDay: "[á morgun kl.] LT",
      nextWeek: "dddd [kl.] LT",
      lastDay: "[í gær kl.] LT",
      lastWeek: "[síðasta] dddd [kl.] LT",
      sameElse: "L"
    },
    relativeTime: {
      future: "eftir %s",
      past: "fyrir %s síðan",
      s: n,
      ss: n,
      m: n,
      mm: n,
      h: "klukkustund",
      hh: n,
      d: n,
      dd: n,
      M: n,
      MM: n,
      y: n,
      yy: n
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: "%d.",
    week: {
      dow: 1,
      doy: 4
    }
  });
})(require("./30381.js"));