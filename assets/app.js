(function () {
  "use strict";

  var data = window.UM_POLICY_DATA;
  var icons = window.UM_ICON_SYSTEM;
  var state = {
    assignmentTitle: "Assignment use guide",
    embedMode: "data",
    hostedBase: "",
    include: {},
    selected: {}
  };

  var els = {};

  function $(selector) {
    return document.querySelector(selector);
  }

  function escapeHtml(value) {
    return icons.escapeHtml(value);
  }

  function initState() {
    data.categories.forEach(function (category) {
      state.include[category.id] = true;
      state.selected[category.id] = category.defaultOption || category.options[0].id;
    });
  }

  function optionFor(category) {
    var selected = state.selected[category.id];
    return category.options.find(function (option) { return option.id === selected; }) || category.options[0];
  }

  function statusLabel(status) {
    return (data.statuses[status] && data.statuses[status].label) || status;
  }

  function renderMenu() {
    els.menuList.innerHTML = data.categories.map(function (category) {
      var option = optionFor(category);
      var status = icons.statusStyles[option.status];
      var previewSvg = icons.createIconSvg(category.icon, option.status, {
        title: category.label + ": " + option.label,
        badgeText: option.badge
      });
      return '' +
        '<article class="menu-row" data-category="' + escapeHtml(category.id) + '">' +
        '  <label class="include-check">' +
        '    <input type="checkbox" data-include="' + escapeHtml(category.id) + '"' + (state.include[category.id] ? " checked" : "") + '>' +
        '    <span class="sr-only">Include ' + escapeHtml(category.label) + '</span>' +
        '  </label>' +
        '  <div class="row-icon" aria-hidden="true">' + previewSvg + '</div>' +
        '  <div class="row-main">' +
        '    <div class="row-topline">' +
        '      <span class="row-label">' + escapeHtml(category.label) + '</span>' +
        '      <span class="status-chip" style="background:' + status.chipBg + ';color:' + status.chipText + '">' + escapeHtml(statusLabel(option.status)) + '</span>' +
        '    </div>' +
        '    <label class="select-wrap">' +
        '      <span>' + escapeHtml(category.prompt) + '</span>' +
        '      <select data-select="' + escapeHtml(category.id) + '">' +
        category.options.map(function (item) {
          return '<option value="' + escapeHtml(item.id) + '"' + (item.id === option.id ? " selected" : "") + '>' + escapeHtml(item.label) + '</option>';
        }).join("") +
        '      </select>' +
        '    </label>' +
        '    <p class="row-summary">' + escapeHtml(option.summary) + '</p>' +
        '  </div>' +
        '</article>';
    }).join("");
  }

  function iconHtml(category, option) {
    var title = category.label + ": " + option.label;
    var alt = title + " icon";
    var src = "";
    var style = 'width:42px;height:42px;display:block;border:0;';

    if (state.embedMode === "text") {
      var code = icons.shortCode(category, option);
      var chip = icons.statusStyles[option.status];
      return '<span aria-label="' + escapeHtml(alt) + '" style="box-sizing:border-box;width:42px;height:42px;display:inline-flex;align-items:center;justify-content:center;border:2px solid #14213d;border-radius:8px;background:' + chip.chipBg + ';color:' + chip.chipText + ';font:700 10px Arial,Helvetica,sans-serif;">' + escapeHtml(code) + '</span>';
    }

    if (state.embedMode === "hosted") {
      var base = state.hostedBase.trim().replace(/\/+$/, "");
      src = (base ? base + "/" : "") + "assets/icons/" + category.id + "-" + option.id + ".svg";
    } else {
      src = icons.dataUri(icons.createIconSvg(category.icon, option.status, {
        title: title,
        badgeText: option.badge
      }));
    }

    return '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '" width="42" height="42" style="' + style + '">';
  }

  function selectedPolicies() {
    return data.categories.filter(function (category) {
      return state.include[category.id];
    }).map(function (category) {
      return {
        category: category,
        option: optionFor(category)
      };
    });
  }

  function buildSnippet() {
    var policies = selectedPolicies();
    var title = state.assignmentTitle.trim() || "Assignment use guide";
    var listItems = policies.map(function (entry) {
      var category = entry.category;
      var option = entry.option;
      return '' +
        '<li style="display:flex;gap:12px;align-items:flex-start;border-top:1px solid #d7dde6;padding:12px 0;">' +
        '  <span style="flex:0 0 auto;">' + iconHtml(category, option) + '</span>' +
        '  <span style="display:block;">' +
        '    <strong style="display:block;color:#14213d;font-size:15px;line-height:1.25;">' + escapeHtml(category.label) + ': ' + escapeHtml(statusLabel(option.status)) + '</strong>' +
        '    <span style="display:block;color:#17202c;font-size:14px;line-height:1.45;">' + escapeHtml(option.summary) + '</span>' +
        '  </span>' +
        '</li>';
    }).join("");

    return '' +
      '<div class="um-academic-use-icons" style="font-family:Arial,Helvetica,sans-serif;border:1px solid #cfd6df;border-radius:8px;background:#ffffff;padding:16px;max-width:900px;">' +
      '  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:4px solid #ce1126;padding-bottom:10px;">' +
      '    <strong style="color:#14213d;font-size:18px;line-height:1.2;">' + escapeHtml(title) + '</strong>' +
      '    <span style="color:#5f6977;font-size:12px;line-height:1.2;text-align:right;">University of Mississippi academic use icons</span>' +
      '  </div>' +
      '  <ul style="list-style:none;margin:0;padding:0;">' + listItems + '</ul>' +
      '  <p style="margin:10px 0 0;color:#5f6977;font-size:12px;line-height:1.35;">AI options use the AI Assessment Scale. Follow any additional course, program, or university policy stated by the instructor.</p>' +
      '</div>';
  }

  function renderPreview() {
    var snippet = buildSnippet();
    els.preview.innerHTML = snippet;
    els.snippet.value = snippet;
    els.hostedWrap.hidden = state.embedMode !== "hosted";
  }

  function renderLibrary() {
    els.library.innerHTML = data.categories.map(function (category) {
      return '' +
        '<article class="library-item">' +
        '  <div class="library-heading">' +
        '    <h3>' + escapeHtml(category.label) + '</h3>' +
        '    <span>' + escapeHtml(category.shortCode) + '</span>' +
        '  </div>' +
        '  <div class="library-options">' +
        category.options.map(function (option) {
          var svg = icons.createIconSvg(category.icon, option.status, {
            title: category.label + ": " + option.label,
            badgeText: option.badge
          });
          return '' +
            '<div class="library-option">' +
            '  <div class="library-icon">' + svg + '</div>' +
            '  <div>' +
            '    <strong>' + escapeHtml(option.label) + '</strong>' +
            '    <span>' + escapeHtml(statusLabel(option.status)) + '</span>' +
            '  </div>' +
            '</div>';
        }).join("") +
        '  </div>' +
        '</article>';
    }).join("");
  }

  function bindEvents() {
    els.assignmentTitle.addEventListener("input", function (event) {
      state.assignmentTitle = event.target.value;
      renderPreview();
    });

    els.embedMode.addEventListener("change", function (event) {
      state.embedMode = event.target.value;
      renderPreview();
    });

    els.hostedBase.addEventListener("input", function (event) {
      state.hostedBase = event.target.value;
      renderPreview();
    });

    els.menuList.addEventListener("change", function (event) {
      var includeId = event.target.getAttribute("data-include");
      var selectId = event.target.getAttribute("data-select");
      if (includeId) state.include[includeId] = event.target.checked;
      if (selectId) state.selected[selectId] = event.target.value;
      renderMenu();
      renderPreview();
    });

    els.copyButton.addEventListener("click", function () {
      els.snippet.select();
      var text = els.snippet.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          flashButton(els.copyButton, "Copied");
        }).catch(function () {
          document.execCommand("copy");
          flashButton(els.copyButton, "Copied");
        });
      } else {
        document.execCommand("copy");
        flashButton(els.copyButton, "Copied");
      }
    });

    els.downloadButton.addEventListener("click", function () {
      downloadText("blackboard-assignment-icons.html", els.snippet.value);
    });

    els.resetButton.addEventListener("click", function () {
      initState();
      els.assignmentTitle.value = state.assignmentTitle;
      renderMenu();
      renderPreview();
    });
  }

  function flashButton(button, label) {
    var old = button.textContent;
    button.textContent = label;
    window.setTimeout(function () {
      button.textContent = old;
    }, 1200);
  }

  function downloadText(filename, text) {
    var blob = new Blob([text], { type: "text/html;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function cacheElements() {
    els.menuList = $("#menuList");
    els.preview = $("#preview");
    els.library = $("#iconLibrary");
    els.snippet = $("#snippet");
    els.assignmentTitle = $("#assignmentTitle");
    els.embedMode = $("#embedMode");
    els.hostedBase = $("#hostedBase");
    els.hostedWrap = $("#hostedBaseWrap");
    els.copyButton = $("#copyButton");
    els.downloadButton = $("#downloadButton");
    els.resetButton = $("#resetButton");
  }

  function init() {
    cacheElements();
    initState();
    renderMenu();
    renderLibrary();
    renderPreview();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
