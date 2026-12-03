/* ---------------------------------------------------------------------------
 * Formulaires Formspree — assets/form.js
 *
 * Version allégée du handler présent dans index.html : aucun champ de fichier.
 * Les photos de carrosserie se transmettent uniquement via WhatsApp (voir les
 * boutons pré-remplis générés par contact_form_block() dans generate-services.py).
 *
 * Câblage par data-attributes : form[data-formspree], [data-form-feedback],
 * [data-submit-text]. Aucun ID figé → N formulaires possibles sans modifier ce JS.
 * --------------------------------------------------------------------------- */
(function () {
  'use strict';

  if (window.__mecanooForm) return; // garde anti double inclusion
  window.__mecanooForm = true;

  var forms = document.querySelectorAll('form[data-formspree]');

  Array.prototype.forEach.call(forms, function (form) {
    var feedback = form.querySelector('[data-form-feedback]');
    var button = form.querySelector('button[type="submit"]');
    var label = form.querySelector('[data-submit-text]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (feedback) {
        feedback.className = 'mt-4 hidden text-sm';
        feedback.textContent = '';
      }
      if (button) button.disabled = true;
      if (label) label.textContent = 'Envoi en cours...';

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (res) {
        if (res.ok) {
          window.location.href = 'thank-you.html';
          return;
        }
        throw new Error('submit_failed');
      }).catch(function () {
        if (feedback) {
          feedback.className = 'mt-4 block text-sm text-amber-400';
          feedback.innerHTML = 'Envoi impossible pour le moment. Vous pouvez nous joindre directement via <a href="https://wa.me/33603439954" target="_blank" rel="noopener noreferrer" class="font-bold underline hover:text-white">WhatsApp (+33 6 03 43 99 54)</a>.';
        } else {
          window.alert('Envoi impossible pour le moment. Merci de réessayer ou de passer par WhatsApp.');
        }
      }).finally(function () {
        if (button) button.disabled = false;
        if (label) label.textContent = 'Envoyer la demande de devis';
      });
    });
  });
})();
