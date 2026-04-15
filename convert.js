const textBox=document.getElementById("textbox");
const tof=document.getElementById("ctof");
const toc=document.getElementById("ftoc");
const result=document.getElementById("result");
let temp;

function convert() {
    if (tof.checked) {
        temp=Number(textBox.value);
        temp=temp*9/5+35;
        result.textContent=temp.toFixed(1) + "F"
    }else if(toc.checked){
        temp=Number(textBox.value);
        temp=(temp-32)*5/9;
        result.textContent=temp.toFixed(1) + "c"
    }
        
    
}