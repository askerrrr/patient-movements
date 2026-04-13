var { fontStyles, alignmentStyles } = require("./styles");
var dayIsNotADayOff = require("../dateUtils/dayIsNotADayOff");

var columns = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N"];
var monthlyPatientStatsBlockContent = [
  "Число месяца",
  "ВМП",
  "ОМС",
  "ГЗ",
  "ПМУ",
  "ДМС",
  "ХЗ",
  "ГЗ/СПОРТ",
  "Всего",
  "",
  "ДС",
  "ОМР",
  "Послед. история",
];
var generateMonthlyPatientStatsBlock = (daysInMonth, worksheet, year, monthNum) => {
  var firstColumnName = columns[0];
  var dayNumIndent = 10;

  worksheet = writeMonthlyPatientStatsBlockContentToColumns(worksheet, dayNumIndent);
  worksheet = writeDayNumsToFirstColumn(worksheet, firstColumnName, dayNumIndent, daysInMonth, year, monthNum);
  worksheet = writeFormulasToMonthlyPatientStatsBlock(worksheet, dayNumIndent, daysInMonth);

  return worksheet;
};

module.exports = generateMonthlyPatientStatsBlock;

function writeDayNumsToFirstColumn(ws, firstColumnName, dayNumIndent, daysInMonth, year, monthNum) {
  for (var i = 1; i <= daysInMonth; i++) {
    var cellAddress = firstColumnName + (i + dayNumIndent);
    var date = `${year}-${monthNum.toString().padStart(2, "0")}-${i.toString().padStart(2, "0")}`;

    if (dayIsNotADayOff(date)) {
      ws.getCell(cellAddress).value = i;
      ws.getCell(cellAddress).alignment = alignmentStyles;
    } else {
      ws.getCell(cellAddress).value = "-".repeat(150);
    }
  }

  return ws;
}

function writeMonthlyPatientStatsBlockContentToColumns(ws, dayNumIndent) {
  var indent = dayNumIndent - 2;
  for (var i = 0; i < monthlyPatientStatsBlockContent.length; i++) {
    var cellAddress = columns[i] + indent;
    ws.getColumn(columns[i]).width = 10;
    ws.getCell(cellAddress).value = monthlyPatientStatsBlockContent[i];
    ws.getCell(cellAddress).font = fontStyles;
    ws.getCell(cellAddress).alignment = alignmentStyles;
  }

  return ws;
}

function writeFormulasToMonthlyPatientStatsBlock(ws, dayNumIndent, daysInMonth) {
  var resultColumnName = "J";
  var indent = dayNumIndent + 1;

  for (var i = 0; i < daysInMonth; i++) {
    var resultCellAddress = resultColumnName + indent;
    var formula = `SUM(B${indent}:I${indent})`;
    ws.getCell(resultCellAddress).value = { formula };
    indent++;
  }

  return ws;
}
