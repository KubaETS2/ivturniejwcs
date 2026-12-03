(function(){
  'use strict';
  var manifestUrl = 'assets/css/themes.json';
  var themes = {};
  var labels = {};
  var current = 'original';
  var link = null;

  function getLink(){
    if(!link){
      link=document.getElementById('ivcs-active-theme');
      if(!link){link=document.createElement('link');link.rel='stylesheet';link.id='ivcs-active-theme';document.head.appendChild(link);}
    }
    return link;
  }

  function applyTheme(name){
    if(name !== 'original' && !themes[name]) name = 'original';
    current = name;
    var stylesheet = getLink();
    if(name === 'original') stylesheet.removeAttribute('href');
    else stylesheet.href = themes[name];
    document.documentElement.setAttribute('data-ivcs-theme', name);
    try{localStorage.setItem('ivcs-theme', name);}catch(e){}
    document.dispatchEvent(new CustomEvent('ivcs-theme-change',{detail:{theme:name,label:labels[name] || 'Oryginalny — obecny wygląd'}}));
  }

  function loadManifest(){
    return fetch(manifestUrl, {cache:'no-store'})
      .then(function(response){if(!response.ok) throw new Error('Nie udało się pobrać listy motywów');return response.json();})
      .then(function(data){
        themes = {}; labels = {};
        (Array.isArray(data.themes) ? data.themes : []).forEach(function(theme){
          if(!theme || !/^[a-z0-9_-]+$/.test(theme.id) || typeof theme.file !== 'string') return;
          themes[theme.id] = theme.file;
          labels[theme.id] = theme.name || theme.id;
        });
        var wanted = 'original';
        try{wanted = localStorage.getItem('ivcs-theme') || 'original';}catch(e){}
        applyTheme(wanted);
        document.dispatchEvent(new CustomEvent('ivcs-themes-loaded',{detail:{themes:Object.keys(themes).map(function(id){return {id:id,name:labels[id]};}),current:current}}));
      })
      .catch(function(error){
        console.warn('[IVCSTheme] Nie można wczytać themes.json:', error);
        applyTheme('original');
        document.dispatchEvent(new CustomEvent('ivcs-themes-loaded',{detail:{themes:[],current:'original',error:true}}));
      });
  }

  window.IVCSTheme = {
    apply: applyTheme,
    get: function(){return current;},
    list: function(){return Object.keys(themes).map(function(id){return {id:id,name:labels[id]};});},
    ready: loadManifest()
  };
})();
