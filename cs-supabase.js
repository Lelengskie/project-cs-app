// Project CS App — Direct Supabase Cloud Sync Adapter (Dedicated Free-Tier Project)
const CS_SUPABASE_URL = 'https://enzjdkhyodbhsvlcniwb.supabase.co';
const CS_SUPABASE_KEY = 'sb_publishable_ifYJsDzRQh5RYMPeQtCODA_8uH4Vtk5';

window.csSupabase = (typeof window.supabase !== 'undefined')
  ? window.supabase.createClient(CS_SUPABASE_URL, CS_SUPABASE_KEY)
  : null;

async function csSha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function csNormUser(name) {
  return String(name || '').trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '');
}

const CS_VIP_WHITELIST = ['shaireen'];
const CS_INVITE_CODE_HASH = '77003eccae048b270f3cccf7aa8b412bb5373b2456bb8dcba4a3bcfecfad938f';

function csIsWhitelisted(name) {
  const k = csNormUser(name);
  return CS_VIP_WHITELIST.some(w => k === w || k.startsWith(w));
}

window.csCloud = {
  isWhitelisted(name) {
    return csIsWhitelisted(name);
  },

  async loginOrRegister(username, pin, localState, inviteCode = '') {
    if (!window.csSupabase) return { ok: false, error: 'Supabase SDK not loaded.' };
    const key = csNormUser(username);
    if (key.length < 2) return { ok: false, error: 'Please enter your name (at least 2 letters).' };
    if (String(pin || '').length < 4) return { ok: false, error: 'PIN / Password must be at least 4 characters.' };

    const pinHash = await csSha256(`cs_salt_${key}_${pin}`);
    const { data: existing, error: selErr } = await window.csSupabase
      .from('cs_profiles')
      .select('*')
      .eq('username_key', key)
      .maybeSingle();

    if (selErr) return { ok: false, error: selErr.message };

    const now = Date.now();
    if (existing) {
      if (existing.pin_hash !== pinHash) {
        return { ok: false, error: 'Incorrect PIN / Password for this profile.' };
      }
      return {
        ok: true,
        mode: 'login',
        profile: { usernameKey: existing.username_key, name: existing.display_name },
        state: existing.progress_json || localState
      };
    }

    // New signup: Shaireen is VIP-whitelisted; everyone else MUST provide a valid Invite Code!
    if (!csIsWhitelisted(username)) {
      const cleanedCode = String(inviteCode || '').trim().toUpperCase();
      if (!cleanedCode) {
        return { ok: false, error: 'Private Study Studio: An Invite Code is required to sign up.' };
      }
      const codeHash = await csSha256(`cs_invite_${cleanedCode}`);
      if (codeHash !== CS_INVITE_CODE_HASH) {
        return { ok: false, error: 'Invalid Invite Code. This reviewer is private & invite-only.' };
      }
    }

    // Create new cloud profile with current local progress preserved!
    const { error: insErr } = await window.csSupabase.from('cs_profiles').insert({
      username_key: key,
      display_name: String(username).trim().slice(0, 28),
      pin_hash: pinHash,
      progress_json: localState || {},
      updated_at: now,
      created_at: now
    });
    if (insErr) return { ok: false, error: insErr.message };

    return {
      ok: true,
      mode: 'register',
      profile: { usernameKey: key, name: String(username).trim().slice(0, 28) },
      state: localState
    };
  },

  async saveProgress(usernameKey, stateObj) {
    if (!window.csSupabase || !usernameKey) return false;
    try {
      const { error } = await window.csSupabase
        .from('cs_profiles')
        .update({ progress_json: stateObj, updated_at: Date.now() })
        .eq('username_key', usernameKey);
      return !error;
    } catch (e) {
      return false;
    }
  }
};
