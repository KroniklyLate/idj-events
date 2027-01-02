(function () {
  try {
    var SEASONS = { winter: 1, spring: 1, summer: 1, fall: 1 };
    var PAGES = {
      home: 1,
      packages: 1,
      services: 1,
      about: 1,
      contact: 1,
      calendar: 1,
      nightlife: 1,
      blog: 1,
    };

    function compareMonthDay(month, day, boundMonth, boundDay) {
      if (month !== boundMonth) return month - boundMonth;
      return day - boundDay;
    }

    function addDays(year, month, day, delta) {
      var date = new Date(year, month - 1, day + delta);
      return {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate(),
      };
    }

    function westernEasterSunday(year) {
      var a = year % 19;
      var b = Math.floor(year / 100);
      var c = year % 100;
      var d = Math.floor(b / 4);
      var e = b % 4;
      var f = Math.floor((b + 8) / 25);
      var g = Math.floor((b - f + 1) / 3);
      var h = (19 * a + b - d - g + 15) % 30;
      var i = Math.floor(c / 4);
      var k = c % 4;
      var l = (32 + 2 * e + 2 * i - h - k) % 7;
      var m = Math.floor((a + 11 * h + 22 * l) / 451);
      var month = Math.floor((h + l - 7 * m + 114) / 31);
      var day = ((h + l - 7 * m + 114) % 31) + 1;
      return { year: year, month: month, day: day };
    }

    function springStart(year) {
      var easter = westernEasterSunday(year);
      return addDays(year, easter.month, easter.day, -14);
    }

    function nthWeekday(year, month, weekday, nth) {
      var firstWeekday = new Date(year, month - 1, 1).getDay();
      var day = 1 + ((weekday - firstWeekday + 7) % 7) + (nth - 1) * 7;
      return { year: year, month: month, day: day };
    }

    function winterStart(year) {
      var thanksgiving = nthWeekday(year, 11, 4, 4);
      return addDays(year, thanksgiving.month, thanksgiving.day, 1);
    }

    function fallEnd(year) {
      return nthWeekday(year, 11, 4, 4);
    }

    function seasonForDate(date) {
      var year = date.getFullYear();
      var month = date.getMonth() + 1;
      var day = date.getDate();
      var winter = winterStart(year);
      if (compareMonthDay(month, day, winter.month, winter.day) >= 0) return "winter";
      var spring = springStart(year);
      if (spring.year === year && compareMonthDay(month, day, spring.month, spring.day) < 0) {
        return "winter";
      }
      if (compareMonthDay(month, day, 5, 31) <= 0) return "spring";
      if (compareMonthDay(month, day, 8, 31) <= 0) return "summer";
      var thanksgiving = fallEnd(year);
      if (
        compareMonthDay(month, day, 9, 1) >= 0 &&
        compareMonthDay(month, day, thanksgiving.month, thanksgiving.day) <= 0
      ) {
        return "fall";
      }
      return "winter";
    }

    var params = new URLSearchParams(window.location.search);
    var override = (params.get("season") || "").trim().toLowerCase();
    var season = SEASONS[override] ? override : seasonForDate(new Date());
    document.documentElement.setAttribute("data-season", season);

    var path = window.location.pathname.replace(/\/+$/, "") || "/";
    var page = "home";
    if (path !== "/") {
      var first = path.slice(1).split("/")[0];
      if (first === "events") page = "calendar";
      else if (first === "photo-credits") page = "about";
      else if (PAGES[first]) page = first;
    }
    document.documentElement.setAttribute("data-hero-page", page);

    var isMobile = window.innerWidth <= 768;
    var link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href =
      "/images/seasons/" +
      season +
      "/" +
      page +
      (isMobile ? "-mobile.avif" : ".avif");
    link.type = "image/avif";
    document.head.appendChild(link);
  } catch {
    /* Season boot is decorative. Fail silently. */
  }
})();
