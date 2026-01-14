let quiz = JSON.parse(localStorage.getItem("quiz")) || [];

function getQuiz(){
  return JSON.parse(localStorage.getItem("quiz")) || [];
}

function saveQuiz(data){
  localStorage.setItem("quiz", JSON.stringify(data));
}

function addQuiz(){
  if(!q.value || !c1.value || !c2.value || !c3.value){
    alert("กรุณากรอกข้อมูลให้ครบ");
    return;
  }

  let quiz = getQuiz();

  quiz.push({
    q: q.value,
    c: [c1.value, c2.value, c3.value],
    a: parseInt(a.value)
  });

  saveQuiz(quiz);

  q.value = c1.value = c2.value = c3.value = "";
  showList();
}

function showList(){
  let quiz = getQuiz();
  list.innerHTML = "";

  quiz.forEach((item,i)=>{
    list.innerHTML += `
      <div style="margin-bottom:10px">
        <b>${i+1}. ${item.q}</b><br>
        1) ${item.c[0]}<br>
        2) ${item.c[1]}<br>
        3) ${item.c[2]}<br>
        ✔ คำตอบที่ถูก: ข้อ ${item.a+1}
      </div><hr>
    `;
  });
}
if(quiz.length === 0){
  alert("ยังไม่มีข้อสอบ กรุณาให้ผู้ดูแลเพิ่มข้อสอบ");
  location="menu.html";
}

showList();


