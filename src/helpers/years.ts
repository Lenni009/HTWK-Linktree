const getLastTwoYearDigits = (year: number | string) => year.toString().slice(-2); // NoSonar get the last two digits of the year (for example "24" for "2024")

// protocol timestamps for FSR IM
// URL structure example: fsr-im-2425
// one term is from April 1st to March 31st
// this *should* be a permalink: https://fsrim.htwk-leipzig.de/mainnavigation/sitzungsprotokolle
export function imTimestamps(): string {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth(); // March is 2, April is 3, May is 4
  const may = 4;

  // Using May instead of April to account for the time it takes to upload a protocol
  const isAfterMay = currentMonth >= may;
  const secondYear = isAfterMay ? currentYear + 1 : currentYear;
  const firstYear = secondYear - 1;
  const term = getCombinedYears(firstYear, secondYear);
  return term;
}

function getCombinedYears(year1: number | string, year2: number | string) {
  const years = [year1, year2].map(getLastTwoYearDigits);
  const term = years.join('');
  return term;
}
