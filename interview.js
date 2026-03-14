// interview button 

document.getElementById('interview').addEventListener('click',function(){
     
     const jobs=document.getElementById('jobs');
     const interview=document.getElementById('interview-div');
     const rejected=document.getElementById('rejected-div');
     jobs.classList.add('hidden');
     rejected.classList.add('hidden');
     interview.classList.toggle('hidden');

      const cntInterview=document.getElementById('cnt-interview');
      let numbersOfItems=document.getElementById('numbers-Of-Items');
      numbersOfItems.innerText=cntInterview.innerText;

      let available=document.getElementById('available');
     available.innerText='Interview Jobs' 
      
})

// add the  job divs into the interview div 
function addJobsOnInterview(id , id2 , id3){
  let applied=document.getElementById(id2)
  if(applied.innerText==='APPLIED') return;
   applied.innerText='APPLIED';
   applied.style.background='lime';
  
   const interview=document.getElementById(id);
   const addInterview=interview.innerHTML;
   console.log(addInterview);
   
   const newDiv=document.createElement('div');
   newDiv.innerHTML=addInterview;

  const interviewPlace=document.getElementById('interview-div');
  interviewPlace.appendChild(newDiv);

 const sectionOfInterview=document.getElementById('interview-inner-div');

 sectionOfInterview.classList.add('hidden');

//  cnt the interviews
 let cnt=document.getElementById('cnt-interview')
  let val=cnt.innerText;
 val=parseInt(val);
 val++;
 cnt.innerText=val;

 const rejectedBtn=document.getElementById(id3);
      rejectedBtn.classList.add('hidden');

    

}

