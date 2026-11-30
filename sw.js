/* TĐT Production: service worker. Giúp cài app lên màn hình chính và hiện thông báo hệ thống. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const hash=(e.notification.data&&e.notification.data.hash)||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c){c.postMessage({hash});return c.focus()}}
    return self.clients.openWindow('./'+(hash?'#'+hash:''));
  }));
});
