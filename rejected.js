// rejected  button

document.getElementById('rejected').addEventListener('click',function(){
     console.log('rejected buttn clicked'
     )
     const jobs=document.getElementById('jobs');
     const interview=document.getElementById('interview-div');
     const rejected=document.getElementById('rejected-div');
     jobs.classList.add('hidden');
      interview.classList.add('hidden');
     rejected.classList.toggle('hidden');

     const rejectedCnt=document.getElementById('rejected-cnt');
      let numbersOfItems=document.getElementById('numbers-Of-Items');
      numbersOfItems.innerText=rejectedCnt.innerText;

      let available=document.getElementById('available');
     available.innerText='Rejected Jobs' 
})

// rejected items from the job list 
// into the rejected list

function rejectedJobFromList(id1, id2 ,id3){
    const appliedBtn=document.getElementById(id2);
    if(appliedBtn.innerText==='REJECTED')return ;
    appliedBtn.innerText='REJECTED';
    appliedBtn.style.background='red';
    appliedBtn.style.text='white';
    
    let rejectedJob=document.getElementById(id1);
     rejectedJob=rejectedJob.innerHTML;

     const addToRejected=document.createElement('div');
     addToRejected.innerHTML=rejectedJob;

     const rejectedBtn=document.getElementById('rejected-div');
     rejectedBtn.appendChild(addToRejected);
     
     const sectionOfInRejected=document.getElementById('rejected-inner-div');
      sectionOfInRejected.classList.add('hidden');

      let cnt=document.getElementById('rejected-cnt');
       let val =cnt.innerText;
      val=parseInt(val);
      val++;
      cnt.innerText=val;

      const interviewBtn=document.getElementById(id3);
      interviewBtn.classList.add('hidden');


}