(() => {
  const dialog = document.querySelector('#inquiry-dialog');
  const form = document.querySelector('#inquiry-form');
  const topic = document.querySelector('#topic');
  const formView = document.querySelector('#form-view');
  const draftView = document.querySelector('#draft-view');
  const draft = document.querySelector('#draft-text');
  const status = document.querySelector('#status');
  const inquiryVehicle = document.querySelector('#inquiry-vehicle');
  let selectedVehicle = '';
  let trigger = null;
  document.querySelectorAll('.mobile-menu a').forEach(link => link.addEventListener('click', () => { link.closest('details').open = false; }));
  const showForm = () => { formView.hidden = false; draftView.hidden = true; status.textContent = ''; dialog.setAttribute('aria-labelledby', 'inquiry-title'); };
  document.querySelectorAll('[data-inquire]').forEach(button => {
    button.addEventListener('click', () => {
      trigger = button;
      showForm();
      topic.value = button.dataset.inquire || '';
      selectedVehicle = button.dataset.vehicle || '';
      if (inquiryVehicle) { inquiryVehicle.hidden = !selectedVehicle; inquiryVehicle.textContent = selectedVehicle ? 'Vehicle: ' + selectedVehicle : ''; }
      dialog.showModal();
      topic.focus();
    });
  });
  document.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { trigger?.focus(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    draft.value = 'RIDGEWELL MOTOR CO. | INQUIRY DRAFT\n\nName: ' + data.get('name').trim() + '\nEmail: ' + data.get('email').trim() + '\nInterest: ' + data.get('topic') + (selectedVehicle ? '\nVehicle: ' + selectedVehicle : '') + '\n\n' + data.get('message').trim();
    formView.hidden = true;
    draftView.hidden = false;
    draftView.querySelector('h2').id = 'draft-title';
    dialog.setAttribute('aria-labelledby', 'draft-title');
    document.querySelector('#copy').focus();
  });
  document.querySelector('#edit').addEventListener('click', () => { showForm(); topic.focus(); });
  document.querySelector('#copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(draft.value); status.textContent = 'Draft copied.'; }
    catch { draft.focus(); draft.select(); status.textContent = 'Draft selected. Use your device’s copy command.'; }
  });
})();
