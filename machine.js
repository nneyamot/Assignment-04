// const { parse } = require("postcss");

function delet(id){
      const divId=document.getElementById(id);
      divId.classList.add('hidden');
     
    //   bring the value of total job and set the value after deleted;
    const total=document.getElementById('jobs-number');
    console.log(total.innerText);
    let val=total.innerText;
    val=parseInt(val);
    if(val>0)val--;
    total.innerText=val;
   

    
}




