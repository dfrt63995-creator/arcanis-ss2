// ปุ่มกลับขึ้นด้านบน
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.style.display = "none";

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// เอฟเฟกต์แสดงการ์ดเมื่อเลื่อนถึง
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.15
});

cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.6s ease";
    observer.observe(card);
});

// ไฮไลต์เมนูตามตำแหน่งที่กำลังดู
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
})
;nav a.active{
    color:#c084fc;
    text-shadow:0 0 10px #9333ea;
}document.querySelectorAll(".card").forEach(card=>{
    card.addEventListener("mouseenter",()=>{
        card.style.boxShadow="0 0 50px #a855f7";
    });

    card.addEventListener("mouseleave",()=>{
        card.style.boxShadow="0 0 20px #7c3aed";
    });
});
function login(){

const name=document.getElementById("playerName").value.trim();

if(name===""){
alert("กรุณากรอกชื่อในเกม");
return;
}

localStorage.setItem("playerName",name);

window.location.href="index.html";

}

if(window.location.pathname.includes("index.html")){

const player=localStorage.getItem("playerName");

if(!player){

window.location.href="login.html";

}

}
const playerInfo = document.getElementById("playerInfo");

if(playerInfo){

const player = localStorage.getItem("playerName");

playerInfo.innerHTML = `
👤 ${player}
<br>
<button onclick="logout()">ออกจากระบบ</button>
`;

}

function logout(){

localStorage.removeItem("playerName");

window.location.href="login.html";

}
const playerNameShow = document.getElementById("playerNameShow");
const avatar = document.getElementById("avatar");

if(playerNameShow){

const name = localStorage.getItem("playerName");

playerNameShow.textContent = name;

avatar.src =
`https://api.dicebear.com/9.x/thumbs/svg?seed=${encodeURIComponent(name)}`;

}
window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},600);

},1500);

});