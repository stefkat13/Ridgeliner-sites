(function(){
  var stage=document.querySelector('.stage'); if(!stage) return;
  var range=stage.querySelector('input[type=range]');
  function set(v){stage.style.setProperty('--cut',v+'%');range.value=v;}
  range.addEventListener('input',function(){set(range.value)});
  // one orchestrated moment: sweep from "before" to "after" once on load
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){set(35);}else{
    set(96);var start=null,from=96,to=44,dur=1600;
    setTimeout(function(){requestAnimationFrame(function step(t){if(!start)start=t;var k=Math.min(1,(t-start)/dur);k=1-Math.pow(1-k,3);set(from+(to-from)*k);if(k<1)requestAnimationFrame(step);});},700);
  }
  // trade switcher
  var data=window.RS_TRADES||{}; var btns=document.querySelectorAll('.trades button');
  function show(key){var d=data[key];if(!d)return;
    btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===key?'true':'false')});
    document.querySelectorAll('[data-f]').forEach(function(el){var f=el.dataset.f;if(d[f]!==undefined)el.textContent=d[f];});
    var scr=document.querySelector('.scr');scr.style.setProperty('--brand',d.brand);scr.style.setProperty('--brand2',d.brand2);}
  btns.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.k)})});
  // estimate slip
  var slip=document.querySelector('.slip'); if(slip){
    function tot(){var one=0,mo=0;slip.querySelectorAll('input[type=checkbox]').forEach(function(c){if(c.checked){one+=+c.dataset.one||0;mo+=+c.dataset.mo||0;}});
      slip.querySelector('[data-total]').textContent='$'+one.toLocaleString();
      slip.querySelector('[data-mo]').textContent=mo?('then $'+mo+'/month for the care plan'):'one time, nothing monthly';}
    slip.addEventListener('change',tot);tot();}
})();
