let colorOne = document.getElementById("color1")
let colorTwo = document.getElementById("color2")
let cssCode = document.getElementById("cssCode")
let btn = document.getElementById("copyBtn")

function updateGradient(){
    let color1 = colorOne.value;
    let color2 = colorTwo.value;
    let gradient = `linear-gradient(to right, ${color1}, ${color2})`;
    document.body.style.background = gradient
    cssCode.textContent = `background: linear-gradient(to right, ${color1}, ${color2})`;
    localStorage.setItem("color1",color1)
    localStorage.setItem("color2",color2)
}

colorOne.addEventListener("input",updateGradient)
colorTwo.addEventListener("input",updateGradient)

function copyCode (){
    navigator.clipboard.writeText(cssCode.textContent)
    btn.textContent = "Copied"
    setTimeout(()=>{
    btn.textContent = "Copy"; 
},1500)
}
btn.addEventListener("click",copyCode)

    let savedColor1 = localStorage.getItem("color1")
    let savedColor2 = localStorage.getItem("color2")
    if(savedColor1 && savedColor2){
        colorOne.value = savedColor1;
        colorTwo.value = savedColor2;
        updateGradient()
    }