const places=[
  {title:"معبد الكرنك",category:"temples",categoryName:"معابد",desc:"أكبر مجمع معابد في العالم، أعمدة عملاقة ونقوش بتحكي قصة ٢٠٠٠ سنة.",img:"https://www.travedadmc.com/assets/img/karnak-hd.webp"},
  {title:"معبد الأقصر",category:"temples",categoryName:"معابد",desc:"في قلب المدينة على كورنيش النيل، أحلى تمشية بالليل.",img:"https://skytoursegypt.com/wp-content/uploads/2024/08/luxor-temple-636x426.jpg"},
  {title:"معبد حتشبسوت",category:"temples",categoryName:"معابد",desc:"معبد الملكة حتشبسوت، منحوت في الجبل وشكله مختلف عن أي معبد.",img:"https://smilrejser-dk.imgix.net/hatshepsut-tempel-luxor-egypten-klipper01.jpg?auto=format&fit=crop&ixlib=react-9.11.0&w=800&q=75"},
  {title:"وادي الملوك",category:"tombs",categoryName:"مقابر",desc:"مقابر فراعنة الدولة الحديثة، ومنهم توت عنخ آمون.",img:"https://cdn-imgix.headout.com/media/images/f71e7ad46f5dd61b0737a0b8aeb9d389-33125-luxor-valley-of-the-kings--skip-the-line-entry-tickets-02.jpg?auto=compress%2Cformat&w=1216.3200000000002&h=760.2&q=210&crop=faces&fit=crop"},
  {title:"تمثالا ممنون",category:"landmarks",categoryName:"خروجات",desc:"تمثالين ضخمين على البر الغربي، أحلى صورة وقت الغروب.",img:"https://www.egypttoursplus.com/wp-content/uploads/2025/07/Colossi-Of-Memnon-Valley-Of-Kings-Luxor-Egypt-2.webp"},
  {title:"رحلة البالون",category:"landmarks",categoryName:"خروجات",desc:"تطلع فوق وقت الشروق تشوف النيل والمعابد كلها مرة واحدة.",img:"https://a-us.storyblok.com/f/1018767/1536x864/0d395a916c/optional-tile-hot-air-balloon-ride-in-luxor-1536x864.jpg"}
];
const grid=document.getElementById("placesGrid");
const searchInput=document.getElementById("placeSearch");
const categorySelect=document.getElementById("categorySelect");
const noResults=document.getElementById("noResults");
let currentFilter="all";
const fallbackImg="https://www.travedadmc.com/assets/img/karnak-hd.webp";
function renderPlaces(){
  const q=searchInput.value.trim();
  grid.innerHTML="";
  const filtered=places.filter(p=>{
    const mf=currentFilter==="all"||p.category===currentFilter;
    const ms=p.title.includes(q)||p.desc.includes(q);
    return mf&&ms;
  });
  noResults.style.display=filtered.length?"none":"block";
  filtered.forEach(place=>{
    const idx=places.indexOf(place);
    grid.innerHTML+=`<div class="col-md-4"><div class="place-card"><div class="place-image"><img src="${place.img}" alt="${place.title}" onerror="this.onerror=null;this.src='${fallbackImg}'"><span class="place-tag">${place.categoryName}</span></div><div class="place-content"><h3>${place.title}</h3><p>${place.desc}</p><button class="details-btn" onclick="openModal(${idx})">اعرف أكتر ←</button></div></div></div>`;
  });
}
searchInput.addEventListener("input",renderPlaces);
categorySelect.addEventListener("change",()=>{currentFilter=categorySelect.value;document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b.dataset.filter===currentFilter));renderPlaces();});
document.querySelectorAll(".filter-btn").forEach(btn=>{btn.addEventListener("click",()=>{document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));btn.classList.add("active");currentFilter=btn.dataset.filter;categorySelect.value=currentFilter;renderPlaces();});});
function openModal(i){const p=places[i];document.getElementById("modalTitle").textContent=p.title;document.getElementById("modalImage").src=p.img;document.getElementById("modalImage").onerror=function(){this.src=fallbackImg};document.getElementById("modalDescription").textContent=p.desc;document.getElementById("modalCategory").textContent=p.categoryName;new bootstrap.Modal(document.getElementById("placeModal")).show();}
document.getElementById("currentYear").textContent=new Date().getFullYear();
renderPlaces();
document.querySelectorAll(".gallery-collage img").forEach(img=>{img.addEventListener("click",()=>{const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center;z-index:9999;cursor:pointer;padding:20px";o.innerHTML=`<img src="${img.src}" style="max-width:90%;max-height:90%;border-radius:12px">`;o.addEventListener("click",()=>o.remove());document.body.appendChild(o);});});
