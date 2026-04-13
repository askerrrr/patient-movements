var writeTotalMonthlyPatientStatsBlockContentToColumns = require("./writeTotalMonthlyPatientStatsBlockContentToColumns");

var columns = ["B", "C", "D", "E", "F", "G", "H", "I", "J"];
var months = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
var totalMonthlyPatientStatsBlockContent = ["Каналы", "ВМП", "ОМС", "ГЗ", "ПМУ", "ДМС", "ХЗ", "ГЗ/СПОРТ", "ДС", "Всего", "", "ОМР"];

var genarateTotalsSheet = (worksheet) => {
  worksheet = writeTotalMonthlyPatientStatsBlockContentToColumns(worksheet, totalMonthlyPatientStatsBlockContent);

  for (var i = 0; i < columns.length; i++) {
    var resultCellAddress = columns[i] + 2;
    var formula = `SUM(${months.map((name) => name + "!" + resultCellAddress)},)`; // `SUM(${months[0]}:${months.at(-1)}!${columns[i]}2)`;
    worksheet.getCell(resultCellAddress).value = { formula };
  }

  worksheet.getCell("L2").value = { formula: `SUM(${months.map((name) => name + "!" + "L2")},)` };

  var totalFormula = `SUM(B2:I2)`;
  var totalCellAddress = "J2";
  worksheet.getCell(totalCellAddress).value = { formula: totalFormula };

  return worksheet;
};

module.exports = genarateTotalsSheet;
