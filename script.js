function myFunction(input) {
   const display= document.getElementById("display").value += input;
  // display.value;
   
 }
  function clearbutton() {
    display.value = "";
  }
  function calculate(input) {
    try {
     let result =  eval( display.value);
     display.value = result;
     display.style.color="white";
    }
     catch(error) {
       display.value = "Error";
      display.style.color="red";
     }
  } 