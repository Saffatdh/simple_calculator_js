function Deleteinput(){
    document.getElementById("searchbox").value = '';
}
function Calculator(Value){
    document.getElementById("searchbox").value+=Value;
 
}
function Answer(Valueof){
    var a= document.getElementById("searchbox").value;
    var b = eval(a);
    document.getElementById("searchbox").value=b;
}