const studentForm = document.getElementById('studForm');
const studentName= document.getElementById('name');
const studentMark = document.getElementById('mark');
const resultArea = document.getElementById('result');
const studentList = document.getElementById('studList');

studentForm.addEventListener('submit', function(event) {
    event.preventDefault();

  const  name = studentName.value.trim();
  const mark =parseInt(studentMark.value);


  if (name==""){
    result.textContent = "Please enter a name.";
    return;
  }

    if (isNaN(mark) || mark < 0 || mark > 100) {
      result.textContent = "Please enter a valid mark between 0 and 100.";
      return;
    }

    let status="";
    let grade ="";

    if (mark >=80 && mark <=100){

status="PASS";
grade="Distinction";


    }else if ( mark >=65 && mark <=79){

        status="PASS";
        grade="Merit";
    } else if( mark >=50 &&  mark <=64){
        
        status="PASS";
        grade="Pass";
    }
    else {
        status="FAIL";
        grade="Fail";
    }

    resultArea.textContent = `Student: ${name}<br>Result: ${status} (${grade})`;
    listItem.textContent = `${name} - Mark: ${mark} | ${status} (${grade})`;
    studentList.appendChild(listItem);
});