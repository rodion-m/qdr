(function (e) {
  "use strict";

  function t(e) {
    if (e === 0) {
      return 0;
    } else if (e === 1) {
      return 1;
    } else if (e === 2) {
      return 2;
    } else if (e % 100 >= 3 && e % 100 <= 10) {
      return 3;
    } else if (e % 100 >= 11) {
      return 4;
    } else {
      return 5;
    }
  }
  var n = {
    s: ["أقل من ثانية", "ثانية واحدة", ["ثانيتان", "ثانيتين"], "%d ثوان", "%d ثانية", "%d ثانية"],
    m: ["أقل من دقيقة", "دقيقة واحدة", ["دقيقتان", "دقيقتين"], "%d دقائق", "%d دقيقة", "%d دقيقة"],
    h: ["أقل من ساعة", "ساعة واحدة", ["ساعتان", "ساعتين"], "%d ساعات", "%d ساعة", "%d ساعة"],
    d: ["أقل من يوم", "يوم واحد", ["يومان", "يومين"], "%d أيام", "%d يومًا", "%d يوم"],
    M: ["أقل من شهر", "شهر واحد", ["شهران", "شهرين"], "%d أشهر", "%d شهرا", "%d شهر"],
    y: ["أقل من عام", "عام واحد", ["عامان", "عامين"], "%d أعوام", "%d عامًا", "%d عام"]
  };
  function r(e) {
    return function (r, i, s, o) {
      var a = t(r);
      var l = n[e][t(r)];
      if (a === 2) {
        l = l[i ? 0 : 1];
      }
      return l.replace(/%d/i, r);
    };
  }
  var i = ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  e.defineLocale("ar-dz", {
    months: i,
    monthsShort: i,
    weekdays: "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
    weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
    weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
    weekdaysParseExact: true,
    longDateFormat: {
      LT: "HH:mm",
      LTS: "HH:mm:ss",
      L: "D/‏M/‏YYYY",
      LL: "D MMMM YYYY",
      LLL: "D MMMM YYYY HH:mm",
      LLLL: "dddd D MMMM YYYY HH:mm"
    },
    meridiemParse: /ص|م/,
    isPM: function (e) {
      return e === "م";
    },
    meridiem: function (e, t, n) {
      if (e < 12) {
        return "ص";
      } else {
        return "م";
      }
    },
    calendar: {
      sameDay: "[اليوم عند الساعة] LT",
      nextDay: "[غدًا عند الساعة] LT",
      nextWeek: "dddd [عند الساعة] LT",
      lastDay: "[أمس عند الساعة] LT",
      lastWeek: "dddd [عند الساعة] LT",
      sameElse: "L"
    },
    relativeTime: {
      future: "بعد %s",
      past: "منذ %s",
      s: r("s"),
      ss: r("s"),
      m: r("m"),
      mm: r("m"),
      h: r("h"),
      hh: r("h"),
      d: r("d"),
      dd: r("d"),
      M: r("M"),
      MM: r("M"),
      y: r("y"),
      yy: r("y")
    },
    postformat: function (e) {
      return e.replace(/,/g, "،");
    },
    week: {
      dow: 0,
      doy: 4
    }
  });
})(require("./30381.js"));