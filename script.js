function showCity(id){
document.querySelectorAll('.city').forEach(c=>{
c.style.display='none';
});
document.getElementById(id).style.display='block';
window.scrollTo({top:500,behavior:'smooth'});
}

function filterCity(){
let input=document.getElementById('search').value.toLowerCase();
document.querySelectorAll('.card').forEach(card=>{
card.style.display = card.innerText.toLowerCase().includes(input)
? 'block':'none';
});
}

// AUTO SCROLL MENU (smooth)
const menu = document.querySelector('.menu');

let scrollAmount = 0;

setInterval(() => {
  if(menu){
    scrollAmount += 1;
    menu.scrollLeft += 1;

    if(menu.scrollLeft >= menu.scrollWidth - menu.clientWidth){
      menu.scrollLeft = 0;
    }
  }
}, 30);