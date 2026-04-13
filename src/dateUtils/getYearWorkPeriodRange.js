var truncateDate = (date) => date.toISOString().split("T")[0];
var dayIsNotADayOff = require("./dayIsNotADayOff");

var getMonthMondaysAndFridays = (year, monthNum, daysInMonth) => {
  var mondays = [];
  var fridays = [];
  var mondayIndex = 1;
  var fridayIndex = 5;

  for (var dayNum = 1; dayNum <= daysInMonth; dayNum++) {
    var date = `${year}-${monthNum.toString().padStart(2, "0")}-${dayNum.toString().padStart(2, "0")}`;
    var day = new Date(date);

    if (day.getDay() === mondayIndex) {
      var truncatedDay = truncateDate(day);
      mondays.push(truncatedDay);
    }

    if (day.getDay() === fridayIndex) {
      var truncatedDay = truncateDate(day);
      fridays.push(truncatedDay);
    }
  }

  return { mondays, fridays };
};

var getMonthWorkPeriodRange = (year, monthNum, daysInMonth, mondays, fridays) => {
  var firstMonthDay = `${year}-${monthNum.toString().padStart(2, "0")}-01`;
  var lastMonthDay = `${year}-${monthNum.toString().padStart(2, "0")}-${daysInMonth}`;

  if (dayIsNotADayOff(firstMonthDay) && !mondays.includes(firstMonthDay)) {
    mondays.unshift(firstMonthDay);
  }

  if (dayIsNotADayOff(lastMonthDay) && !fridays.includes(lastMonthDay)) {
    fridays.push(lastMonthDay);
  }

  var workPeriodRange = [];

  var maxCount = mondays.length >= fridays.lengtg ? mondays.lengtgh : fridays.length;

  for (var i = 0; i < maxCount; i++) {
    workPeriodRange.push({ monday: mondays[i], friday: fridays[i] });
  }

  return { workPeriodRange };
};

var getDaysInMonth = require("./getDaysInMonth");

var getYearWorkPeriodRange = (year) => {
  var yearWorkPeriodRange = [];

  for (var monthNum = 1; monthNum <= 12; monthNum++) {
    var daysInMonth = getDaysInMonth(year, monthNum);
    var { mondays, fridays } = getMonthMondaysAndFridays(year, monthNum, daysInMonth);
    var { workPeriodRange } = getMonthWorkPeriodRange(year, monthNum, daysInMonth, mondays, fridays);
    yearWorkPeriodRange.push(workPeriodRange);
  }

  return { yearWorkPeriodRange };
};

module.exports = getYearWorkPeriodRange;
