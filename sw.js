var CACHE='amazonas-v1.4';
var FILES=["./", "index.html", "manifest.json", "icon-180.png", "icon-512.png", "img/almofada.jpg", "img/argan.jpg", "img/astronauta.jpg", "img/banner_bebe.jpg", "img/banner_lembr.jpg", "img/banner_natal60.jpg", "img/barraluz.jpg", "img/blocos.jpg", "img/bolacristal.jpg", "img/bolsa.jpg", "img/cesta_lav.jpg", "img/cesta_mind.jpg", "img/cesta_rosa.jpg", "img/chaleira.jpg", "img/churrasco.jpg", "img/colar.jpg", "img/controle.jpg", "img/densidade.jpg", "img/diario.jpg", "img/echo.jpg", "img/elseve.jpg", "img/ferrero.jpg", "img/iphone15.jpg", "img/iphone16e.jpg", "img/isolante.jpg", "img/johnsons.jpg", "img/karaoke.jpg", "img/kitbanho.jpg", "img/kop_gourmet.jpg", "img/kop_lingua.jpg", "img/kop_pistache.jpg", "img/kop_soul.jpg", "img/lampada.jpg", "img/luminaria.jpg", "img/massageador.jpg", "img/necessaire.jpg", "img/necessaire_rosa.jpg", "img/nintendo2.jpg", "img/pistola.jpg", "img/projetor.jpg", "img/quadro.jpg", "img/rosa_anjo.jpg", "img/rosa_led.jpg", "img/rosa_led2.jpg", "img/switch.jpg", "img/talheres.jpg", "img/teddy_bear.png", "img/tile_beleza.jpg", "img/tile_brinq.jpg", "img/tile_ceia.jpg", "img/tile_eletr.jpg", "img/tile_moda.jpg", "img/tile_presentes.jpg", "img/vr.jpg", "img/webcam.jpg", "img/xicara.jpg"];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES.map(function(f){return new Request(f,{cache:'reload'});}));}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE&&x.indexOf('amazonas')===0;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 var u=new URL(e.request.url);
 var page=e.request.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)||/sw\.js$/.test(u.pathname);
 if(page){ // página: sempre tenta a internet primeiro (para atualizar), sem internet usa a cópia salva
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(function(r){var c=r.clone();caches.open(CACHE).then(function(ca){ca.put(e.request,c);});return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('index.html');});}));
  return;
 }
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request);}));
});
