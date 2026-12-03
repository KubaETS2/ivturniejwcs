(function(){
  const themes = {
    original: "assets/css/theme-empty.css",
    glass: "assets/css/glass.css",
    arctic: "assets/css/arctic.css"
  };
  function applyTheme(theme){
    if(!themes[theme]) theme="original";
    let link=document.getElementById("active-theme-css");
    if(!link){ link=document.createElement("link"); link.rel="stylesheet"; link.id="active-theme-css"; document.head.appendChild(link); }
    if(theme==="original"){ link.removeAttribute("href"); }
    else { link.href=themes[theme]+"?v=1"; }
    document.documentElement.dataset.theme=theme;
    try{ localStorage.setItem("ivcs-theme",theme); }catch(e){}
    document.dispatchEvent(new CustomEvent("ivcs-theme-change",{detail:{theme}}));
  }
  let saved="original";
  try{saved=localStorage.getItem("ivcs-theme")||"original";}catch(e){}
  applyTheme(saved);
  window.IVCSTheme={apply:applyTheme,get:function(){return document.documentElement.dataset.theme||"original";}};
})();