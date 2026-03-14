
document.getElementById('btn-all').addEventListener('click',function(){

     const jobs=document.getElementById('jobs');
     const interview=document.getElementById('interview-div');
     const rejected=document.getElementById('rejected-div');
     interview.classList.add('hidden');
     rejected.classList.add('hidden');
     jobs.classList.toggle('hidden');

     const numbersOfJob=document.getElementById('jobs-number');
      let numbersOfItems=document.getElementById('numbers-Of-Items');
      numbersOfItems.innerText=numbersOfJob.innerText;
     let available=document.getElementById('available');
     available.innerText='Available Jobs'  
})





