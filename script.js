
let height=document.getElementById("height");
let weight=document.getElementById("weight");

let bmi=document.getElementById("BMI");
let category=document.getElementById("category");

let calculate=document.getElementById("calculate");
let clear=document.getElementById("clear");

let heightUnit=document.getElementById("height-unit");
let weightUnit=document.getElementById("weight-unit");


calculate.addEventListener("click",function(){

  
  let h=Number(height.value);
  let w=Number(weight.value);
  
  if(h<=0 || w<=0){
    alert("Please enter valid values");
    return;
  }
  
  if(heightUnit.value=="cm"){
    h=h/100;
  }
  else if(heightUnit.value=="feet"){
    h=h*0.3048;
  }
  
  let result = w/(h*h);
 
  result=result.toFixed(2);
  bmi.innerText=result;

  
  if(result < 18.5){
    category.innerText="Underweight";
    category.style.color = "blue";
  }
  else if(result < 25){
    category.innerText="Normal";
    category.style.color = "green";
  }
  else if(result < 30){
    category.innerText="Overweight";
    category.style.color = "orange";
  }
  else{
    category.innerText="Obese";
    category.style.color = "red";
  }
});


clear.addEventListener("click",function(){
  height.value="";
  weight.value="";
  bmi.innerText="";
  category.innerText="";
  category.style.color = "black";
});
