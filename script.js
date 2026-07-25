
document.addEventListener("DOMContentLoaded",()=>{
  const btn=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".nav-links");
  if(btn&&nav){btn.addEventListener("click",()=>{const open=nav.classList.toggle("open");btn.setAttribute("aria-expanded",String(open));});}
  const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
  const formBtn=document.getElementById("sendWhatsApp");
  if(formBtn){formBtn.addEventListener("click",()=>{
    const name=document.getElementById("name").value.trim();
    const phone=document.getElementById("phone").value.trim();
    const postcode=document.getElementById("postcode").value.trim();
    const msg=document.getElementById("message").value.trim();
    if(!name||!phone||!msg){alert("Please complete your name, phone number and message.");return;}
    const text=`Hello Mal, my name is ${name}. Phone: ${phone}. Postcode: ${postcode||"Not provided"}. Enquiry: ${msg}`;
    window.open(`https://wa.me/447414562992?text=${encodeURIComponent(text)}`,"_blank");
  });}
});

window.addEventListener("scroll",()=>{const n=document.querySelector(".navbar");if(n)n.classList.toggle("scrolled",window.scrollY>40);});

document.addEventListener("DOMContentLoaded",()=>{
  const filterButtons=[...document.querySelectorAll(".filter-btn")];
  const galleryCards=[...document.querySelectorAll(".gallery-card")];
  filterButtons.forEach(button=>{
    button.addEventListener("click",()=>{
      filterButtons.forEach(b=>b.classList.remove("active"));
      button.classList.add("active");
      const filter=button.dataset.filter;
      galleryCards.forEach(card=>card.classList.toggle("hidden",filter!=="all" && card.dataset.group!==filter));
    });
  });

  const lightbox=document.getElementById("lightbox");
  const lightboxImage=document.getElementById("lightboxImage");
  const lightboxCaption=document.getElementById("lightboxCaption");
  let currentLightboxIndex=0;
  const visibleCards=()=>galleryCards.filter(card=>!card.classList.contains("hidden"));
  const showLightbox=(index)=>{
    const cards=visibleCards();
    if(!cards.length||!lightbox)return;
    currentLightboxIndex=(index+cards.length)%cards.length;
    const img=cards[currentLightboxIndex].querySelector("img");
    lightboxImage.src=img.src;
    lightboxImage.alt=img.alt;
    lightboxCaption.textContent=cards[currentLightboxIndex].querySelector("figcaption")?.textContent||"Driving test pass";
    lightbox.classList.add("open");
    document.body.style.overflow="hidden";
  };
  galleryCards.forEach(card=>card.addEventListener("click",()=>showLightbox(visibleCards().indexOf(card))));
  document.getElementById("lightboxClose")?.addEventListener("click",()=>{lightbox.classList.remove("open");document.body.style.overflow="";});
  document.getElementById("lightboxPrev")?.addEventListener("click",()=>showLightbox(currentLightboxIndex-1));
  document.getElementById("lightboxNext")?.addEventListener("click",()=>showLightbox(currentLightboxIndex+1));
  lightbox?.addEventListener("click",e=>{if(e.target===lightbox){lightbox.classList.remove("open");document.body.style.overflow="";}});

  const counters=[...document.querySelectorAll("[data-counter]")];
  const animateCounter=el=>{
    const target=Number(el.dataset.counter||0);
    let current=0;
    const step=Math.max(1,Math.ceil(target/35));
    const timer=setInterval(()=>{
      current=Math.min(target,current+step);
      el.textContent=current+"+";
      if(current>=target)clearInterval(timer);
    },35);
  };
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting&&!entry.target.dataset.done){
          entry.target.dataset.done="1";
          animateCounter(entry.target);
        }
      });
    },{threshold:.5});
    counters.forEach(c=>observer.observe(c));
  }else{
    counters.forEach(animateCounter);
  }

  const slidesWrap=document.querySelector(".home-pass-slides");
  const slides=[...document.querySelectorAll(".home-pass-slide")];
  const dots=[...document.querySelectorAll(".slider-dot")];
  let slideIndex=0;
  const goToSlide=i=>{
    if(!slidesWrap||!slides.length)return;
    slideIndex=(i+slides.length)%slides.length;
    slidesWrap.style.transform=`translateX(-${slideIndex*100}%)`;
    dots.forEach((d,n)=>d.classList.toggle("active",n===slideIndex));
  };
  dots.forEach((dot,i)=>dot.addEventListener("click",()=>goToSlide(i)));
  if(slides.length>1)setInterval(()=>goToSlide(slideIndex+1),5000);
});
