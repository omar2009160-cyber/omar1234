
function bookDog(){

let name=document.getElementById("guest").value;
let phone=document.getElementById("mobile").value;
let plan=document.getElementById("plan").value;
let day=document.getElementById("day").value;
let note=document.getElementById("extra").value;

let msg=`حجز جديد 🐶

الاسم: ${name}
الهاتف: ${phone}
الخطة: ${plan}
التاريخ: ${day}
ملاحظات: ${note}`;

let link="https://wa.me/962790891032?text="+encodeURIComponent(msg);

window.open(link,"_blank");

return false;
}
