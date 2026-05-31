
const portfolio = [{"title": "لوگو نمونه ۱", "category": "لوگو"}, {"title": "پوستر مذهبی", "category": "پوستر"}, {"title": "کاور پست", "category": "کاور"}, {"title": "تدوین ویدیو", "category": "ویدیو"}, {"title": "اطلاعیه", "category": "مذهبی"}];

function show(id){
document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
document.getElementById(id).classList.add('active');
}

const grid = document.getElementById("portfolioGrid");

portfolio.forEach(item=>{
const div = document.createElement("div");
div.className="service";
div.innerHTML = item.title + "<br><small>" + item.category + "</small>";
grid.appendChild(div);
});
