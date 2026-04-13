var columns = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N"];

function writeFormulasToTotalMonthlyPatientStatsBlock(ws, dayNumIndent, daysInMonth) {
  var topCellNum = 2;
  var indent = dayNumIndent + 1;

  for (var i = 1; i <= 8; i++) {
    var formula = `SUM(${columns[i] + indent}:${columns[i] + (dayNumIndent + daysInMonth)})`;
    var resultCellAddress = columns[i] + topCellNum;

    ws.getCell(resultCellAddress).value = { formula };
  }
  console.log({ dayNumIndent });
  ws.getCell("I2").value = { formula: `SUM(K${indent}:K${dayNumIndent + daysInMonth})` };
  ws.getCell("L2").value = { formula: `SUM(L${indent}:L${dayNumIndent + daysInMonth})` };

  var totalFormula = `SUM(B2:I2)`;
  var totalCellAddress = "J2";
  ws.getCell(totalCellAddress).value = { formula: totalFormula };
  return ws;
}

module.exports = writeFormulasToTotalMonthlyPatientStatsBlock;
