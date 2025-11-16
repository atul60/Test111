import { financialYearCode, financialYearWithCode, monthWithCode } from "../DB/MonthDb";

 export const isAgeInRange = (minAge, maxAge, selectedRange) => {
  if (selectedRange === "All" || selectedRange === "") return true;

  // normalize values in case API sends null/undefined
  minAge = minAge ?? 0;
  maxAge = maxAge ?? 200;

  switch (selectedRange) {
    case "0-17":
      return minAge <= 17;
    case "18-35":
      return minAge <= 35 && maxAge >= 18;
    case "36-50":
      return minAge <= 50 && maxAge >= 36;
    case "51+":
      return maxAge >= 51;
    default:
      return true;
  }
};
export function capitalizeWord(word) {
  if (!word) return ""; // handle empty/null
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

export const convertToMMDDYYYY = (dateStr) => {
  if (!dateStr) return "";

  // Expecting input in "dd-mm-yyyy"
  const parts = dateStr.split("-");
  if (parts.length !== 3) return "";

  const [day, month, year] = parts;

  // Basic validation
  if (isNaN(day) || isNaN(month) || isNaN(year)) return "";

  return `${month}-${day}-${year}`;
};


// Convert 12h time string to minutes
const toMinutes = (timeStr) => {
  const [time, modifier] = timeStr.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

  if (modifier === "PM" && hours !== 12) {
    hours += 12;
  }
  if (modifier === "AM" && hours === 12) {
    hours = 0;
  }

  return hours * 60 + minutes;
};

// Convert minutes back to 12h formatted string
const toTimeString = (minutes) => {
  let hrs = Math.floor(minutes / 60);
  let mins = minutes % 60;
  const modifier = hrs >= 12 ? "PM" : "AM";

  if (hrs === 0) hrs = 12;
  else if (hrs > 12) hrs -= 12;

  return `${hrs.toString().padStart(2, "0")}:${mins
    .toString()
    .padStart(2, "0")} ${modifier}`;
};

// Function to generate ranges
 export const generateTimeRanges = (intervals, duration = 60) => {
  const ranges = [];
  for (let i = 0; i < intervals.length; i++) {
    const start = intervals[i];
    const startMinutes = toMinutes(start);
    const endMinutes = startMinutes + duration;

    // skip if end time not in intervals
    const endTime = toTimeString(endMinutes);
    if (!intervals.includes(endTime)) continue;

    ranges.push(`${start} - ${endTime}`);
  }
  return ranges;
};


export const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    return `${day}-${month}-${year}`;
  };

  export const formatScheduleDate = (date) => {
    const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
  }

// const dropdownOptions = generateTimeRanges(timeInterval, 60); // 60 min duration
// console.log(dropdownOptions);
// schdule date and Time for booking section
export function parseTime(timeStr) {
  const [time, modifier] = timeStr.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

  if (modifier === "PM" && hours !== 12) hours += 12;
  if (modifier === "AM" && hours === 12) hours = 0;

  return { hours, minutes };
}

function formatTime(hours, minutes) {
  const period = hours >= 12 ? "PM" : "AM";
  let h = hours % 12;
  if (h === 0) h = 12; // handle midnight/noon
  return `${String(h).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${period}`;
}

export function calculateSlots(fromTime, toTime, slotMinutes) {
  const { hours: fromH, minutes: fromM } = parseTime(fromTime);
  const { hours: toH, minutes: toM } = parseTime(toTime);

  let start = new Date();
  start.setHours(fromH, fromM, 0, 0);

  let end = new Date();
  end.setHours(toH, toM, 0, 0);

  const slots = [];
  while (start < end) {
    const hours = start.getHours();
    const minutes = start.getMinutes();
    slots.push(formatTime(hours, minutes));
    start.setMinutes(start.getMinutes() + slotMinutes);
  }

  return slots;
}




// export function groupSlotsByPeriod(slots, bookedData = []) {
//   const grouped = { Morning: [], Afternoon: [], Evening: [] };

//   // get only booked times where SlotStatus = BOOKED
//   const bookedTimes = bookedData
//     .filter((b) => b.SlotStatus === "BOOKED")
//     .map((b) => b.AppTime);

//   slots.forEach((slot) => {
//     const [time, modifier] = slot.split(" ");
//     let [hours] = time.split(":").map(Number);

//     if (modifier === "PM" && hours !== 12) hours += 12;
//     if (modifier === "AM" && hours === 12) hours = 0;

//     // mark slot with booked flag
//     const slotObj = {
//       label: slot,
//       booked: bookedTimes.includes(slot),
//     };

//     if (hours < 12) grouped.Morning.push(slotObj);
//     else if (hours < 17) grouped.Afternoon.push(slotObj);
//     else grouped.Evening.push(slotObj);
//   });

//   return grouped;
// }

export function groupSlotsByPeriod(slotObjs = []) {
  const grouped = { Morning: [], Afternoon: [], Evening: [] };

  slotObjs.forEach((slot) => {
    const [time, modifier] = slot.label.split(" ");
    let [hours] = time.split(":").map(Number);

    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    if (hours < 12) grouped.Morning.push(slot);
    else if (hours < 17) grouped.Afternoon.push(slot);
    else grouped.Evening.push(slot);
  });

  return grouped;
}




//getting financial Year //

export const parseBillId = (billId) => {
  if (!billId || billId.length < 2) return null;

  const yearCode = billId.charAt(0).toUpperCase(); // first char
  const monthCode = billId.charAt(1).toUpperCase(); // second char

  // find year
  const yearIndex = financialYearCode.indexOf(yearCode);
  const financialYear =
    yearIndex !== -1 ? financialYearWithCode[yearIndex] : null;

  // find month
  const monthIndex = monthWithCode.indexOf(monthCode);
  const month = monthIndex !== -1 ? monthIndex + 1 : null; // 1–12

  return {
    yearCode,
    financialYear,
    monthCode,
    month,
  };
};

