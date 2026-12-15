function writetext(letter) {
    document.getElementById("texts").value+= letter;
}
function backspace() {
    var text = document.getElementById("texts");
    text.value=text.value.slice(0,-1)
}
function cleartext() {
    document.getElementById("texts").value="";
}