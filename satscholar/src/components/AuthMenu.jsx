import { useEffect, useState } from 'preact/hooks';
import { sb, displayName } from '../lib/supabase.js';
import { signOutClean } from '../lib/store.js';

// Sarlavhadagi kirish holati: kirmagan bo'lsa «Kirish», kirgan bo'lsa ism va «Chiqish».
export default function AuthMenu() {
  const [user, setUser] = useState(undefined);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const c = sb();
    c.auth.getUser().then(({ data }) => setUser(data?.user ?? null));
    const { data: sub } = c.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);
  if (user === undefined) return <span class="am-ph" aria-hidden="true" />;
  if (!user || user.is_anonymous) return <a class="btn btn-ghost am-btn" href="/login">Kirish</a>;
  const name = displayName(user);
  return (
    <div class="am">
      <button class="am-user" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span class="am-av">{name.slice(0, 1).toUpperCase()}</span><span class="am-name">{name}</span>
      </button>
      {open && (
        <div class="am-menu" role="menu">
          <a href="/profile" role="menuitem">Profil</a><a href="/app" role="menuitem">Bugungi reja</a><a href="/progress" role="menuitem">Natijalar</a>
          <button role="menuitem" onClick={async () => { await signOutClean(); location.href = '/'; }}>Chiqish</button>
        </div>
      )}
    </div>
  );
}
