function forloops(){
    let num = parseInt(document.getElementById("numfor").value);
    let text = document.getElementById("txtfor").value;
    let output="";
    for(let i = 0; i < num; i++){
        output += text + "<br>";
    }
    document.getElementById("forloops").innerHTML = output;
}
function whileloops(){
    let num = parseInt(document.getElementById("numwhile").value);
    let text = document.getElementById("txtwhile").value;
    let output2="";
    let i = 0;
    while(i < num){
        output2 += text + "<br>";
        i++;
    }
    document.getElementById("whileloops").innerHTML = output2;
}

function doloops(){
    let num = parseInt(document.getElementById("numdo").value);
    let text = document.getElementById("txtdo").value;
    let output3="";
    let i = 0;
    do{
        output3 += text + "<br>";
        i++;
    }while(i < num)
    document.getElementById("doloops").innerHTML = output3;
}

function clearfor(){
    document.getElementById("forloops").innerHTML = " ";
}
function clearwhile(){
    document.getElementById("whileloops").innerHTML = " ";
}
function cleardo(){
    document.getElementById("doloops").innerHTML = " ";
}