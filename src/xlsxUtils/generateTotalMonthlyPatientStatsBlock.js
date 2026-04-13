var writeFormulasToTotalMonthlyPatientStatsBlock = require("./writeFormulasToTotalMonthlyPatientStatsBlock");
var writeTotalMonthlyPatientStatsBlockContentToColumns = require("./writeTotalMonthlyPatientStatsBlockContentToColumns");

var totalMonthlyPatientStatsBlockContent = ["Каналы", "ВМП", "ОМС", "ГЗ", "ПМУ", "ДМС", "ХЗ", "ГЗ/СПОРТ", "ДС", "Всего", "", "ОМР"];

var generateTotalMonthlyPatientStatsBlock = (daysInMonth, worksheet, date) => {
  var dayNumIndent = 10;

  worksheet.getCell("A2").value = "Всего";
  worksheet.getCell("A3").value = date;
  worksheet = writeTotalMonthlyPatientStatsBlockContentToColumns(worksheet, totalMonthlyPatientStatsBlockContent);
  worksheet = writeFormulasToTotalMonthlyPatientStatsBlock(worksheet, dayNumIndent, daysInMonth);

  return worksheet;
};

module.exports = generateTotalMonthlyPatientStatsBlock;
