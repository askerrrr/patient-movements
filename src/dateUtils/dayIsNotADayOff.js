var dayIsNotADayOff = (day) => {
  var sundayIndex = 0;
  var saturdayIndex = 6;

  var dayIndex = new Date(day).getDay();
  var dayIsNotSunday = dayIndex !== sundayIndex;
  var dayIsNotSaturday = dayIndex !== saturdayIndex;

  return dayIsNotSaturday && dayIsNotSunday;
};

module.exports = dayIsNotADayOff;
