// ==UserScript==
// @name         E-Hentai 快速语言标签
// @namespace    local.ehentai.quick-language-tags
// @version      1.1.2
// @description  在标签输入框同一行添加语言快捷按钮
// @match        https://exhentai.org/g/*
// @match        https://e-hentai.org/g/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  function addButtons() {
    var field = document.getElementById('newtagfield');
    var tagButton = document.getElementById('newtagbutton');
    if (!field || !tagButton || document.getElementById('quick-language-tags')) return;

    var tagForm = tagButton.parentNode;
    var controls = document.createElement('span');
    controls.id = 'quick-language-tags';
    controls.style.cssText = 'display:inline-flex !important; position:static !important; vertical-align:middle; gap:3px; margin-left:5px; white-space:nowrap;';

    var options = [
      ['日本語', 'Japanese'],
      ['English', 'English'],
      ['한국어', 'Korean']
    ];

    for (var i = 0; i < options.length; i++) {
      (function (option) {
        var button = document.createElement('button');
        button.type = 'button';
        button.appendChild(document.createTextNode(option[0]));
        button.style.cssText = 'display:inline-block !important; position:static !important; vertical-align:middle; padding:2px 5px; cursor:pointer;';
        button.onclick = function () {
          field.value = option[1];
          if (typeof window.tag_from_field === 'function') window.tag_from_field();
          else tagButton.click();
        };
        controls.appendChild(button);
      })(options[i]);
    }

    // Keep every control on the form's existing row; shrink the long input to fit.
    tagForm.style.setProperty('display', 'flex', 'important');
    tagForm.style.setProperty('align-items', 'center', 'important');
    tagForm.style.setProperty('flex-wrap', 'nowrap', 'important');
    tagForm.style.setProperty('width', '100%', 'important');
    field.style.setProperty('width', 'auto', 'important');
    field.style.setProperty('min-width', '80px', 'important');
    field.style.setProperty('flex', '1 1 auto', 'important');
    field.removeAttribute('size');
    tagButton.style.setProperty('flex', '0 0 auto', 'important');
    tagButton.insertAdjacentElement('afterend', controls);
  }

  addButtons();
  window.setTimeout(addButtons, 500);
  window.setTimeout(addButtons, 1500);
})();

