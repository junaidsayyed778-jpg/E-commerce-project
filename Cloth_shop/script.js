document.addEventListener("DOMContentLoaded", ()=>{

  //copy menu for mobile
  function copyMenu(){
    const dptCategory = document.querySelector(".dpt-cat");
    const dptPlace = document.querySelector(".departments");
    const mainNav = document.querySelector(".header-nav nav");
    const navPlace = document.querySelector(".off-canvas nav");
    const topNav = document.querySelector(".header-top .wrapper");
    const topPlace = document.querySelector(".off-canvas .thetop-nav");

    if(dptCategory && dptPlace) dptPlace.innerHTML = dptCategory.innerHTML;
    if(mainNav && navPlace) navPlace.innerHTML = mainNav.innerHTML;
    if(topNav && topPlace) topPlace.innerHTML = topNav.innerHTML;
  }
  copyMenu();

  //show mobile menu
  const menuButton = document.querySelector(".trigger");
  const closeButton = document.querySelector(".t-close");
  const addClass = document.querySelector(".site");

  if(menuButton && closeButton && addClass){
    menuButton.addEventListener("click", ()=> addClass.classList.toggle("showmenu"));
    closeButton.addEventListener("click", ()=> addClass.classList.remove("showmenu"));
  }

  //show sub menu on mobile
  const subMenu = document.querySelector(".has-child > a");

  subMenu.forEach(menu => menu.addEventListener("click", function(e)  {
    e.preventDefault();
    subMenu.forEach(item =>{
      if(item !== this) item.closest(".has-child")?.classList.remove("expand");
    });
    this.closest(".has-child")?.classList.toggle("expand");
  }));

  //show search
  const searchButton = document.querySelector(".t-saerch");
  const tClose = document.querySelector(".search-close");
  const shoeClass = document.querySelector(".site");

  if(searchButton && tClose && shoeClass){
    searchButton.addEventListener("click", ()=> shoeClass.classList.toggle("showsearch"));
    tClose.addEventListener("click", ()=> shoeClass.classList.remove("showsearch"))
  }
  
})

