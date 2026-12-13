let currDate = new Date();
console.log(currDate);
// since format is not too good

console.log(currDate.toDateString());
console.log(currDate.toLocaleDateString());
console.log(currDate.toTimeString());
console.log(currDate.toLocaleDateString());
console.log(currDate.toString());

let mydate = new Date("02-12-2007");

console.log(mydate.toString());

mydate = new Date(2007, 11, 2, 11, 30, 0);
console.log(mydate.toLocaleString());

timespamp = Date.now; //this is fxn
timestamp2 = Date.now(); // this is timestamp **very imp see all

console.log(timespamp());

console.log(
  typeof timespamp,
  "\n",
  typeof currDate,
  "\n",
  typeof timestamp2,
  "\n",
);

console.log(
  `The today's date is ${currDate.getDate()} and the current time is ${currDate.toLocaleTimeString()}\n`,
);

////Future Use after 2026

// 1. Getting today's date (no time zone confusion)
const today = Temporal.Now.plainDateISO(); // 2026-12-13
console.log(today);
// 2. Date arithmetic (immutable & DST-safe)
const nextWeek = today.add({ days: 7 }); // 2026-12-20
console.log(nextWeek);
// 3. Time zone conversions
const kolkataTime = Temporal.Now.zonedDateTimeISO("Asia/Kolkata");
console.log(kolkataTime);
const londonTime = kolkataTime.withTimeZone("Europe/London");
console.log(londonTime);
// 4. Calculating difference between dates
const newYear = Temporal.PlainDate.from("2027-01-01");

const untilNewYear = today.until(newYear); // P19D (19 days)

console.log(untilNewYear);
