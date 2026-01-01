// الكلاسات يجب الربط بينهم ب .
let lesson=document.querySelector("header nav i.fa-solid.fa-caret-down")
let header_lesson= document.querySelector("header nav .header-lesson")
console.log(lesson)
lesson.onclick=()=>{
 header_lesson.classList.toggle("display")
}



let boxes = document.querySelectorAll("main .common-questions .box");

boxes.forEach(box => {
  let btn = box.querySelector(".qus img");
  let answer = box.querySelector(".answer");

  btn.addEventListener("click", () => {
    answer.classList.toggle("show");
  });
});
