function add(){
 let quiz=JSON.parse(localStorage.getItem("quiz"))||[];
 quiz.push({
   q:q.value,
   c:[c1.value,c2.value,c3.value],
   a:parseInt(a.value)
 });
 localStorage.setItem("quiz",JSON.stringify(quiz));
 alert("เพิ่มข้อสอบเรียบร้อย");
}
