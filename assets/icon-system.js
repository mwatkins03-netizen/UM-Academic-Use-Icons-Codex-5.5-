(function (global) {
  "use strict";

  var palette = {
    navy: "#14213d",
    blue: "#2f6faa",
    powder: "#8fc6e8",
    crimson: "#ce1126",
    ink: "#17202c",
    white: "#ffffff",
    green: "#1f6b55",
    amber: "#a45f00",
    gray: "#5f6977",
    mist: "#eef3f7"
  };

  var statusStyles = {
    permitted: {
      label: "Permitted",
      fill: palette.navy,
      stripe: palette.crimson,
      icon: palette.white,
      accent: "#72c7a7",
      chipBg: "#e7f4ef",
      chipText: "#14513f"
    },
    limited: {
      label: "Limited",
      fill: "#f4b34e",
      stripe: palette.navy,
      icon: palette.navy,
      accent: palette.white,
      chipBg: "#fff4df",
      chipText: "#794200"
    },
    required: {
      label: "Required",
      fill: palette.crimson,
      stripe: palette.navy,
      icon: palette.white,
      accent: palette.white,
      chipBg: "#fde8eb",
      chipText: "#8e0718"
    },
    notPermitted: {
      label: "Not permitted",
      fill: palette.white,
      stripe: palette.mist,
      icon: palette.navy,
      accent: palette.crimson,
      chipBg: "#fde8eb",
      chipText: "#8e0718"
    }
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function iconGlyph(name, color) {
    var stroke = 'stroke="' + color + '" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" fill="none"';
    var fill = 'fill="' + color + '"';

    var glyphs = {
      help:
        '<path ' + stroke + ' d="M19 38c4-4 8-6 13-6h6c3 0 5 2 5 5 0 4-3 6-7 6H25"/>' +
        '<path ' + stroke + ' d="M21 45h18c4 0 7-1 10-4"/>' +
        '<path ' + stroke + ' d="M28 25c0-5 4-8 9-8 5 0 8 3 8 7 0 5-5 6-7 9"/>' +
        '<circle ' + fill + ' cx="37" cy="39" r="2.2"/>',
      collaboration:
        '<circle ' + stroke + ' cx="22" cy="25" r="5"/>' +
        '<circle ' + stroke + ' cx="42" cy="25" r="5"/>' +
        '<circle ' + stroke + ' cx="32" cy="42" r="5"/>' +
        '<path ' + stroke + ' d="M27 28l5 9 5-9M27 25h10"/>' +
        '<path ' + stroke + ' d="M17 42c2-5 7-8 15-8s13 3 15 8"/>',
      reuse:
        '<path ' + stroke + ' d="M22 20h17l6 6v20H22z"/>' +
        '<path ' + stroke + ' d="M39 20v7h6"/>' +
        '<path ' + stroke + ' d="M18 30h-2v18h20v-2"/>' +
        '<path ' + stroke + ' d="M32 35c4-5 10-5 14 0"/>' +
        '<path ' + stroke + ' d="M44 29l2 6-6-1"/>',
      resources:
        '<path ' + stroke + ' d="M15 22c6-3 12-3 17 1v25c-5-4-11-4-17-1z"/>' +
        '<path ' + stroke + ' d="M49 22c-6-3-12-3-17 1v25c5-4 11-4 17-1z"/>' +
        '<path ' + stroke + ' d="M32 23v25"/>' +
        '<path ' + stroke + ' d="M20 29h6M38 29h6M20 36h6M38 36h6"/>',
      setting:
        '<path ' + stroke + ' d="M18 35l14-13 14 13"/>' +
        '<path ' + stroke + ' d="M22 33v14h20V33"/>' +
        '<path ' + stroke + ' d="M29 47v-9h6v9"/>' +
        '<path ' + stroke + ' d="M22 21h8"/>' +
        '<path ' + stroke + ' d="M18 18h16"/>',
      ai:
        '<path ' + stroke + ' d="M20 43V24l8 19 8-19v19"/>' +
        '<path ' + stroke + ' d="M43 25v18"/>' +
        '<circle ' + fill + ' cx="43" cy="21" r="2.2"/>' +
        '<path ' + stroke + ' d="M50 19l2-4 2 4 4 2-4 2-2 4-2-4-4-2z"/>',
      tools:
        '<rect ' + stroke + ' x="20" y="17" width="24" height="32" rx="4"/>' +
        '<path ' + stroke + ' d="M25 24h14"/>' +
        '<circle ' + fill + ' cx="27" cy="34" r="2"/>' +
        '<circle ' + fill + ' cx="35" cy="34" r="2"/>' +
        '<circle ' + fill + ' cx="27" cy="42" r="2"/>' +
        '<path ' + stroke + ' d="M35 42h5"/>',
      data:
        '<ellipse ' + stroke + ' cx="32" cy="20" rx="13" ry="5"/>' +
        '<path ' + stroke + ' d="M19 20v18c0 3 6 6 13 6s13-3 13-6V20"/>' +
        '<path ' + stroke + ' d="M19 29c0 3 6 6 13 6s13-3 13-6"/>' +
        '<path ' + stroke + ' d="M19 38c0 3 6 6 13 6s13-3 13-6"/>' +
        '<path ' + stroke + ' d="M47 44l5 5M52 44l-5 5"/>',
      citation:
        '<path ' + stroke + ' d="M20 27h9v9h-9zM35 27h9v9h-9z"/>' +
        '<path ' + stroke + ' d="M29 36c0 5-3 8-8 9M44 36c0 5-3 8-8 9"/>' +
        '<path ' + stroke + ' d="M21 19h22M21 50h22"/>'
    };

    return glyphs[name] || glyphs.help;
  }

  function statusBadge(status, style, opts) {
    var badgeText = opts && opts.badgeText ? String(opts.badgeText) : "";
    if (badgeText) {
      return '<circle cx="48" cy="48" r="9" fill="' + style.accent + '" stroke="' + (status === "limited" ? palette.navy : palette.white) + '" stroke-width="2"/>' +
        '<text x="48" y="52" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="800" fill="' + (status === "limited" ? palette.navy : status === "notPermitted" ? palette.crimson : palette.navy) + '">' + esc(badgeText) + '</text>';
    }
    if (status === "permitted") {
      return '<circle cx="48" cy="48" r="9" fill="' + style.accent + '" stroke="' + palette.white + '" stroke-width="2"/>' +
        '<path d="M44 48l3 3 6-7" fill="none" stroke="' + palette.navy + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    if (status === "limited") {
      return '<circle cx="48" cy="48" r="9" fill="' + palette.white + '" stroke="' + palette.navy + '" stroke-width="2"/>' +
        '<path d="M48 42v7" stroke="' + palette.navy + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="48" cy="53" r="1.8" fill="' + palette.navy + '"/>';
    }
    if (status === "required") {
      return '<circle cx="48" cy="48" r="9" fill="' + palette.white + '" stroke="' + palette.navy + '" stroke-width="2"/>' +
        '<path d="M48 42v7" stroke="' + palette.crimson + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="48" cy="53" r="1.8" fill="' + palette.crimson + '"/>';
    }
    return '<circle cx="48" cy="48" r="9" fill="' + palette.white + '" stroke="' + palette.crimson + '" stroke-width="2"/>' +
      '<path d="M44 44l8 8M52 44l-8 8" stroke="' + palette.crimson + '" stroke-width="2.8" stroke-linecap="round"/>';
  }

  function createIconSvg(iconName, status, opts) {
    var style = statusStyles[status] || statusStyles.limited;
    var title = opts && opts.title ? '<title>' + esc(opts.title) + '</title>' : "";
    var slash = status === "notPermitted"
      ? '<path d="M15 51L51 15" stroke="' + palette.crimson + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M15 51L51 15" stroke="' + palette.white + '" stroke-width="2" stroke-linecap="round"/>'
      : "";
    var outline = status === "notPermitted" ? palette.crimson : palette.navy;

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img">' +
      title +
      '<rect x="7" y="7" width="50" height="50" rx="11" fill="' + style.fill + '" stroke="' + outline + '" stroke-width="2"/>' +
      '<path d="M18 7h28c6 0 11 5 11 11v2H7v-2C7 12 12 7 18 7z" fill="' + style.stripe + '" opacity="' + (status === "notPermitted" ? "0.7" : "1") + '"/>' +
      '<g transform="translate(0 0)">' + iconGlyph(iconName, style.icon) + '</g>' +
      slash +
      statusBadge(status, style, opts || {}) +
      '</svg>';
  }

  function dataUri(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function shortCode(category, option) {
    if (category && category.id === "ai" && option && option.badge) return "AI" + option.badge;
    return (category && category.shortCode) || "USE";
  }

  global.UM_ICON_SYSTEM = {
    palette: palette,
    statusStyles: statusStyles,
    createIconSvg: createIconSvg,
    dataUri: dataUri,
    shortCode: shortCode,
    escapeHtml: esc
  };
})(typeof window !== "undefined" ? window : globalThis);
