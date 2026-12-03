(function(){
  var themes={glass:"assets/css/glass.css",arctic:"assets/css/arctic.css"};
  function applyTheme(name){
    if(name!=="glass" && name!=="arctic") name="original";
    var link=document.getElementById("ivcs-active-theme");
    if(!link){link=document.createElement("link");link.rel="stylesheet";link.id="ivcs-active-theme";document.head.appendChild(link);}
    if(name==="original"){link.removeAttribute("href");}
    else{link.href=themes[name]+"?v=2";}
    document.documentElement.setAttribute("data-ivcs-theme",name);
    try{localStorage.setItem("ivcs-theme",name);}catch(e){}
    document.dispatchEvent(new CustomEvent("ivcs-theme-change",{detail:{theme:name}}));
  }
  var saved="original";try{saved=localStorage.getItem("ivcs-theme")||"original";}catch(e){}
  applyTheme(saved);
  window.IVCSTheme={apply:applyTheme,get:function(){return document.documentElement.getAttribute("data-ivcs-theme")||"original";}};
})();