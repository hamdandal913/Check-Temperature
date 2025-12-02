function resulthandler(){

let temp = document.getElementById("input").value;
let result = document.getElementById("result");

if(!temp){
    alert("Pleease enter temprature");
    return;
}

if(temp <= 10){
    result.textContent="Please don't go outside otherwise you gonna freeze.";
    result.style.color = "#65cce4"
}
else if(temp <= 20){
    result.textContent="Please don't go outside otherwise you would be ill.";
    result.style.color = "#92dff1"
}
else if(temp <= 30){
    result.textContent="Please take a jacket while going outside.";
    result.style.color = "#b4ebf7"
}
else if(temp <= 35){
    result.textContent="Temperature is little cold be safe while goin outside.";
    result.style.color = "#d4f5fc"
}
else if(temp <= 40){
    result.textContent="Temperature is normal.";
    result.style.color = "white"
}
else if(temp <= 50 || temp == 56){
    result.textContent="Temperature is hot.";
    result.style.color = "red"
}
else if(temp > 56){
    result.textContent="You will be burn.";
    result.style.color="red"
}
}