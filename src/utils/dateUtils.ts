import { SUPPORTED_DATE_FORMATS, DATE_FORMAT_PATTERNS, MONTH_NAMES } from '../config/dateFormats';

export const parseDateString = (dateString: string): Date | null => {
  if (!dateString || dateString.toLowerCase() === 'null') {
    return new Date() // if NULL, return today date
  }

// Try each supported format
// This follows the common approach suggested in StackOverflow and MDN:
//  - https://stackoverflow.com/questions/5619202/parsing-a-date-string-in-javascript
//  - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
  for (const format of SUPPORTED_DATE_FORMATS) {
    const pattern = DATE_FORMAT_PATTERNS[format]
    const match = dateString.match(pattern)
    
    if (match) {
      let year: number, month: number, day: number
      
      switch (format) {
        case "MM/DD/YYYY":
          month = parseInt(match[1]) - 1
          day = parseInt(match[2])
          year = parseInt(match[3])
          break
        case "DD/MM/YYYY":
          day = parseInt(match[1])
          month = parseInt(match[2]) - 1
          year = parseInt(match[3])
          break
        case "MMM DD, YYYY":
          month = MONTH_NAMES.indexOf(match[1])
          day = parseInt(match[2])
          year = parseInt(match[3])
          break
        case "DD MMM YYYY":
          day = parseInt(match[1]);
          month = MONTH_NAMES.indexOf(match[2])
          year = parseInt(match[3])
          break
        case "YYYY/MM/DD":
          year = parseInt(match[1]);
          month = parseInt(match[2]) - 1
          day = parseInt(match[3])
          break
        case "DD-MM-YYYY":
          day = parseInt(match[1]);
          month = parseInt(match[2]) - 1
          year = parseInt(match[3])
          break;
        case "YYYY-MM-DD":
          year = parseInt(match[1]);
          month = parseInt(match[2]) - 1
          day = parseInt(match[3])
          break;
        default:
          continue
      }
      
      const date = new Date(year, month, day);
      if (!isNaN(date.getTime())) {
        return date
      }
    }
  }
  
  return null
}

// Uses standard technique: difference in milliseconds divided by milliseconds in day
export const calceDaysBetween = (date1: Date, date2: Date): number => {
  const timeDiff = Math.abs(date2.getTime() - date1.getTime())
  return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1 // See: GeeksforGeeks: Math.ceil + StackOverflow comment "why not just add 1"
};

// This is a common overlap-check formula. (See: Cypher temporal ranges logic)
export const calcOverlapingDays = (start1: Date, end1: Date, start2: Date, end2: Date): number => {
  const overlapStart = new Date(Math.max(start1.getTime(), start2.getTime()))
  const overlapEnd = new Date(Math.min(end1.getTime(), end2.getTime()))
  
  if (overlapStart > overlapEnd) {
    return 0
  }
  
  return calceDaysBetween(overlapStart, overlapEnd)
};


// Source and formula used for calculating - https://stackoverflow.com/questions/3224834/get-difference-between-2-dates-in-javascript
export const calculateDaysWorked = (dateFrom: string, dateTo: string): number => {
  const from = new Date(dateFrom)
  const to = dateTo === 'NULL' ? new Date() : new Date(dateTo)
  const diffTime = Math.abs(to.getTime() - from.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
};
