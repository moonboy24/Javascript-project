
firstName = window.prompt("Enter first name");
lastName = window.prompt("Enter Last name");

const greeting = document.getElementById(`greeting`);


function getGreeting(timeOfDay) {
  const hour = new Date().getHours(); // Returns 0-23

  if (hour < 12) {
    return "Good morning!"; // 12:00 AM - 11:59 AM
  } else if (hour < 18) {
    return "Good afternoon!"; // 12:00 PM - 5:59 PM
  } else {
    return "Good evening!"; // 6:00 PM - 11:59 PM
  }
}

function greetingFun(){
  greeting.textContent = `${getGreeting()} ${firstName} ${lastName}`
}

greetingFun(getGreeting(), firstName ,lastName);
getGreeting("morning");
console.log(greetingFun);