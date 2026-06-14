const form=document.querySelector('form');
const h2=document.querySelector("h2");
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const Boy=document.getElementById("boy");
    const Girl=document.getElementById("girl");
    let l1=Boy.value.length;
    let l2=Girl.value.length;
    let Result=Math.pow(l1+l2,3)%101; 
    let message="";
    if(Result<25){
        message="🥲NOT a good match!";
    }
    else if(Result<50){
        message="🥰Friendship Zone!";
    }
    else if(Result<75){
        message="💞Good match";
    }
    else{
        message="❤️Perfect match!";
    }

    h2.innerText=`Result: ${Result}%-${message}`;

    //resrt button 
    let oldBtn=document.getElementById("resetBtn");
    if(oldBtn){
        oldBtn.remove();
    }
   let   resetBtn=document.createElement("button");
   resetBtn.innerText="Reset";
   resetBtn.id="resetBtn";
   resetBtn.onclick=()=>{
    form.reset();
    h2.innerText="Result:";
    resetBtn.remove();
   }
   document.getElementById("content").appendChild(resetBtn);
})