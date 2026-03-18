let string ="";

let buttons =document.querySelectorAll('button');
let input = document.querySelector("input");

function update(){
    input.value = string;
}

buttons.forEach((button)=>{
    button.addEventListener("click",(e)=>{
        if(e.target.innerText == "="){
            try{
                string = eval(string).toFixed(2).toString();
            }
            catch(e){
                string ="Error";
            }
            update();
        }
        else if(e.target.innerText == "AC"){
            string ="";
            update();
        }
        else if(e.target.innerText == "DEL"){
            if(string!=="Error" && string.length>0){
                string = string.slice(0,-1);
               
            }else{
                string="";
            }
             update();
        }
        else{
            console.log(e.target);
            if(string =="Error") string ="";
            string = string+e.target.innerText;
            update()
        }
    })
})

document.addEventListener("keydown",(e)=>{
    let key =e.key;

    if(key ==="Enter") key = "=";
    if(key ==="Backspace") key ="DEL";
    if(key ==="Escape") key ="AC";
    if(key ==="X" || key ==="x") key="*";

    let allowedKeys =[
        "0","1","2","3","4","5","6","7","8","9",
        "+","-","*","/",".","=","DEL","AC"
    ];

    if(allowedKeys.includes(key)){
        buttons.forEach((button)=>{
            if(button.innerText ==key){
                button.classList.add("active");

                setTimeout(()=>{
                    button.classList.remove("active");
                },150);
                button.click();
            }
        })
    }
})