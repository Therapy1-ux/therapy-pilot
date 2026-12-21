/* The public link has no sign-in service, and the app now opens itself in
   "this device only" mode when there is none — nothing to seed here. This only
   clears the old seed from the previous deploy and registers the shell cache. */
try {
  var sk = 'therapy.auth.v1';
  var seed = null;
  try { seed = JSON.parse(localStorage.getItem(sk) || 'null'); } catch (e) { seed = null; }
  if (seed && seed.local && seed.member && seed.member.name === 'Omar Davis') {
    localStorage.setItem(sk, JSON.stringify({ token: null, member: null, expiresAt: null, local: true }));
  }
} catch (e) {}

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('./sw.js').catch(function () {});
}
