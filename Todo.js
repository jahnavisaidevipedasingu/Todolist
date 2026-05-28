let tasklist=[];

function addthetask(){
    
    const task=document.getElementById("tasks");
    if(task.value!=""){
    tasklist.push(task.value);
    displaylist(tasklist);
    task.value=""
    }
    else{
        alert("enter task to add")
    }
}
function displaylist(tasklist)
{   let taskdisplay=document.getElementById("taskdisplay")
    taskdisplay.innerHTML="";
    tasklist.forEach(function(taskname,i){
        let data=`<div class="tasklist"><p>${taskname}</p>
          <input type="checkbox" id=${i} onchange="performedtask(${i})"></input></div>`
        taskdisplay.insertAdjacentHTML('afterbegin',data);
    });
   
}
function performedtask(index)
{
    const checkbox=document.getElementById(index)
        if(checkbox.checked)
        {   alert(`${tasklist[index]} completed`)
            tasklist.splice(index,1);
            displaylist(tasklist);
        }
    
}
