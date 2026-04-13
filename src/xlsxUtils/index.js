var getDaysInMonth = require("../dateUtils/getDaysInMonth");
var generateMonthlyPatientStatsBlock = require("./generateMonthlyPatientStatsBlock");
var generateTotalMonthlyPatientStatsBlock = require("./generateTotalMonthlyPatientStatsBlock");

var main = async (worksheet, year, monthNum, monthName) => {
  var fullPeriod = `${monthName.toUpperCase()} ${year}`;
  var daysInMonth = getDaysInMonth(year, monthNum);

  worksheet = generateMonthlyPatientStatsBlock(daysInMonth, worksheet, year, monthNum);
  worksheet = generateTotalMonthlyPatientStatsBlock(daysInMonth, worksheet, fullPeriod);

  return worksheet;
};

module.exports = main;
