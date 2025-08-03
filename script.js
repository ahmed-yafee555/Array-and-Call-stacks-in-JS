let mixed_array = ["Mango",100,"Kola",10,false ];
document.getElementById("array").textContent=mixed_array[1];
let hobbies = ["Swimming","Coding","painting","football"];
document.getElementById("join").textContent=hobbies.join(" ");
hobbies.pop();
document.getElementById('pop1').textContent=hobbies;


function add(a,b){
    return(a+b)
}
function average(x,y){
    return add(x,y)/2;
}
document.getElementById('finf').innerHTML=average(754977,4574567)
