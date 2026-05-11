function buttonClick(val){
    document.getElementById("screen").value += val

}
function clearDisplay(){
    document.getElementById("screen").value = ""
}
function finalAnswer(){
    var text = document.getElementById("screen").value
    var result = eval(text)
    document.getElementById("screen").value = result
}
function backDisplay(){
    var text = document.getElementById("screen").value
    document.getElementById("screen").value = text.slice(0,-1)
}
function operation(op){
    var text = document.getElementById("screen").value
    if (text[text.length - 1] == '.'){
        return
    }
    if (op == '-'){
        document.getElementById("screen").value += op
        return
    }
    if (text.length == 0){
        return
    }
    if(text[text.length - 1] == '+' || text[text.length - 1] == '-' || text[text.length - 1] == '*' || text[text.length - 1] == '/' || text[text.length - 1] == '.'){
        return
    }else{
        document.getElementById("screen").value += op
    }
}
function oneTimeOnly(element){
    var text = document.getElementById("screen").value
    if (!text){
        return
    }
    for (var i = text.length - 1; i >= 0; i--) {
    if (text[i] == element) {
        return
    }
    else if (text[i] == '+' || text[i] == '*' || text[i] == '-' || text[i] == '/') {
        document.getElementById("screen").value += element
        return
    }
  }
    document.getElementById("screen").value += element
}
