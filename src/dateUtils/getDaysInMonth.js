var getDaysInMonth = (year, monthNum) => new Date(year, monthNum, 0).getDate();

module.exports = getDaysInMonth;
