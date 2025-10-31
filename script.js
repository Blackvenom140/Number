// Helper UI
const el = id => document.getElementById(id);
const phoneBtn = el('lookupPhone');
const aadBtn = el('lookupAadhaar');

phoneBtn.addEventListener('click', async () => {
  const num = el('phone').value.trim();
  const out = el('phoneResult');
  out.innerHTML = '';
  if (!/^\d{10}$/.test(num)) { out.innerHTML = '<div class="danger">Enter a valid 10-digit Indian number.</div>'; return; }
  out.innerHTML = '<div class="muted">Looking up…</div>';
  try {
    // Call the public API directly (may be blocked by CORS in some hosts)
    const resp = await fetch(`https://n2d.vercel.app/api?key=freeApi&number=${num}`);
    if (!resp.ok) throw new Error('API error ' + resp.status);
    const data = await resp.json();
    out.innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
  } catch (err) {
    out.innerHTML = '<div class="danger">Error: ' + (err.message || err) + '</div>';
  }
});

aadBtn.addEventListener('click', () => {
  const a = el('aadhaar').value.trim();
  const out = el('aadhaarResult'); out.innerHTML = '';
  if (!/^\d{12}$/.test(a)) { out.innerHTML = '<div class="danger">Enter a valid 12-digit Aadhaar number.</div>'; return; }
  out.innerHTML = '<div class="muted">For privacy & legal reasons this demo will NOT call any Aadhaar API from the browser. See the server example above and deploy a secure server to perform this lookup.</div>';
});
