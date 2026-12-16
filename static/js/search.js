(function(){
  var input = document.getElementById('searchInput');
  var status = document.getElementById('searchStatus');
  var results = document.getElementById('searchResults');
  if(!input || !status || !results) return;
  var params = new URLSearchParams(window.location.search);
  var q = (params.get('q') || '').trim();
  input.value = q;
  if(!q){ input.focus(); return; }
  status.textContent = 'Searching...';
  fetch('/index.json')
    .then(function(r){ return r.json(); })
    .then(function(items){
      var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      var matches = items.filter(function(item){
        var hay = ((item.title||'') + ' ' + (item.description||'') + ' ' + (item.content||'') + ' ' + (item.categories||[]).join(' ')).toLowerCase();
        return terms.every(function(t){ return hay.indexOf(t) !== -1; });
      });
      if(!matches.length){ status.textContent = 'No results for "' + q + '". Try a different term.'; return; }
      status.textContent = matches.length + ' result' + (matches.length === 1 ? '' : 's') + ' for "' + q + '".';
      results.innerHTML = matches.map(function(item){
        var desc = (item.description || item.content || '').replace(/</g,'&lt;').slice(0,180);
        return '<a class="search-result" href="' + item.url + '">'
          + '<p class="meta">' + (item.date || '') + '</p>'
          + '<h3>' + (item.title || '').replace(/</g,'&lt;') + '</h3>'
          + '<p>' + desc + (desc.length >= 180 ? '...' : '') + '</p>'
          + '</a>';
      }).join('');
    })
    .catch(function(){ status.textContent = 'Search index could not be loaded.'; });
})();
