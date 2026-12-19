(function(){
document.addEventListener("click",function(e){
  var a=e.target.closest("[data-rail]");
  if(a){var r=a.parentNode.querySelector(".rail");if(r)r.scrollBy({left:Number(a.dataset.rail)*r.clientWidth*0.8,behavior:"smooth"});return;}
  var ph=e.target.closest("[data-photo]");
  if(ph){var m=document.getElementById("photo-main");if(m)m.src=ph.dataset.photo;document.querySelectorAll("[data-photo]").forEach(function(b){b.setAttribute("aria-current",String(b===ph));});return;}
  if(e.target.closest("[data-print]")){window.print();}
});
var box=document.querySelector("[data-share]");
if(!box)return;
var link=location.href.split("#")[0],text=box.dataset.text,u=encodeURIComponent(link),tx=encodeURIComponent(text);
var img=document.getElementById("photo-main");var media=img?encodeURIComponent(new URL(img.getAttribute("src"),location.href).href):"";
var nets={whatsapp:"https://wa.me/?text="+encodeURIComponent(text+" "+link),facebook:"https://www.facebook.com/sharer/sharer.php?u="+u,
  x:"https://x.com/intent/post?text="+tx+"&url="+u,threads:"https://www.threads.net/intent/post?text="+encodeURIComponent(text+" "+link),
  telegram:"https://t.me/share/url?url="+u+"&text="+tx,pinterest:"https://www.pinterest.com/pin/create/button/?url="+u+"&media="+media+"&description="+tx};
box.querySelectorAll("[data-net]").forEach(function(a){if(nets[a.dataset.net])a.href=nets[a.dataset.net];});
var toast=box.querySelector(".share-toast");
var nat=box.querySelector("[data-native]");
if(navigator.share&&nat){nat.hidden=false;nat.addEventListener("click",function(){navigator.share({title:document.title,text:text,url:link}).catch(function(){});});}
var cp=box.querySelector("[data-copy]");
if(cp)cp.addEventListener("click",function(){var done=function(){toast.textContent=box.dataset.copied;};
  if(navigator.clipboard)navigator.clipboard.writeText(link).then(done,function(){toast.textContent=link;});else toast.textContent=link;});
})();
