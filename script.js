// Multi-step form behaviour with validation and keyboard accessibility
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('regForm');
  const steps = Array.from(document.querySelectorAll('.form-step'));
  const nextBtn = document.getElementById('nextBtn');
  const backBtn = document.getElementById('backBtn');
  const submitBtn = document.getElementById('submitBtn');
  const currentStepEl = document.getElementById('currentStep');
  const summaryEl = document.getElementById('summary');
  const resultEl = document.getElementById('result');

  let current = 0; // zero-based index for steps array (0 => Step1)
  function showStep(index){
    steps.forEach((s, i) => {
      if(i === index){
        s.classList.remove('hidden');
        s.querySelectorAll('input, button').forEach(el => el.removeAttribute('tabindex'));
      } else {
        s.classList.add('hidden');
        s.querySelectorAll('input, button').forEach(el => el.setAttribute('tabindex','-1'));
      }
    });
    current = index;
    currentStepEl.textContent = (index + 1);
    // focus the first input in visible step
    const firstInput = steps[index].querySelector('input, button');
    if(firstInput) firstInput.focus();
  }

  function validateStep(index){
    const inputs = Array.from(steps[index].querySelectorAll('input'));
    let ok = true;
    inputs.forEach(i => {
      if(!i.checkValidity()){
        i.classList.add('invalid');
        ok = false;
      } else {
        i.classList.remove('invalid');
      }
    });
    return ok;
  }

  nextBtn.addEventListener('click', () => {
    if(!validateStep(0)) {
      // focus first invalid
      const firstInvalid = steps[0].querySelector('.invalid');
      if(firstInvalid) firstInvalid.focus();
      return;
    }
    // populate summary
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    summaryEl.innerHTML = `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p class='hint'>If you want to edit, press Back.</p>`;
    showStep(1);
  });

  backBtn.addEventListener('click', () => {
    showStep(0);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // final validation
    if(!validateStep(0)) {
      showStep(0);
      const firstInvalid = steps[0].querySelector('.invalid');
      if(firstInvalid) firstInvalid.focus();
      return;
    }
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    // simulate send
    resultEl.style.display = 'block';
    resultEl.textContent = `Submitted: ${name} — ${email}`;
    // reset form after submit (optional)
    form.reset();
    showStep(0);
  });

  // Accessibility: allow Enter on focused Next button and keyboard navigation
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){
      // If focus is inside form and on input, don't auto-submit unless in step 2
      const active = document.activeElement;
      if(active && active.tagName.toLowerCase() === 'input') return;
    }
  });

  // Simple HTML-escaping
  function escapeHtml(str){
    return str.replace(/[&<>"]/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  }

  // Start on step 1
  showStep(0);
});