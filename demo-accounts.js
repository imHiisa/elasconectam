(() => {
  const accountsKey = "elasconectam-accounts-demo";
  const legacyKey = "elasconectam-profile-demo";
  const sessionKey = "elasconectam-demo-session";
  const normalize = email => String(email || "").trim().toLowerCase();
  const read = key => {
    try { return JSON.parse(localStorage.getItem(key) || "null"); }
    catch { return null; }
  };
  const accounts = () => {
    const saved = read(accountsKey);
    if (Array.isArray(saved)) return saved;
    const legacy = read(legacyKey);
    return legacy && legacy.email ? [legacy] : [];
  };
  const get = email => accounts().find(profile => normalize(profile.email) === normalize(email)) || null;
  const save = profile => {
    const email = normalize(profile.email);
    if (!email) return false;
    const list = accounts();
    const index = list.findIndex(item => normalize(item.email) === email);
    const updated = { ...profile, email };
    if (index < 0) list.push(updated);
    else list[index] = updated;
    try { localStorage.setItem(accountsKey, JSON.stringify(list)); return true; }
    catch { return false; }
  };
  const current = () => {
    try { return get(sessionStorage.getItem(sessionKey)); }
    catch { return null; }
  };
  const dataKey = key => {
    let email = "";
    try { email = normalize(sessionStorage.getItem(sessionKey)); } catch {}
    if (!email) return key;
    const scoped = key + ":" + encodeURIComponent(email);
    try {
      const legacy = read(legacyKey);
      if (legacy && normalize(legacy.email) === email && localStorage.getItem(scoped) === null) {
        const previous = localStorage.getItem(key);
        if (previous !== null) localStorage.setItem(scoped, previous);
      }
    } catch {}
    return scoped;
  };
  window.DemoAccounts = { get, save, current, dataKey };
})();
