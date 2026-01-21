function calculate(){
  let input = document.getElementById("birthday").value;
  let result = document.getElementById("result");
  let bar = document.getElementById("bar");
  let percentText = document.getElementById("percentText");

  if(input===""){
    result.innerHTML="❌ Please select your birthday";
    return;
  }

  let birth = new Date(input);
  let today = new Date();

  /* ===== Age ===== */
  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if(days < 0){
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if(months < 0){
    years--;
    months += 12;
  }

  /* ===== Birthdays ===== */
  let thisYearBday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
  let nextBday = today > thisYearBday
    ? new Date(today.getFullYear()+1, birth.getMonth(), birth.getDate())
    : thisYearBday;

  let lastBday = new Date(nextBday.getFullYear()-1, birth.getMonth(), birth.getDate());

  let oneDay = 1000*60*60*24;
  let daysToNext = Math.ceil((nextBday - today)/oneDay);
  let daysFromLast = Math.floor((today - lastBday)/oneDay);

  /* ===== Progress Percentage ===== */
  let totalYearDays = Math.round((nextBday - lastBday)/oneDay);
  let progress = Math.round((daysFromLast / totalYearDays) * 100);

  bar.style.width = progress + "%";
  percentText.innerHTML = progress + "% of birthday year completed 🎯";

  /* ===== Output ===== */
  result.innerHTML = `
    🧮 <b>Your Age:</b> ${years} Years, ${months} Months, ${days} Days<br>
    🎉 <b>Next Birthday:</b> ${daysToNext} days remaining<br>
    ⏳ <b>Previous Birthday:</b> ${daysFromLast} days ago
  `;
}