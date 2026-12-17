(function(){
  function lang(){return (document.documentElement.lang||'en').toLowerCase().indexOf('zh')===0?'zh':'en';}
  fetch('content.json?v='+Date.now()).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(c){
    var l=lang();
    if(c.announcement&&c.announcement.enabled&&(c.announcement[l]||c.announcement.en)){
      var b=document.createElement('div');
      b.textContent=c.announcement[l]||c.announcement.en;
      b.style.cssText='background:#31573c;color:#fff;text-align:center;padding:10px 16px;font-size:14px';
      document.body.insertBefore(b,document.body.firstChild);
    }
    if(c.versionNote&&(c.versionNote[l]||c.versionNote.en)){
      var n=document.createElement('p');
      n.textContent=c.versionNote[l]||c.versionNote.en;
      n.style.cssText='text-align:center;color:#687460;font-size:13px';
      document.body.appendChild(n);
    }
    if(c.downloadLinks){
      ['windows','macos'].forEach(function(k){
        if(c.downloadLinks[k]){
          document.querySelectorAll('a[data-download="'+k+'"],a[href*="'+k+'"]').forEach(function(a){a.href=c.downloadLinks[k];});
        }
      });
    }
  }).catch(function(){});
})();
