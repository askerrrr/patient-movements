var ExcelJS = require("exceljs");
var createWorkSheet = require("./xlsxUtils");
var genarateTotalsSheet = require("./xlsxUtils/genarateTotalsSheet");

var months = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];

var createYearFile = async (year) => {
  var workbook = new ExcelJS.Workbook();
  var worksheet;

  for (var i = 0; i < 12; i++) {
    var monthNum = i + 1;
    var monthName = months[i];
    worksheet = workbook.addWorksheet(monthName);
    worksheet = await createWorkSheet(worksheet, year, monthNum, monthName);
  }

  worksheet = workbook.addWorksheet("Движения за год");
  worksheet = genarateTotalsSheet(worksheet);

  await workbook.xlsx.writeFile(`Движения пациентов за ${year} год .xlsx`);
};

var startYear = 2026;
createYearFile(startYear);
// while (startYear <= 2030) {
//   createYearFile(startYear);
//   startYear++;
// }
