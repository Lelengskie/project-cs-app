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

const CS_VIP_WHITELIST = ['shaireen', 'bryan'];
const CS_ADMIN_NAMES = ['bryan'];
const CS_INVITE_CODE_HASH = '77003eccae048b270f3cccf7aa8b412bb5373b2456bb8dcba4a3bcfecfad938f';

function csIsWhitelisted(name) {
  const k = csNormUser(name);
  return CS_VIP_WHITELIST.includes(k);
}

function csIsAdmin(name) {
  const k = csNormUser(name);
  return CS_ADMIN_NAMES.includes(k);
}

const csFailTrack = { count: 0, until: 0 };

function csGenerateRandomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const part = (n) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `CS-${part(4)}-${part(4)}`;
}

window.csCloud = {
  isWhitelisted(name) {
    return csIsWhitelisted(name);
  },

  isAdmin(name) {
    return csIsAdmin(name);
  },

  async loginOrRegister(username, pin, localState, inviteCode = '') {
    if (!window.csSupabase) return { ok: false, error: 'Supabase SDK not loaded.' };
    if (Date.now() < csFailTrack.until) {
      const secs = Math.ceil((csFailTrack.until - Date.now()) / 1000);
      return { ok: false, error: `Too many failed attempts. Please wait ${secs}s before trying again.` };
    }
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
        csFailTrack.count += 1;
        if (csFailTrack.count >= 5) {
          csFailTrack.until = Date.now() + 60000;
          csFailTrack.count = 0;
          return { ok: false, error: 'Incorrect PIN. Locked for 60 seconds after 5 failed attempts.' };
        }
        return { ok: false, error: 'This username is already taken. Incorrect PIN / Password.' };
      }
      csFailTrack.count = 0;
      return {
        ok: true,
        mode: 'login',
        profile: { usernameKey: existing.username_key, name: existing.display_name },
        state: existing.progress_json || localState
      };
    }

    // New signup: Shaireen & Bryan are VIP-whitelisted; everyone else MUST provide a valid Invite Code!
    let matchedDbCode = null;
    if (!csIsWhitelisted(username)) {
      const cleanedCode = String(inviteCode || '').trim().toUpperCase();
      if (!cleanedCode) {
        return { ok: false, error: 'Private Study Studio: An Invite Code is required to sign up.' };
      }
      const codeHash = await csSha256(`cs_invite_${cleanedCode}`);
      if (codeHash !== CS_INVITE_CODE_HASH) {
        // Check Bryan's generated codes in Supabase cs_invite_codes table
        const { data: codeRow, error: codeErr } = await window.csSupabase
          .from('cs_invite_codes')
          .select('*')
          .eq('code', cleanedCode)
          .maybeSingle();

        if (codeErr || !codeRow || !codeRow.active || (codeRow.uses_count >= codeRow.max_uses)) {
          return { ok: false, error: 'Invalid, revoked, or already-used Invite Code.' };
        }
        matchedDbCode = codeRow;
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

    // Mark generated invite code as used
    if (matchedDbCode) {
      const nextUses = (matchedDbCode.uses_count || 0) + 1;
      const usedList = [matchedDbCode.used_by, String(username).trim()].filter(Boolean).join(', ');
      await window.csSupabase
        .from('cs_invite_codes')
        .update({
          uses_count: nextUses,
          used_by: usedList,
          active: nextUses < matchedDbCode.max_uses
        })
        .eq('code', matchedDbCode.code);
    }

    return {
      ok: true,
      mode: 'register',
      profile: { usernameKey: key, name: String(username).trim().slice(0, 28) },
      state: localState
    };
  },

  async listInviteCodes() {
    if (!window.csSupabase) return { ok: false, error: 'Supabase not loaded', data: [] };
    const { data, error } = await window.csSupabase
      .from('cs_invite_codes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    if (error) return { ok: false, error: error.message, data: [] };
    return { ok: true, data: data || [] };
  },

  async createInviteCode(createdBy, note = '', maxUses = 1) {
    if (!window.csSupabase) return { ok: false, error: 'Supabase not loaded' };
    const code = csGenerateRandomCode();
    const row = {
      code,
      created_by: createdBy || 'Bryan',
      note: String(note || '').trim().slice(0, 40),
      max_uses: Math.max(1, Number(maxUses) || 1),
      uses_count: 0,
      used_by: '',
      active: true,
      created_at: Date.now()
    };
    const { error } = await window.csSupabase.from('cs_invite_codes').insert(row);
    if (error) return { ok: false, error: error.message };
    return { ok: true, row };
  },

  async revokeInviteCode(code) {
    if (!window.csSupabase) return false;
    const { error } = await window.csSupabase
      .from('cs_invite_codes')
      .update({ active: false })
      .eq('code', code);
    return !error;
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
