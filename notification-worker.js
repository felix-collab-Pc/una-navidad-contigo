self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',event=>{
 const data=event.notification.data||{};event.notification.close();
 const root=new URL('./',self.registration.scope),day=Number(data.day),isGift=Number.isInteger(day)&&day>=10&&day<=31;
 const target=new URL(root.href);if(isGift)target.searchParams.set('gift',String(day));else if(data.kind==='mood')target.searchParams.set('mood','1');
 event.waitUntil((async()=>{
  const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const tab=tabs.find(c=>{const u=new URL(c.url);return u.origin===root.origin&&u.pathname.startsWith(root.pathname)});
  if(tab){await tab.focus();tab.postMessage(isGift?{kind:'navidad-open-gift',day}:data.kind==='mood'?{kind:'navidad-open-mood'}:{kind:'navidad-open-update'});return}
  await self.clients.openWindow(target.href);
 })());
});