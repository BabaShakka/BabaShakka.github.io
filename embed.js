/* When BabaShakka Land, the Railcar or Captain Tony's Arcade opens inside the Life Matters app
   (a member beamed up from a voice room), links back into the app tell the app instead of loading the
   app inside itself. The member stays connected to their voice room the whole time.
   window.lmfGo(url) goes to a url the right way, embedded or not. */
(function(){
const APP='https://cityofoneness.com';
const embedded=(()=>{try{return window.top!==window;}catch(e){return true;}})();
window.LMF_EMBEDDED=embedded;
const toApp=href=>{try{window.parent.postMessage({t:'lmf-world',action:'app',href},APP);}catch(e){location.href=href;}};
window.lmfGo=url=>{const u=String(url||'');if(embedded&&u.startsWith(APP))toApp(u);else location.href=u;};
if(!embedded)return;
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const h=a.href||'';
  if(h.startsWith(APP)){e.preventDefault();toApp(h);}},true);
})();
