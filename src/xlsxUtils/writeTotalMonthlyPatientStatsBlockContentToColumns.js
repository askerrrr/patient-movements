var { fontStyles, alignmentStyles } = require("./styles");

var columns = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N"];

function writeTotalMonthlyPatientStatsBlockContentToColumns(ws, content) {
  var topCellNum = 1;

  for (var i = 0; i < content.length; i++) {
    var cellAddress = columns[i] + topCellNum;

    ws.getCell(cellAddress).value = content[i];
    ws.getCell(cellAddress).font = fontStyles;
    ws.getCell(cellAddress).alignment = alignmentStyles;
  }

  return ws;
}

module.exports = writeTotalMonthlyPatientStatsBlockContentToColumns;
