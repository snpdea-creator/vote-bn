/* Outils communs à la page de vote et à l'espace commission. */
(function () {
  const V = window.VOTE;
  const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  V.SCRUTINS = [].concat(
    V.NATIONAUX,
    V.METIERS.map(p => ({ id: 'm-' + slug(p), titre: 'Référent métier · ' + p, sous: 'Voté par les adhérent·es de ce poste', metier: p, cands: V.CANDIDATS_METIER[p] })),
    V.REGIONS.map(r => ({ id: 'r-' + slug(r), titre: 'Référent régional · ' + r, sous: 'Voté par les adhérent·es de la région', region: r, cands: V.CANDIDATS_REGION[r] }))
  );
  V.scrutin = id => V.SCRUTINS.find(s => s.id === id);
  V.concerne = (s, e) => s.metier ? e.poste === s.metier : s.region ? e.region === s.region : true;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const b64 = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const hex = buf => [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
  const sha = async data => hex(await crypto.subtle.digest('SHA-256', typeof data === 'string' ? new TextEncoder().encode(data) : data));
  const dateFr = (iso, avecJour) => iso ? new Date(iso).toLocaleString('fr-FR', Object.assign({ timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' },
    avecJour ? { weekday: 'long', day: 'numeric', month: 'long' } : { day: '2-digit', month: '2-digit' })) : '';

  async function appel(action, donnees) {
    if (/COLLER_ICI/.test(V.GARDIEN_URL)) throw new Error('Adresse du gardien non renseignée dans config.js');
    const r = await fetch(V.GARDIEN_URL, { method: 'POST', body: JSON.stringify(Object.assign({ action: action }, donnees || {})) });
    if (!r.ok) throw new Error('Service injoignable (' + r.status + ')');
    return r.json();
  }

  /* Bulletin : choix complétés à longueur fixe, chiffrés en AES-GCM ; la clé AES est fermée avec le cadenas RSA-OAEP. */
  async function chiffrerBulletin(clePubliqueB64, choix) {
    const pub = await crypto.subtle.importKey('spki', unb64(clePubliqueB64), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
    const clair = JSON.stringify({ v: 1, c: choix, a: b64(crypto.getRandomValues(new Uint8Array(9))) });
    if (clair.length > 760) throw new Error('Bulletin trop long');
    const k = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(clair.padEnd(768, ' ')));
    const env = await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, pub, await crypto.subtle.exportKey('raw', k));
    return [b64(env), b64(iv), b64(ct)].join('.');
  }
  async function dechiffrerBulletin(privee, bulletin) {
    const p = bulletin.split('.');
    const brute = await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, privee, unb64(p[0]));
    const k = await crypto.subtle.importKey('raw', brute, 'AES-GCM', false, ['decrypt']);
    const clair = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(p[1]) }, k, unb64(p[2]));
    return JSON.parse(new TextDecoder().decode(clair));
  }
  const empreinteCle = async spkiB64 => (await sha(unb64(spkiB64))).slice(0, 16);
  const empreinteBulletin = async b => (await sha(b)).slice(0, 12);

  window.OUTILS = { esc, b64, unb64, sha, dateFr, appel, chiffrerBulletin, dechiffrerBulletin, empreinteCle, empreinteBulletin, slug };
})();
