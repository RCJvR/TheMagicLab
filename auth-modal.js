// ============================================================
// THE MAGIC LAB — auth-modal.js
// Drop-in login/signup modal UI.
// Include AFTER auth.js and auth-modal.css on every page.
// Usage: <script src="auth-modal.js"></script>
//
// This script:
//  1. Builds the modal, and puts its form in the page only while it is open
//  2. Wires up all form interactions
//  3. Replaces the nav auth button with a user chip when signed in
//  4. Exports window.MagicLabModal.open() / .close()
// ============================================================

(function () {

  // ── 1. Inject modal HTML ───────────────────────────────────
  const modalHTML = `
<div class="ml-modal-overlay" id="ml-overlay" role="dialog" aria-modal="true" aria-label="Sign in to The Magic Lab">
  <div class="ml-modal">
    <button class="ml-modal-close" id="ml-close" aria-label="Close">✕</button>
    <div class="ml-modal-logo"><img src="/assets/logo-prism.svg" alt="" style="width:28px;height:28px;vertical-align:-7px;margin-right:4px;">The Magic Lab</div>
    <div class="ml-modal-title" id="ml-modal-title">Welcome back</div>
    <p class="ml-modal-sub" id="ml-modal-sub">Sign in to track your progress</p>

    <!-- Tabs -->
    <div class="ml-tabs">
      <button class="ml-tab ml-active" data-tab="signin" id="ml-tab-signin">Sign In</button>
      <button class="ml-tab" data-tab="signup" id="ml-tab-signup">Create Account</button>
    </div>

    <!-- Sign In form -->
    <div id="ml-form-signin">
      <div class="ml-field">
        <label class="ml-label" for="ml-signin-email">Email or username</label>
        <input class="ml-input" id="ml-signin-email" type="text" inputmode="email" placeholder="you@school.co.za" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false">
      </div>
      <div class="ml-field">
        <label class="ml-label" for="ml-signin-password">Password</label>
        <input class="ml-input" id="ml-signin-password" type="password" placeholder="••••••••" autocomplete="current-password">
      </div>
      <div style="text-align:right;margin:-8px 0 14px;">
        <button type="button" class="ml-forgot-link" id="ml-forgot-link">Forgot password?</button>
      </div>
      <button class="ml-submit" id="ml-btn-signin">Sign In</button>
      <div class="ml-msg ml-msg-error"  id="ml-signin-err"></div>
      <div class="ml-msg ml-msg-success" id="ml-signin-ok"></div>
    </div>

    <!-- Forgot password form -->
    <div id="ml-form-forgot" style="display:none;">
      <p style="font-size:13px;color:rgba(221,225,240,0.60);line-height:1.5;margin-bottom:16px;">Enter the email you signed up with — we'll send you a link to reset your password. A team login has no email: ask your coach for a new password.</p>
      <div class="ml-field">
        <label class="ml-label" for="ml-forgot-email">Email</label>
        <input class="ml-input" id="ml-forgot-email" type="email" placeholder="you@school.co.za" autocomplete="email">
      </div>
      <button class="ml-submit" id="ml-btn-forgot">Send reset link</button>
      <div class="ml-msg ml-msg-error"  id="ml-forgot-err"></div>
      <div class="ml-msg ml-msg-success" id="ml-forgot-ok"></div>
      <div style="text-align:center;margin-top:14px;">
        <button type="button" class="ml-forgot-link" id="ml-forgot-back">← Back to sign in</button>
      </div>
    </div>

    <!-- Sign Up form -->
    <div id="ml-form-signup" style="display:none;">
      <div class="ml-field">
        <label class="ml-label" for="ml-signup-name">Display name</label>
        <input class="ml-input" id="ml-signup-name" type="text" placeholder="e.g. Liam Dlamini" autocomplete="name">
      </div>
      <div class="ml-field">
        <label class="ml-label" for="ml-signup-email">Email</label>
        <input class="ml-input" id="ml-signup-email" type="email" placeholder="you@school.co.za" autocomplete="email">
      </div>
      <div class="ml-field">
        <label class="ml-label" for="ml-signup-password">Password (min 8 characters)</label>
        <input class="ml-input" id="ml-signup-password" type="password" placeholder="••••••••" autocomplete="new-password">
      </div>

      <label class="ml-label" style="margin-bottom:8px;">I am a …</label>
      <div class="ml-role-row" id="ml-role-row">
        <button class="ml-role-btn ml-selected" data-role="student">Student</button>
        <button class="ml-role-btn" data-role="teacher">Teacher</button>
      </div>

      <!-- Grade selector — only shows for students -->
      <div id="ml-grade-section">
        <label class="ml-label" style="margin-bottom:8px;">Grade</label>
        <div class="ml-grade-row" id="ml-grade-row">
          ${[4,5,6,7,8,9,10,11,12].map(g => `<button class="ml-grade-btn" data-grade="${g}">Gr ${g}</button>`).join('')}
        </div>
      </div>

      <!-- Subjects taught — only shows for teachers -->
      <div id="ml-subjects-section" style="display:none;">
        <div class="ml-field">
          <label class="ml-label" for="ml-signup-subjects">Subject(s) you teach <span style="text-transform:none;font-weight:400;">(optional)</span></label>
          <input class="ml-input" id="ml-signup-subjects" type="text" placeholder="e.g. Mathematics, Physical Sciences">
        </div>
      </div>

      <div class="ml-field">
        <label class="ml-label" for="ml-signup-school">School</label>
        <input class="ml-input" id="ml-signup-school" type="text" placeholder="e.g. Westerford High School" autocomplete="organization">
      </div>

      <div class="ml-field">
        <label class="ml-label" for="ml-signup-province">Province <span style="text-transform:none;font-weight:400;">(optional)</span></label>
        <select class="ml-input" id="ml-signup-province">
          <option value="">Select province…</option>
          <option>Eastern Cape</option>
          <option>Free State</option>
          <option>Gauteng</option>
          <option>KwaZulu-Natal</option>
          <option>Limpopo</option>
          <option>Mpumalanga</option>
          <option>Northern Cape</option>
          <option>North West</option>
          <option>Western Cape</option>
        </select>
      </div>

      <p class="ml-promise">We never sell your data or give it to advertisers. <a href="/privacy.html" target="_blank" rel="noopener">Privacy policy</a></p>
      <button class="ml-submit" id="ml-btn-signup">Create Account</button>
      <div class="ml-msg ml-msg-error"  id="ml-signup-err"></div>
      <div class="ml-msg ml-msg-success" id="ml-signup-ok"></div>
    </div>

  </div>
</div>`;

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // ── 2. State ───────────────────────────────────────────────
  let _activeTab    = 'signin';
  let _selectedRole  = 'student';
  let _selectedGrade = null;

  // ── 3. Element refs ────────────────────────────────────────
  const overlay       = () => document.getElementById('ml-overlay');
  const formSignin    = () => document.getElementById('ml-form-signin');
  const formSignup    = () => document.getElementById('ml-form-signup');
  const formForgot    = () => document.getElementById('ml-form-forgot');
  const gradeSection  = () => document.getElementById('ml-grade-section');
  const subjectsSection = () => document.getElementById('ml-subjects-section');
  const signinErr     = () => document.getElementById('ml-signin-err');
  const signinOk      = () => document.getElementById('ml-signin-ok');
  const signupErr     = () => document.getElementById('ml-signup-err');
  const signupOk      = () => document.getElementById('ml-signup-ok');
  const forgotErr     = () => document.getElementById('ml-forgot-err');
  const forgotOk      = () => document.getElementById('ml-forgot-ok');

  // ── 4. Open / close ────────────────────────────────────────
  // The card, with its email and password boxes, is only in the page while the
  // window is open. Phones look for password boxes, even hidden ones, and offer
  // to fill them in: with the card always there, an iPhone that has the site on
  // its home screen asked for the password on every page, signed in or not.
  const _card = overlay().firstElementChild;
  let _cardTimer = 0;
  function _mountCard() {
    clearTimeout(_cardTimer);
    if (_card.isConnected) return;
    overlay().appendChild(_card);
    void _card.offsetWidth; // so the opening animation still plays
  }

  // role ('teacher' or 'student') picks that button on the sign-up form.
  function openModal(tab = 'signin', role) {
    const wasOpen = overlay().classList.contains('ml-open');
    _mountCard();
    // Re-opening while already open (a second trigger click) must not wipe the
    // tab or messages the user is looking at.
    if (!wasOpen || tab !== _activeTab) _switchTab(tab);
    if (role) document.querySelector(`#ml-role-row [data-role="${role}"]`)?.click();
    overlay().classList.add('ml-open');
    document.body.style.overflow = 'hidden';
    if (!wasOpen) {
      _returnFocus = document.activeElement;
      // Put the cursor in the first empty field so typing starts in a predictable place.
      setTimeout(_focusFirstField, 30);
    }
  }

  let _returnFocus = null;

  function _visibleFields() {
    return Array.from(overlay().querySelectorAll('input, select, textarea'))
      .filter(el => el.offsetParent !== null && !el.disabled);
  }

  function _focusFirstField() {
    const fields = _visibleFields();
    const target = fields.find(el => !el.value) || fields[0];
    if (target) target.focus();
  }

  // True once the user has typed or chosen anything in the visible form — from then
  // on only the close button (or a successful sign-in) closes the window.
  function _hasInput() {
    // Only typed text counts; dropdowns and checkboxes start with a value of their own.
    return _visibleFields().some(el =>
      (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !/^(checkbox|radio|hidden)$/.test(el.type))) &&
      String(el.value || '').trim() !== '');
  }

  function closeModal() {
    if (!overlay().classList.contains('ml-open')) return;
    overlay().classList.remove('ml-open');
    document.body.style.overflow = '';
    _clearMessages();
    _cardTimer = setTimeout(() => _card.remove(), 350); // after the closing fade
    if (_returnFocus && document.contains(_returnFocus) && _returnFocus.focus) {
      try { _returnFocus.focus(); } catch (e) { /* element no longer focusable */ }
    }
    _returnFocus = null;
  }

  // ── 5. Tab switching ───────────────────────────────────────
  function _switchTab(tab) {
    _activeTab = tab;
    document.querySelector('.ml-tabs').style.display = '';
    document.getElementById('ml-tab-signin').classList.toggle('ml-active', tab === 'signin');
    document.getElementById('ml-tab-signup').classList.toggle('ml-active', tab === 'signup');
    formSignin().style.display = tab === 'signin' ? '' : 'none';
    formSignup().style.display = tab === 'signup' ? '' : 'none';
    formForgot().style.display = 'none';
    document.getElementById('ml-modal-title').textContent =
      tab === 'signin' ? 'Welcome back' : 'Create your account';
    document.getElementById('ml-modal-sub').textContent =
      tab === 'signin' ? 'Sign in to track your progress' : 'Free to start — join the lab today';
    _clearMessages();
  }

  document.getElementById('ml-tab-signin').addEventListener('click', () => _switchTab('signin'));
  document.getElementById('ml-tab-signup').addEventListener('click', () => _switchTab('signup'));

  // ── 5b. Forgot password sub-view ───────────────────────────
  // Not a third tab — it's reached only from "Forgot password?" under
  // the sign-in form, and always returns to sign-in, so the tab row
  // itself hides while it's showing rather than gaining a third tab.
  function _showForgot() {
    _activeTab = 'forgot';
    document.querySelector('.ml-tabs').style.display = 'none';
    formSignin().style.display = 'none';
    formSignup().style.display = 'none';
    formForgot().style.display = '';
    document.getElementById('ml-modal-title').textContent = 'Reset your password';
    document.getElementById('ml-modal-sub').textContent = "We'll email you a link";
    _clearMessages();
    const prefill = document.getElementById('ml-signin-email').value.trim();
    if (prefill.includes('@')) document.getElementById('ml-forgot-email').value = prefill;
  }

  document.getElementById('ml-forgot-link').addEventListener('click', _showForgot);
  document.getElementById('ml-forgot-back').addEventListener('click', () => _switchTab('signin'));

  document.getElementById('ml-btn-forgot').addEventListener('click', async () => {
    const btn   = document.getElementById('ml-btn-forgot');
    const email = document.getElementById('ml-forgot-email').value.trim();
    if (!email) { _showErr(forgotErr(), 'Please enter your email.'); return; }
    if (!email.includes('@')) { _showErr(forgotErr(), 'A team login has no email. Ask your coach for a new password.'); return; }

    _clearMessages();
    btn.disabled = true; btn.textContent = 'Sending…';
    const { error } = await window.MagicLabAuth.sendPasswordReset(email);
    btn.disabled = false; btn.textContent = 'Send reset link';

    if (error) {
      _showErr(forgotErr(), _friendlyError(error.message));
    } else {
      // Supabase returns success here even for an unregistered email
      // (so the form can't be used to probe which emails have
      // accounts) — the message reflects that honestly.
      _showOk(forgotOk(), "✓ If that email has an account, a reset link is on its way.");
    }
  });

  // ── 6. Role selector ───────────────────────────────────────
  document.querySelectorAll('#ml-role-row .ml-role-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      _selectedRole = btn.dataset.role;
      document.querySelectorAll('#ml-role-row .ml-role-btn').forEach(b => b.classList.remove('ml-selected'));
      btn.classList.add('ml-selected');
      gradeSection().style.display = _selectedRole === 'student' ? '' : 'none';
      subjectsSection().style.display = _selectedRole === 'teacher' ? '' : 'none';
    });
  });

  // ── 7. Grade selector ──────────────────────────────────────
  document.querySelectorAll('#ml-grade-row .ml-grade-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      _selectedGrade = parseInt(btn.dataset.grade);
      document.querySelectorAll('#ml-grade-row .ml-grade-btn').forEach(b => b.classList.remove('ml-selected'));
      btn.classList.add('ml-selected');
    });
  });

  // Usually the change event has already fired, profile and all, by the time
  // signIn()/signUp() returns, so there is nothing left to wait for.
  function _alreadyIn() {
    const profile = window.MagicLabAuth.getProfile();
    if (!profile) return false;
    _renderNavAuth(profile);
    closeModal();
    return true;
  }

  // ── 8. Sign In ─────────────────────────────────────────────
  document.getElementById('ml-btn-signin').addEventListener('click', async () => {
    const btn      = document.getElementById('ml-btn-signin');
    const email    = document.getElementById('ml-signin-email').value.trim();
    const password = document.getElementById('ml-signin-password').value;

    if (!email || !password) { _showErr(signinErr(), 'Please fill in all fields.'); return; }

    _clearMessages();
    btn.disabled = true; btn.textContent = 'Signing in…';
    const { error } = await window.MagicLabAuth.signIn(email, password);

    if (error) {
      btn.disabled = false; btn.textContent = 'Sign In';
      _showErr(signinErr(), _friendlyError(error.message));
    } else {
      _showOk(signinOk(), '✓ Signed in! Loading your progress…');
      // Wait for onAuthStateChange + profile fetch to settle before closing.
      // A fixed setTimeout races against the async profile fetch and loses.
      // signIn() triggers onAuthStateChange, which fires magiclab:auth:change
      // once the profile fetch resolves — that's the real "done" signal.
      if (_alreadyIn()) return;
      const _onReady = (e) => {
        if (!e.detail?.profile) return; // ignore spurious fires with null profile
        document.removeEventListener('magiclab:auth:change', _onReady);
        _renderNavAuth(e.detail.profile);
        closeModal();
      };
      document.addEventListener('magiclab:auth:change', _onReady);
      // Safety fallback: close after 3s regardless, so the modal never gets stuck
      setTimeout(() => {
        document.removeEventListener('magiclab:auth:change', _onReady);
        const profile = window.MagicLabAuth?.getProfile();
        if (profile) _renderNavAuth(profile);
        closeModal();
      }, 3000);
    }
  });

  // ── 9. Sign Up ─────────────────────────────────────────────
  document.getElementById('ml-btn-signup').addEventListener('click', async () => {
    const btn      = document.getElementById('ml-btn-signup');
    const name     = document.getElementById('ml-signup-name').value.trim();
    const email    = document.getElementById('ml-signup-email').value.trim();
    const password = document.getElementById('ml-signup-password').value;
    const school   = document.getElementById('ml-signup-school').value.trim();
    const province = document.getElementById('ml-signup-province').value;
    const subjects = document.getElementById('ml-signup-subjects').value.trim();

    if (!name || !email || !password) { _showErr(signupErr(), 'Please fill in all fields.'); return; }
    if (password.length < 8)          { _showErr(signupErr(), 'Password must be at least 8 characters.'); return; }
    if (!school) { _showErr(signupErr(), 'Please enter your school.'); return; }
    if (_selectedRole === 'student' && !_selectedGrade) {
      _showErr(signupErr(), 'Please select your grade.'); return;
    }

    _clearMessages();
    btn.disabled = true; btn.textContent = 'Creating account…';
    const { error } = await window.MagicLabAuth.signUp(
      email, password, name, _selectedRole,
      _selectedRole === 'student' ? _selectedGrade : null,
      { school, province, subjects: _selectedRole === 'teacher' ? subjects : null }
    );
    btn.disabled = false; btn.textContent = 'Create Account';

    if (error) {
      _showErr(signupErr(), _friendlyError(error.message));
    } else {
      // With email confirmation off, signup immediately creates a session.
      // Wait for the profile to be ready then close, same as sign-in.
      _showOk(signupOk(), _selectedRole === 'teacher'
        ? '✓ Account created! Teacher access needs approval. You can use the site as a student until then. Signing you in…'
        : '✓ Account created! Signing you in…');
      if (_alreadyIn()) return;
      const _onReady = (e) => {
        if (!e.detail?.profile) return;
        document.removeEventListener('magiclab:auth:change', _onReady);
        _renderNavAuth(e.detail.profile);
        closeModal();
      };
      document.addEventListener('magiclab:auth:change', _onReady);
      setTimeout(() => {
        document.removeEventListener('magiclab:auth:change', _onReady);
        const profile = window.MagicLabAuth?.getProfile();
        if (profile) _renderNavAuth(profile);
        closeModal();
      }, 3000);
    }
  });

  // ── 10. Close button + overlay click ──────────────────────
  document.getElementById('ml-close').addEventListener('click', closeModal);

  // Backdrop clicks: a click only counts if it both STARTED and ENDED on the backdrop.
  // Selecting text in a field and releasing the mouse outside the card produces a
  // click on the backdrop, which used to close the window mid-typing. And once the
  // user has typed anything, the backdrop no longer closes it at all.
  let _downOnBackdrop = false;
  overlay().addEventListener('pointerdown', (e) => { _downOnBackdrop = e.target === overlay(); });
  overlay().addEventListener('click', (e) => {
    const fromBackdrop = _downOnBackdrop && e.target === overlay();
    _downOnBackdrop = false;
    if (fromBackdrop && !_hasInput()) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!overlay().classList.contains('ml-open')) return;
    if (e.key === 'Escape') {
      // Escape is often pressed to dismiss the browser's saved-login dropdown;
      // don't throw away what the user has typed.
      if (!_hasInput()) closeModal();
      return;
    }
    // Keep Tab inside the window so focus can't wander to the page behind it.
    if (e.key === 'Tab') {
      const items = Array.from(overlay().querySelectorAll('button, input, select, textarea, a[href]'))
        .filter(el => el.offsetParent !== null && !el.disabled);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (!overlay().contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ── 10b. Enter key submits the active form ─────────────────
  // Attached to document (not overlay) so the element is guaranteed to exist.
  // Guard with ml-open so it only fires when the modal is actually visible.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (!overlay().classList.contains('ml-open')) return;
    if (e.target.tagName === 'BUTTON') return;
    if (e.target.tagName === 'TEXTAREA') return;
    e.preventDefault();
    if (_activeTab === 'signin') {
      document.getElementById('ml-btn-signin').click();
    } else if (_activeTab === 'forgot') {
      document.getElementById('ml-btn-forgot').click();
    } else {
      document.getElementById('ml-btn-signup').click();
    }
  });

  // ── 11. Nav rendering ─────────────────────────────────────
  // Listen for auth state changes and re-render the nav chip.
  // We use MagicLabAuth.onAuthChange rather than the DOM event so we
  // always get the final settled state after profile fetch completes.
  document.addEventListener('magiclab:auth:ready', ({ detail: { profile } }) => {
    if (!overlay().classList.contains('ml-open')) {
      _renderNavAuth(profile);
    }
  });

  // Re-render immediately on every auth state change (sign-in, sign-out, token refresh).
  // This replaces the 5s timeout path for the common case — the timeout is now just a fallback.
  document.addEventListener('magiclab:auth:change', ({ detail: { profile } }) => {
    if (!overlay().classList.contains('ml-open')) {
      _renderNavAuth(profile);
    }
  });

  // Re-render whenever auth state changes
  document.addEventListener('DOMContentLoaded', () => {
    const existing = document.querySelectorAll('[data-ml-auth]');
    existing.forEach(el => _wireAuthTrigger(el));
  });

  // Registered once, not per-render (_renderNavAuth can fire many times
  // across a page's life as auth state changes) — closes whichever user
  // menu is open on an outside click or Escape, regardless of how many
  // [data-ml-auth] targets exist on the page.
  function _closeUserMenu(menu) {
    menu.classList.remove('ml-open');
    const btn = menu.previousElementSibling;
    if (btn && btn.id === 'ml-user-chip-btn') btn.setAttribute('aria-expanded', 'false');
  }
  // The menu hangs from the right edge of the account button. When a header wraps
  // on a phone that button can sit at the left, so slide the menu to stay on screen.
  function _placeUserMenu(menu) {
    menu.style.right = '';
    const gap = 8, vw = document.documentElement.clientWidth;
    const wrap = menu.parentElement.getBoundingClientRect();
    const right = wrap.right - (parseFloat(getComputedStyle(menu).right) || 0);
    const fit = Math.max(Math.min(right, vw - gap), menu.offsetWidth + gap);
    if (fit !== right) menu.style.right = (wrap.right - fit) + 'px';
  }
  window.addEventListener('resize', () => {
    document.querySelectorAll('.ml-user-menu.ml-open').forEach(_placeUserMenu);
  });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.ml-user-menu.ml-open').forEach(menu => {
      if (!menu.parentElement.contains(e.target)) _closeUserMenu(menu);
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.ml-user-menu.ml-open').forEach(_closeUserMenu);
  });

  // The School admin link shows only for the people who look after a school. Asked once per
  // visit and remembered. Like the Admin link it is a convenience: the database does the checking.
  let _schoolAsk = null;
  function _schoolAdminLink(target, profile) {
    const link = target.querySelector('[data-ml-school-link]'), key = 'ml-school-admin:' + profile.id;
    let known = null;
    try { known = sessionStorage.getItem(key); } catch (e) {}
    if (known !== null) { link.style.display = known === '1' ? '' : 'none'; link.hidden = known !== '1'; return; }
    link.style.display = 'none';
    const client = window.MagicLabAuth?._supabase?.();
    if (!client) return;
    _schoolAsk = _schoolAsk || client.rpc('my_school');
    _schoolAsk.then(({ data, error }) => {
      if (error || !data) { _schoolAsk = null; return; }
      const yes = (data.admin_of || []).length > 0;
      try { sessionStorage.setItem(key, yes ? '1' : '0'); } catch (e) {}
      if (yes) { link.hidden = false; link.style.display = ''; }
    }, () => { _schoolAsk = null; });
  }

  function _renderNavAuth(profile) {
    // Use a stable wrapper approach instead of outerHTML replacement.
    // outerHTML destroys the element reference, making subsequent
    // querySelectorAll calls find a different node each time.
    const targets = document.querySelectorAll('[data-ml-auth]');
    targets.forEach(target => {
      if (profile) {
        const initials = profile.display_name
          ? profile.display_name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()
          : profile.email[0].toUpperCase();
        const isTeacher = profile.role === 'teacher';
        // Hardcoded to the one admin account, matching the same UUID check
        // the admin_list_cdv/admin_set_cdv_status SQL functions use
        // server-side — this link is just a navigation convenience, not a
        // security boundary; admin.html's actual protection is those RPC
        // calls checking auth.uid() themselves, so showing/hiding this link
        // client-side can't grant access to anyone the server wouldn't
        // already allow in.
        const isAdmin = profile.id === '31a201b0-f426-455a-973a-b1862001b748';
        // Replace content in-place rather than swapping the element itself.
        // target is now the positioning wrapper for a trigger button + a
        // dropdown menu that replaces what used to be a permanently-visible
        // name + separate "Sign out" text sitting in the header, plus the
        // "My Progress" button every tool page repeated in its own header.
        target.className = 'ml-user-chip-wrap';
        target.onclick = null;
        target.innerHTML = `
          <div class="ml-user-chip" id="ml-user-chip-btn" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false">
            <div class="ml-user-avatar">${initials}</div>
            <span class="ml-user-name">${profile.display_name || profile.email.split('@')[0]}</span>
            <svg class="ml-user-chevron" width="9" height="9" viewBox="0 0 10 10" fill="none"><path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <div class="ml-user-menu" id="ml-user-menu">
            <a href="/account.html" class="ml-user-menu-item"><span class="ml-umi-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span> My Account</a>
            <a href="/dashboard-student.html" class="ml-user-menu-item"><span class="ml-umi-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg></span> My dashboard</a>
            <a href="/dashboard-student.html#notebook" class="ml-user-menu-item"><span class="ml-umi-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></svg></span> My notebook</a>
            ${isTeacher ? '<a href="/dashboard-teacher.html" class="ml-user-menu-item"><span class="ml-umi-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></span> Teacher Dashboard</a>' : ''}
            ${isAdmin ? '' : '<a href="/school-admin.html" class="ml-user-menu-item" data-ml-school-link hidden><span class="ml-umi-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-5h6v5"/></svg></span> School admin</a>'}
            ${isAdmin ? '<a href="/admin.html" class="ml-user-menu-item"><span class="ml-umi-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span> Admin</a>' : ''}
            <div class="ml-user-menu-sep"></div>
            <button class="ml-user-menu-item ml-user-menu-signout" id="ml-signout-btn" type="button"><span class="ml-umi-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg></span> Sign out</button>
          </div>`;

        if (!isAdmin) _schoolAdminLink(target, profile);

        const chipBtn = target.querySelector('#ml-user-chip-btn');
        const menu    = target.querySelector('#ml-user-menu');
        const toggleMenu = () => {
          document.querySelectorAll('.ml-user-menu.ml-open').forEach(m => { if (m !== menu) _closeUserMenu(m); });
          const open = menu.classList.toggle('ml-open');
          if (open) _placeUserMenu(menu);
          chipBtn.setAttribute('aria-expanded', String(open));
        };
        chipBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleMenu(); });
        // chipBtn is a div[role="button"] (a real <button> can't nest inside
        // the <button data-ml-auth> this replaces), so Enter/Space activation
        // has to be wired manually — a native button gets this for free.
        chipBtn.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMenu(); }
        });

        // Wire sign-out separately so it doesn't rely on inline onclick
        const soBtn = target.querySelector('#ml-signout-btn');
        if (soBtn) {
          soBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            await window.MagicLabAuth.signOut();
            location.reload();
          });
        }
      } else {
        target.className = 'nav-pill ml-auth-btn';
        target.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Sign in';
        target.onclick = () => openModal('signin');
      }
    });
    document.dispatchEvent(new CustomEvent('magiclab:nav:rendered', { detail: { profile } }));
  }

  // ── 12. Utility ───────────────────────────────────────────
  function _showErr(el, msg) { if (!el) return; el.textContent = msg; el.className = 'ml-msg ml-msg-error ml-show'; }
  function _showOk(el, msg)  { if (!el) return; el.textContent = msg; el.className = 'ml-msg ml-msg-success ml-show'; }
  function _clearMessages()  {
    [signinErr(), signinOk(), signupErr(), signupOk(), forgotErr(), forgotOk()].forEach(el => {
      if (el) el.classList.remove('ml-show');
    });
  }

  function _friendlyError(msg) {
    if (!msg) return 'Something went wrong. Please try again.';
    if (msg.includes('Invalid login')) return 'That email, username or password is not right.';
    if (msg.includes('banned')) return 'This login is switched off. Ask your coach about it.';
    if (msg.includes('already registered')) return 'An account with this email already exists. Try signing in.';
    if (msg.includes('Email not confirmed')) return 'Please confirm your email address before signing in.';
    if (msg.includes('Password should')) return 'Password must be at least 8 characters.';
    if (msg.includes('valid email')) return 'Please enter a valid email address.';
    return msg;
  }

  function _wireAuthTrigger(el) {
    // Once signed in the same element becomes the account pill and its menu;
    // a click there (its edge, a menu link) must not open sign-in.
    el.addEventListener('click', () => { if (el.classList.contains('ml-user-chip-wrap')) return; openModal(); });
  }

  // Everything above is wired to the card itself, so it can leave the page now.
  _card.remove();

  // ── 13. Public API ────────────────────────────────────────
  window.MagicLabModal = { open: openModal, close: closeModal };

  // Loaded after sign-in had already finished (the toolbar adds this script to
  // pages whose header had no account button): draw the current state now,
  // because the "auth ready" event has already been and gone.
  if (window.MagicLabAuth) _renderNavAuth(window.MagicLabAuth.getProfile());

})();
