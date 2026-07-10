/* @ds-bundle: {"format":4,"namespace":"CIKDesignSystem_2cf231","components":[{"name":"AlertBanner","sourcePath":"components/core/AlertBanner.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"ICON_NAMES","sourcePath":"components/core/Icon.jsx"},{"name":"IconTile","sourcePath":"components/core/IconTile.jsx"},{"name":"MeterBadge","sourcePath":"components/core/MeterBadge.jsx"},{"name":"NavItem","sourcePath":"components/core/NavItem.jsx"},{"name":"Panel","sourcePath":"components/core/Panel.jsx"},{"name":"SearchInput","sourcePath":"components/core/SearchInput.jsx"},{"name":"StatCard","sourcePath":"components/core/StatCard.jsx"},{"name":"Tabs","sourcePath":"components/core/Tabs.jsx"},{"name":"Wordmark","sourcePath":"components/core/Wordmark.jsx"},{"name":"Chip","sourcePath":"components/marketing/Chip.jsx"},{"name":"MkButton","sourcePath":"components/marketing/MkButton.jsx"},{"name":"Pill","sourcePath":"components/marketing/Pill.jsx"},{"name":"CommandCenterScreen","sourcePath":"export/command-center/CommandCenterScreen.jsx"},{"name":"NAV","sourcePath":"export/command-center/mockData.js"},{"name":"SUMMARY","sourcePath":"export/command-center/mockData.js"},{"name":"KPIS","sourcePath":"export/command-center/mockData.js"},{"name":"QUEUE_TABS","sourcePath":"export/command-center/mockData.js"},{"name":"QUEUE_MORE","sourcePath":"export/command-center/mockData.js"},{"name":"QUEUES","sourcePath":"export/command-center/mockData.js"},{"name":"STATIONS","sourcePath":"export/command-center/mockData.js"},{"name":"INVENTORY","sourcePath":"export/command-center/mockData.js"},{"name":"RESERVATIONS","sourcePath":"export/command-center/mockData.js"},{"name":"AI_ACTIONS","sourcePath":"export/command-center/mockData.js"},{"name":"DELIVERY","sourcePath":"export/command-center/mockData.js"},{"name":"POS_ROWS","sourcePath":"export/command-center/mockData.js"},{"name":"STAFF","sourcePath":"export/command-center/mockData.js"},{"name":"MEMBERS","sourcePath":"export/command-center/mockData.js"},{"name":"ACTIVITY","sourcePath":"export/command-center/mockData.js"}],"sourceHashes":{"components/core/AlertBanner.jsx":"839714743a58","components/core/Badge.jsx":"50e5ce54ce61","components/core/Button.jsx":"46ef593550bd","components/core/Icon.jsx":"2a20d1537300","components/core/IconTile.jsx":"d17445557c22","components/core/MeterBadge.jsx":"c6a0e1ba9871","components/core/NavItem.jsx":"42642c45c68b","components/core/Panel.jsx":"0f198f037a3d","components/core/SearchInput.jsx":"6c1e4a1703e9","components/core/StatCard.jsx":"5404faad918c","components/core/Tabs.jsx":"bc2a9fec9de4","components/core/Wordmark.jsx":"2eda2a4402b1","components/marketing/Chip.jsx":"28adaf958181","components/marketing/MkButton.jsx":"28b29126c4be","components/marketing/Pill.jsx":"29f7eba32cd6","export/command-center/CommandCenterScreen.jsx":"d16845319344","export/command-center/mockData.js":"9ad8d53abebe","export/command-center/tailwind.config.js":"ae464027c446","ui_kits/ops_console/CommandCenter.jsx":"14ebbfe3c128","ui_kits/ops_console/Screens.jsx":"03fb9bc16e03","ui_kits/ops_console/Shell.jsx":"ec81fd9683c2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CIKDesignSystem_2cf231 = window.CIKDesignSystem_2cf231 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
const TONES = {
  ok: {
    bg: "var(--ok-soft)",
    color: "var(--ok)"
  },
  warn: {
    bg: "var(--warn-soft)",
    color: "var(--warn)"
  },
  danger: {
    bg: "var(--danger-soft)",
    color: "var(--danger)"
  },
  info: {
    bg: "var(--info-soft)",
    color: "var(--info)"
  },
  accent: {
    bg: "var(--accent-soft)",
    color: "var(--accent)"
  },
  ai: {
    bg: "var(--ai-soft)",
    color: "#B9AFFF"
  },
  neutral: {
    bg: "var(--surface-raised)",
    color: "var(--text-body)"
  }
};

// Status pill — "Seated", "Confirmed", "NEW", "Low Stock", counts.
function Badge({
  tone = "neutral",
  dot = false,
  solid = false,
  children,
  style
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontSize: "var(--text-xs)",
      fontWeight: 600,
      lineHeight: 1,
      padding: "5px 10px",
      borderRadius: "var(--r-pill)",
      background: solid ? t.color : t.bg,
      color: solid ? "#10151C" : t.color,
      ...style
    }
  }, dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "currentColor"
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
// CIK line icons — copied from repo src/components/icons.tsx (stroke 1.6, round caps)
// plus ops glyphs used by the Command Center, drawn to the same spec.
const PATHS = {
  sunrise: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3v3M5.6 8.6 7 10M3 14h2M19 14h2M17 10l1.4-1.4M21 18H3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 14a4 4 0 0 1 8 0"
  })),
  moon: /*#__PURE__*/React.createElement("path", {
    d: "M20 13.5A7.5 7.5 0 1 1 10.5 4a6 6 0 0 0 9.5 9.5Z"
  }),
  cup: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M5 8h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 9h2.2a2 2 0 0 1 0 4H16M7 3v2M10 3v2M13 3v2"
  })),
  truck: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M3 6h11v9H3zM14 9h4l3 3v3h-7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "17.5",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "17.5",
    r: "1.8"
  })),
  briefcase: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "7",
    width: "18",
    height: "13",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12h18"
  })),
  bowl: /*#__PURE__*/React.createElement("path", {
    d: "M3 11h18a9 9 0 0 1-18 0ZM12 11V8M9 11V9.5M15 11V9.5"
  }),
  check: /*#__PURE__*/React.createElement("path", {
    d: "M4 12.5 9 17.5 20 6.5"
  }),
  leaf: /*#__PURE__*/React.createElement("path", {
    d: "M4 20C4 11 11 4 20 4c0 9-7 16-16 16ZM4 20c4-7 8-9 11-10"
  }),
  // ops glyphs (same 1.6-stroke spec)
  clock: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "8.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7.5V12l3 2"
  })),
  bag: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M6 8h12l-1 12H7L6 8Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 8V6a3 3 0 0 1 6 0v2"
  })),
  dollar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "8.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7.5v9M14.5 9.5c-.5-1-1.4-1.4-2.5-1.4-1.3 0-2.3.7-2.3 1.8 0 2.6 5 1.4 5 4 0 1.2-1.1 1.9-2.6 1.9-1.2 0-2.2-.5-2.7-1.5"
  })),
  trend: /*#__PURE__*/React.createElement("path", {
    d: "M3 17l6-6 4 4 8-8M15 7h6v6"
  }),
  flame: /*#__PURE__*/React.createElement("path", {
    d: "M12 3c1 3-1 4.5-2.5 6.5C8 11.5 7.5 13 7.5 15a4.5 4.5 0 0 0 9 0c0-1.5-.5-2.5-1.5-4-.5 1.5-1.5 2-2.5 2 1-2.5-.5-6.5.5-10Z"
  }),
  bell: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 19a2 2 0 0 0 4 0"
  })),
  search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "6.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 20l-4.3-4.3"
  })),
  users: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "8.5",
    r: "3.2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14.7c2 .8 3 2.5 3 4.8"
  })),
  calendar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3.5",
    y: "5",
    width: "17",
    height: "16",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 3v4M16 3v4M3.5 10h17"
  })),
  chart: /*#__PURE__*/React.createElement("path", {
    d: "M4 20V10M10 20V4M16 20v-9M4 20h17"
  }),
  box: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.5 7.5 12 12l8.5-4.5M12 12v9"
  })),
  gear: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.06-.4.1-.8.1-1.2Z"
  })),
  sync: /*#__PURE__*/React.createElement("path", {
    d: "M20 8a8 8 0 0 0-14.5-2M4 4v4h4M4 16a8 8 0 0 0 14.5 2M20 20v-4h-4"
  }),
  megaphone: /*#__PURE__*/React.createElement("path", {
    d: "M3 11v3l4 1 2 5h2l-1.5-5H14l6 3V5l-6 3H7l-4 3Z"
  }),
  sparkle: /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"
  }),
  alert: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3 2.5 20h19L12 3Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 9.5V14M12 16.8v.2"
  })),
  x: /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6 6 18"
  }),
  chevronDown: /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }),
  chevronRight: /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6"
  }),
  arrowUp: /*#__PURE__*/React.createElement("path", {
    d: "M12 19V5M6 11l6-6 6 6"
  }),
  arrowDown: /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M6 13l6 6 6-6"
  }),
  plus: /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12h14"
  }),
  grid: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3.5",
    y: "3.5",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13.5",
    y: "3.5",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "3.5",
    y: "13.5",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13.5",
    y: "13.5",
    width: "7",
    height: "7",
    rx: "1.5"
  }))
};
function Icon({
  name,
  size = 22,
  style
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: style
  }, PATHS[name] || PATHS.bowl);
}
const ICON_NAMES = Object.keys(PATHS);
Object.assign(__ds_scope, { Icon, ICON_NAMES });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// CIK ops button. Variants sampled from Command Center screenshot.
function Button({
  variant = "primary",
  size = "md",
  icon,
  children,
  style,
  ...rest
}) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    cursor: "pointer",
    borderRadius: "var(--r-md)",
    border: "1px solid transparent",
    transition: "background var(--dur) var(--ease), border-color var(--dur) var(--ease), transform var(--dur-fast) var(--ease)",
    fontSize: size === "sm" ? "var(--text-sm)" : "var(--text-md)",
    padding: size === "sm" ? "7px 12px" : "10px 16px",
    lineHeight: 1.2
  };
  const variants = {
    primary: {
      background: "var(--accent)",
      color: "#1A1005"
    },
    outline: {
      background: "var(--surface-card)",
      color: "var(--text-heading)",
      borderColor: "var(--line-strong)"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-body)"
    },
    ai: {
      background: "var(--ai-soft)",
      color: "#B9AFFF",
      borderColor: "rgba(139,124,246,0.4)"
    },
    danger: {
      background: "var(--danger-soft)",
      color: "var(--danger)",
      borderColor: "rgba(241,101,95,0.35)"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    onMouseDown: e => {
      e.currentTarget.style.transform = "translateY(1px)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "none";
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "none";
    }
  }, rest), icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === "sm" ? 15 : 17
  }) : null, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/AlertBanner.jsx
try { (() => {
// Full-width alert strip — "High Order Volume Alert".
function AlertBanner({
  tone = "danger",
  title,
  message,
  action,
  onAction,
  onDismiss,
  style
}) {
  const colors = {
    danger: ["var(--danger-soft)", "var(--danger)", "rgba(241,101,95,0.25)"],
    warn: ["var(--warn-soft)", "var(--warn)", "rgba(255,197,61,0.25)"],
    info: ["var(--info-soft)", "var(--info)", "rgba(88,166,255,0.25)"],
    ok: ["var(--ok-soft)", "var(--ok)", "rgba(74,222,128,0.25)"]
  };
  const [bg, fg, line] = colors[tone] || colors.danger;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      background: bg,
      border: "1px solid " + line,
      borderRadius: "var(--r-lg)",
      padding: "14px 18px",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: fg,
      flex: "0 0 auto",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "alert",
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-md)",
      fontWeight: 700,
      color: fg
    }
  }, title), message ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-body)",
      marginTop: 2
    }
  }, message) : null), action ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "outline",
    size: "sm",
    onClick: onAction
  }, action) : null, onDismiss ? /*#__PURE__*/React.createElement("button", {
    onClick: onDismiss,
    "aria-label": "Dismiss",
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "var(--text-muted)",
      display: "grid",
      placeItems: "center",
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })) : null);
}
Object.assign(__ds_scope, { AlertBanner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/AlertBanner.jsx", error: String((e && e.message) || e) }); }

// components/core/IconTile.jsx
try { (() => {
// Tinted rounded-square icon tile — signature CIK motif.
function IconTile({
  icon = "flame",
  tone = "accent",
  size = 44,
  style
}) {
  const tones = {
    accent: ["var(--accent-soft)", "var(--accent)"],
    ok: ["var(--ok-soft)", "var(--ok)"],
    warn: ["var(--warn-soft)", "var(--warn)"],
    danger: ["var(--danger-soft)", "var(--danger)"],
    info: ["var(--info-soft)", "var(--info)"],
    ai: ["var(--ai-soft)", "#B9AFFF"],
    neutral: ["var(--surface-raised)", "var(--text-body)"]
  };
  const [bg, color] = tones[tone] || tones.accent;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      flex: "0 0 auto",
      display: "inline-grid",
      placeItems: "center",
      borderRadius: Math.round(size * 0.24),
      background: bg,
      color,
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(size * 0.48)
  }));
}
Object.assign(__ds_scope, { IconTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconTile.jsx", error: String((e && e.message) || e) }); }

// components/core/MeterBadge.jsx
try { (() => {
// Capacity % chip from Kitchen Status — color encodes load.
function MeterBadge({
  value,
  style
}) {
  const tone = value >= 85 ? ["var(--danger-soft)", "var(--danger)", "rgba(241,101,95,0.35)"] : value >= 70 ? ["var(--warn-soft)", "var(--warn)", "rgba(255,197,61,0.35)"] : ["var(--ok-soft)", "var(--ok)", "rgba(74,222,128,0.35)"];
  const [bg, fg, line] = tone;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      fontSize: "var(--text-xs)",
      fontWeight: 700,
      lineHeight: 1,
      padding: "5px 10px",
      borderRadius: "var(--r-pill)",
      background: bg,
      color: fg,
      border: "1px solid " + line,
      fontVariantNumeric: "tabular-nums",
      ...style
    }
  }, value, "%");
}
Object.assign(__ds_scope, { MeterBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/MeterBadge.jsx", error: String((e && e.message) || e) }); }

// components/core/NavItem.jsx
try { (() => {
// Sidebar nav item — active gets warm dark pill + orange text.
function NavItem({
  icon,
  label,
  count,
  active = false,
  live = false,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onClick && onClick();
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "10px 14px",
      borderRadius: "var(--r-md)",
      fontSize: "var(--text-md)",
      fontWeight: active ? 600 : 500,
      color: active ? "var(--accent)" : hover ? "var(--text-heading)" : "var(--text-body)",
      background: active ? "rgba(240,141,34,0.12)" : hover ? "var(--surface-raised)" : "transparent",
      transition: "background var(--dur) var(--ease), color var(--dur) var(--ease)",
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 19
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, label), live ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "var(--ok)"
    }
  }) : null, count != null ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-2xs)",
      fontWeight: 700,
      lineHeight: 1,
      padding: "4px 7px",
      borderRadius: "var(--r-pill)",
      background: active ? "var(--accent)" : "var(--surface-raised)",
      color: active ? "#1A1005" : "var(--text-body)",
      fontVariantNumeric: "tabular-nums"
    }
  }, count) : null);
}
Object.assign(__ds_scope, { NavItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/NavItem.jsx", error: String((e && e.message) || e) }); }

// components/core/Panel.jsx
try { (() => {
// Dashboard panel — titled card with optional "View All" action.
function Panel({
  title,
  action,
  onAction,
  children,
  pad = true,
  style
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--r-lg)",
      display: "flex",
      flexDirection: "column",
      minWidth: 0,
      ...style
    }
  }, title ? /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px 20px 12px"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-lg)",
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, title), action ? /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onAction && onAction();
    },
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, action) : null) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: pad ? "0 20px 18px" : 0,
      minHeight: 0
    }
  }, children));
}
Object.assign(__ds_scope, { Panel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Panel.jsx", error: String((e && e.message) || e) }); }

// components/core/SearchInput.jsx
try { (() => {
// Topbar search field — "Search orders, customers, menu, etc…  Ctrl K".
function SearchInput({
  placeholder = "Search orders, customers, menu, etc.",
  shortcut = "Ctrl K",
  value,
  onChange,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: "var(--surface-input)",
      border: "1px solid var(--line)",
      borderRadius: "var(--r-md)",
      padding: "9px 14px",
      cursor: "text",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "search",
    size: 16
  })), /*#__PURE__*/React.createElement("input", {
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    style: {
      flex: 1,
      minWidth: 0,
      background: "none",
      border: "none",
      outline: "none",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-md)",
      color: "var(--text-heading)"
    }
  }), shortcut ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)",
      flex: "0 0 auto"
    }
  }, shortcut) : null);
}
Object.assign(__ds_scope, { SearchInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SearchInput.jsx", error: String((e && e.message) || e) }); }

// components/core/StatCard.jsx
try { (() => {
// KPI stat card — Command Center top row.
function StatCard({
  label,
  value,
  sub,
  delta,
  deltaTone = "ok",
  icon,
  tone = "accent",
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--r-lg)",
      padding: "18px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-body)",
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-kpi)",
      fontWeight: 700,
      color: "var(--text-heading)",
      lineHeight: 1.05,
      fontVariantNumeric: "tabular-nums"
    }
  }, value), delta ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      marginTop: 6,
      color: deltaTone === "ok" ? "var(--ok)" : deltaTone === "danger" ? "var(--danger)" : "var(--text-muted)",
      fontWeight: 600
    }
  }, delta) : sub ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      marginTop: 6,
      color: "var(--text-muted)"
    }
  }, sub) : null), icon ? /*#__PURE__*/React.createElement(__ds_scope.IconTile, {
    icon: icon,
    tone: tone,
    size: 46
  }) : null);
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Tabs.jsx
try { (() => {
// Segmented tabs — "New (7) / Preparing (12) / Ready (5)".
function Tabs({
  items,
  active,
  onChange,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4,
      padding: 4,
      background: "var(--surface-input)",
      border: "1px solid var(--line)",
      borderRadius: "var(--r-md)",
      ...style
    }
  }, items.map(it => {
    const isActive = it.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: () => onChange && onChange(it.id),
      style: {
        flex: "1 1 auto",
        fontFamily: "var(--font-sans)",
        cursor: "pointer",
        fontSize: "var(--text-sm)",
        fontWeight: 600,
        lineHeight: 1.2,
        padding: "8px 12px",
        borderRadius: "var(--r-sm)",
        border: "1px solid " + (isActive ? "var(--accent-line)" : "transparent"),
        background: isActive ? "var(--accent-soft)" : "transparent",
        color: isActive ? "var(--accent)" : "var(--text-body)",
        transition: "background var(--dur) var(--ease), color var(--dur) var(--ease)",
        whiteSpace: "nowrap"
      }
    }, it.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/core/Wordmark.jsx
try { (() => {
// Text wordmarks only — no vector logo exists in the sources.
// variant "ops": "CIK / COOKED IN KITCHEN" lockup (dark surfaces).
// variant "marketing": "Cooked in Kitchen" (clay "Cooked"), from repo Wordmark.tsx.
function Wordmark({
  variant = "ops",
  style
}) {
  if (variant === "marketing") {
    return /*#__PURE__*/React.createElement("span", {
      "aria-label": "Cooked in Kitchen",
      style: {
        display: "inline-flex",
        alignItems: "baseline",
        gap: 2,
        fontWeight: 700,
        fontSize: 19,
        letterSpacing: "-0.01em",
        color: "var(--brown, #3b2c24)",
        fontFamily: "var(--font-sans)",
        ...style
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--clay, #a96343)"
      }
    }, "Cooked"), /*#__PURE__*/React.createElement("span", null, "\xA0in\xA0Kitchen"));
  }
  return /*#__PURE__*/React.createElement("span", {
    "aria-label": "CIK \u2014 Cooked In Kitchen",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      lineHeight: 1,
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 800,
      letterSpacing: "0.04em",
      color: "var(--text-heading)"
    }
  }, "C", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)"
    }
  }, "I"), "K"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 8.5,
      fontWeight: 600,
      letterSpacing: "0.22em",
      color: "var(--text-muted)",
      marginTop: 3
    }
  }, "COOKED IN KITCHEN"));
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/marketing/Chip.jsx
try { (() => {
// Marketing text chip — repo .chip ("Breakfast", "Grab & go").
function Chip({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 12.5,
      fontWeight: 500,
      padding: "5px 11px",
      borderRadius: 999,
      background: "#d8cdbd",
      color: "#3b2c24",
      border: "1px solid rgba(59,44,36,0.14)",
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/Chip.jsx", error: String((e && e.message) || e) }); }

// components/marketing/MkButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Marketing button — repo .btn (clay primary / olive / ghost). Light surfaces only.
function MkButton({
  variant = "primary",
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const variants = {
    primary: {
      background: hover ? "#97583b" : "#a96343",
      color: "#f7f1e8",
      borderColor: "transparent"
    },
    olive: {
      background: hover ? "#61653f" : "#6f7352",
      color: "#f7f1e8",
      borderColor: "transparent"
    },
    ghost: {
      background: "transparent",
      color: hover ? "#a96343" : "#3b2c24",
      borderColor: hover ? "#a96343" : "rgba(59,44,36,0.14)"
    }
  };
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onMouseDown: e => {
      e.currentTarget.style.transform = "translateY(1px)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "none";
    },
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      fontFamily: "var(--font-sans)",
      fontSize: 15,
      fontWeight: 600,
      padding: "12px 22px",
      borderRadius: 10,
      cursor: "pointer",
      border: "1px solid " + v.borderColor,
      background: v.background,
      color: v.color,
      transition: "transform 0.08s ease, background 0.18s ease, border-color 0.18s ease",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { MkButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/MkButton.jsx", error: String((e && e.message) || e) }); }

// components/marketing/Pill.jsx
try { (() => {
// Marketing pill — repo .pill / .pill--olive ("Pilot preview · Fort St. John, BC").
function Pill({
  olive = false,
  dot = false,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-sans)",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: "0.04em",
      padding: "6px 12px",
      borderRadius: 999,
      border: "1px solid " + (olive ? "rgba(111,115,82,0.3)" : "rgba(59,44,36,0.14)"),
      background: olive ? "rgba(111,115,82,0.12)" : "#f7f1e8",
      color: olive ? "#6f7352" : "#3b2c24",
      ...style
    }
  }, dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "#6f7352"
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/Pill.jsx", error: String((e && e.message) || e) }); }

// export/command-center/mockData.js
try { (() => {
// mockData.js — Command Center mock data (Prinkle Chicken · Fort St. John, BC)
// Mock only. No backend, no payments/refunds, no real POS integration.

const NAV = [{
  icon: "grid",
  label: "Command Center",
  count: null,
  live: false
}, {
  icon: "bag",
  label: "Orders",
  count: 24,
  live: false
}, {
  icon: "calendar",
  label: "Reservations",
  count: 8,
  live: false
}, {
  icon: "flame",
  label: "Kitchen",
  count: 12,
  live: false
}, {
  icon: "truck",
  label: "Delivery",
  count: 15,
  live: false
}, {
  icon: "sync",
  label: "POS Sync",
  count: null,
  live: true
}, {
  icon: "users",
  label: "Customers",
  count: null,
  live: false
}, {
  icon: "briefcase",
  label: "Memberships",
  count: null,
  live: false
}, {
  icon: "box",
  label: "Inventory",
  count: 6,
  live: false
}, {
  icon: "users",
  label: "Staff",
  count: null,
  live: false
}, {
  icon: "chart",
  label: "Analytics",
  count: null,
  live: false
}, {
  icon: "megaphone",
  label: "Marketing",
  count: null,
  live: false
}, {
  icon: "gear",
  label: "Settings",
  count: null,
  live: false
}];
const SUMMARY = [{
  label: "Revenue",
  value: "$12,450",
  delta: "↑ 12.5%"
}, {
  label: "Orders",
  value: "126",
  delta: "↑ 8.3%"
}, {
  label: "Avg. Prep",
  value: "18m",
  delta: "↓ 2m"
}, {
  label: "On-Time",
  value: "96%",
  delta: "↑ 4%"
}];
const KPIS = [{
  label: "Live Orders",
  value: "24",
  sub: "New: 7",
  icon: "bag",
  tone: "accent"
}, {
  label: "Prep Time",
  value: "18 min",
  sub: "Target: 20 min",
  icon: "clock",
  tone: "ok"
}, {
  label: "On-Time Rate",
  value: "96%",
  sub: "Target: 95%",
  icon: "trend",
  tone: "info"
}, {
  label: "Today's Revenue",
  value: "$12,450",
  delta: "↑ 12.5% vs yesterday",
  icon: "dollar",
  tone: "ai"
}, {
  label: "Active Drivers",
  value: "15",
  sub: "On the way: 8",
  icon: "truck",
  tone: "warn"
}];
const QUEUE_TABS = [{
  id: "new",
  label: "New (7)"
}, {
  id: "prep",
  label: "Preparing (12)"
}, {
  id: "ready",
  label: "Ready (5)"
}];
const QUEUE_MORE = {
  new: "+ 4 more new orders",
  prep: "+ 9 more preparing",
  ready: "+ 2 more ready"
};
const QUEUES = {
  new: [{
    badge: "NEW",
    tone: "accent",
    id: "#CIK-1324",
    kind: "Delivery",
    items: "2 items",
    who: "John D.",
    where: "North Hill Area",
    at: "10:24 AM",
    eta: "15 min"
  }, {
    badge: "NEW",
    tone: "accent",
    id: "#CIK-1325",
    kind: "Pickup",
    items: "3 items",
    who: "Sarah M.",
    where: "ASAP",
    at: "10:25 AM",
    eta: "10 min"
  }, {
    badge: "NEW",
    tone: "accent",
    id: "#CIK-1326",
    kind: "Delivery",
    items: "4 items",
    who: "Mike T.",
    where: "Southside",
    at: "10:26 AM",
    eta: "20 min"
  }],
  prep: [{
    badge: "PREP",
    tone: "warn",
    id: "#CIK-1318",
    kind: "Delivery",
    items: "3 items",
    who: "Emma W.",
    where: "Downtown",
    at: "10:12 AM",
    eta: "8 min"
  }, {
    badge: "PREP",
    tone: "warn",
    id: "#CIK-1319",
    kind: "Pickup",
    items: "1 item",
    who: "Lisa J.",
    where: "Counter",
    at: "10:14 AM",
    eta: "4 min"
  }, {
    badge: "PREP",
    tone: "warn",
    id: "#CIK-1321",
    kind: "Delivery",
    items: "5 items",
    who: "Noah P.",
    where: "Airport Rd",
    at: "10:16 AM",
    eta: "12 min"
  }],
  ready: [{
    badge: "READY",
    tone: "ok",
    id: "#CIK-1310",
    kind: "Pickup",
    items: "2 items",
    who: "Ava R.",
    where: "Counter",
    at: "9:58 AM",
    eta: "now"
  }, {
    badge: "READY",
    tone: "ok",
    id: "#CIK-1312",
    kind: "Delivery",
    items: "3 items",
    who: "Driver Mike",
    where: "Route 2",
    at: "10:02 AM",
    eta: "now"
  }, {
    badge: "READY",
    tone: "ok",
    id: "#CIK-1315",
    kind: "Delivery",
    items: "1 item",
    who: "Driver Priya",
    where: "Route 1",
    at: "10:05 AM",
    eta: "now"
  }]
};
const STATIONS = [{
  icon: "flame",
  tone: "warn",
  name: "Fryer Station",
  state: "Busy",
  orders: "6 orders",
  load: 85
}, {
  icon: "check",
  tone: "ok",
  name: "Grill Station",
  state: "Busy",
  orders: "5 orders",
  load: 75
}, {
  icon: "bowl",
  tone: "info",
  name: "Prep Station",
  state: "Moderate",
  orders: "3 orders",
  load: 55
}, {
  icon: "box",
  tone: "danger",
  name: "Packaging",
  state: "Busy",
  orders: "8 orders",
  load: 90
}];
const INVENTORY = [{
  name: "Chicken Wings",
  state: "Low",
  tone: "warn",
  left: "2.1 kg"
}, {
  name: "French Fries",
  state: "Low",
  tone: "warn",
  left: "3.5 kg"
}, {
  name: "Garlic Sauce",
  state: "Critical",
  tone: "danger",
  left: "0.5 L"
}, {
  name: "Burger Buns",
  state: "Low",
  tone: "warn",
  left: "12"
}];
const RESERVATIONS = [{
  time: "10:30 AM",
  name: "David Chen",
  size: "4 people · Table 12",
  state: "Seated",
  tone: "ok",
  solid: true
}, {
  time: "11:00 AM",
  name: "Lisa Johnson",
  size: "2 people · Window",
  state: "Confirmed",
  tone: "info",
  solid: false
}, {
  time: "11:30 AM",
  name: "Robert Wilson",
  size: "6 people · Booth A",
  state: "Arriving",
  tone: "warn",
  solid: false
}, {
  time: "12:00 PM",
  name: "Emily Davis",
  size: "3 people · Patio",
  state: "Confirmed",
  tone: "info",
  solid: false
}];
const AI_ACTIONS = [{
  icon: "trend",
  tone: "ok",
  text: "Increase prep for Chicken Wings",
  why: "Demand up 23% on the last 4 Saturdays"
}, {
  icon: "alert",
  tone: "warn",
  text: "2 delivery orders at risk of delay",
  why: "#CIK-1326, #CIK-1321 · route congestion"
}, {
  icon: "users",
  tone: "info",
  text: "Schedule 1 more cook for 5–7 PM",
  why: "Forecast: 41 orders vs 8-person capacity"
}, {
  icon: "box",
  tone: "ai",
  text: "Reorder suggested for 4 items",
  why: "Garlic sauce runs out ~6:40 PM at current pace"
}];
const DELIVERY = [{
  icon: "truck",
  label: "On the Way",
  value: "8"
}, {
  icon: "bag",
  label: "Picked Up",
  value: "3"
}, {
  icon: "check",
  label: "Delivered Today",
  value: "28"
}, {
  icon: "clock",
  label: "Avg. Time",
  value: "28 min"
}];
const POS_ROWS = [{
  label: "Provider",
  value: "Square POS",
  badge: false,
  tone: "neutral"
}, {
  label: "Last sync",
  value: "10:26 AM",
  badge: false,
  tone: "neutral"
}, {
  label: "Latency",
  value: "240 ms",
  badge: true,
  tone: "ok"
}];
const STAFF = [{
  initials: "MK",
  name: "Maya K.",
  role: "Fryer",
  state: "On shift",
  tone: "ok"
}, {
  initials: "JT",
  name: "Jordan T.",
  role: "Grill",
  state: "On shift",
  tone: "ok"
}, {
  initials: "PS",
  name: "Priya S.",
  role: "Front",
  state: "Break",
  tone: "warn"
}, {
  initials: "DR",
  name: "Dave R.",
  role: "Route 2",
  state: "On route",
  tone: "info"
}];
const MEMBERS = [{
  title: "New signup — Sip Pass",
  sub: "Emily Davis · 10:12 AM",
  tag: "New",
  tone: "accent"
}, {
  title: "Renewal — Dinner Plan",
  sub: "Chen household · 9:48 AM",
  tag: "Renewed",
  tone: "ok"
}, {
  title: "Meal credits used",
  sub: "86 of 120 scheduled today",
  tag: "72%",
  tone: "info"
}];
const ACTIVITY = [{
  icon: "bag",
  tone: "ok",
  at: "10:24 AM",
  title: "New order #CIK-1324",
  sub: "2 items · Delivery"
}, {
  icon: "truck",
  tone: "info",
  at: "10:23 AM",
  title: "Driver Mike picked up",
  sub: "#CIK-1320"
}, {
  icon: "dollar",
  tone: "ok",
  at: "10:22 AM",
  title: "Payment received",
  sub: "$45.50 · #CIK-1319"
}, {
  icon: "users",
  tone: "accent",
  at: "10:21 AM",
  title: "Reservation confirmed",
  sub: "Lisa Johnson · 2 people"
}, {
  icon: "sync",
  tone: "ai",
  at: "10:20 AM",
  title: "POS sync completed",
  sub: "12 orders imported"
}];
Object.assign(__ds_scope, { NAV, SUMMARY, KPIS, QUEUE_TABS, QUEUE_MORE, QUEUES, STATIONS, INVENTORY, RESERVATIONS, AI_ACTIONS, DELIVERY, POS_ROWS, STAFF, MEMBERS, ACTIVITY });
})(); } catch (e) { __ds_ns.__errors.push({ path: "export/command-center/mockData.js", error: String((e && e.message) || e) }); }

// export/command-center/CommandCenterScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// CommandCenterScreen.jsx — CIK Restaurant Command Center (Prinkle Chicken · Fort St. John, BC)
// Route: /restaurant/command-center
// React + Tailwind. Mock data only — no backend calls, no payments/refunds, no real POS integration.
// Requires the CIK theme extension in tailwind.config.js (see ./tailwind.config.js).
const {
  useState
} = React;
/* ── Icons — CIK line set: 24px viewBox, stroke 1.6, round caps ── */
const ICON_PATHS = {
  grid: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3.5",
    y: "3.5",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13.5",
    y: "3.5",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "3.5",
    y: "13.5",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13.5",
    y: "13.5",
    width: "7",
    height: "7",
    rx: "1.5"
  })),
  bag: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M6 8h12l-1 12H7L6 8Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 8V6a3 3 0 0 1 6 0v2"
  })),
  calendar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3.5",
    y: "5",
    width: "17",
    height: "16",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 3v4M16 3v4M3.5 10h17"
  })),
  flame: /*#__PURE__*/React.createElement("path", {
    d: "M12 3c1 3-1 4.5-2.5 6.5C8 11.5 7.5 13 7.5 15a4.5 4.5 0 0 0 9 0c0-1.5-.5-2.5-1.5-4-.5 1.5-1.5 2-2.5 2 1-2.5-.5-6.5.5-10Z"
  }),
  truck: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M3 6h11v9H3zM14 9h4l3 3v3h-7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "17.5",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "17.5",
    r: "1.8"
  })),
  sync: /*#__PURE__*/React.createElement("path", {
    d: "M20 8a8 8 0 0 0-14.5-2M4 4v4h4M4 16a8 8 0 0 0 14.5 2M20 20v-4h-4"
  }),
  users: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "8.5",
    r: "3.2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14.7c2 .8 3 2.5 3 4.8"
  })),
  briefcase: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "7",
    width: "18",
    height: "13",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12h18"
  })),
  box: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.5 7.5 12 12l8.5-4.5M12 12v9"
  })),
  chart: /*#__PURE__*/React.createElement("path", {
    d: "M4 20V10M10 20V4M16 20v-9M4 20h17"
  }),
  megaphone: /*#__PURE__*/React.createElement("path", {
    d: "M3 11v3l4 1 2 5h2l-1.5-5H14l6 3V5l-6 3H7l-4 3Z"
  }),
  gear: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.06-.4.1-.8.1-1.2Z"
  })),
  bowl: /*#__PURE__*/React.createElement("path", {
    d: "M3 11h18a9 9 0 0 1-18 0ZM12 11V8M9 11V9.5M15 11V9.5"
  }),
  clock: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "8.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7.5V12l3 2"
  })),
  trend: /*#__PURE__*/React.createElement("path", {
    d: "M3 17l6-6 4 4 8-8M15 7h6v6"
  }),
  dollar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "8.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7.5v9M14.5 9.5c-.5-1-1.4-1.4-2.5-1.4-1.3 0-2.3.7-2.3 1.8 0 2.6 5 1.4 5 4 0 1.2-1.1 1.9-2.6 1.9-1.2 0-2.2-.5-2.7-1.5"
  })),
  check: /*#__PURE__*/React.createElement("path", {
    d: "M4 12.5 9 17.5 20 6.5"
  }),
  alert: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3 2.5 20h19L12 3Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 9.5V14M12 16.8v.2"
  })),
  bell: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 19a2 2 0 0 0 4 0"
  })),
  sparkle: /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"
  }),
  search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "6.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 20l-4.3-4.3"
  })),
  chevronDown: /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }),
  chevronRight: /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6"
  }),
  x: /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6 6 18"
  })
};
function Icon({
  name,
  size = 18,
  className = ""
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    className: className
  }, ICON_PATHS[name] || ICON_PATHS.bowl);
}

/* ── Tone class maps (status chips, icon tiles) ── */
const BADGE_TONES = {
  ok: "bg-ok/15 text-ok",
  warn: "bg-warn/15 text-warn",
  danger: "bg-danger/[0.13] text-danger",
  info: "bg-info/15 text-info",
  accent: "bg-cik-500/[0.14] text-cik-500",
  ai: "bg-ai/15 text-[#B9AFFF]",
  neutral: "bg-ink-4 text-fg-2"
};
const TILE_TONES = {
  ok: "bg-ok/15 text-ok",
  warn: "bg-warn/15 text-warn",
  danger: "bg-danger/[0.13] text-danger",
  info: "bg-info/15 text-info",
  accent: "bg-cik-500/[0.14] text-cik-500",
  ai: "bg-ai/15 text-[#B9AFFF]",
  neutral: "bg-ink-4 text-fg-2"
};
function Badge({
  tone = "neutral",
  solid = false,
  dot = false,
  className = "",
  children
}) {
  const toneCls = solid ? "bg-ok text-[#10151C]" : BADGE_TONES[tone] || BADGE_TONES.neutral;
  return /*#__PURE__*/React.createElement("span", {
    className: `inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10.5px] font-semibold leading-none ${toneCls} ${className}`
  }, dot && /*#__PURE__*/React.createElement("span", {
    className: "h-1.5 w-1.5 rounded-full bg-current"
  }), children);
}
function IconTile({
  icon,
  tone = "accent",
  size = 30,
  className = ""
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: `grid shrink-0 place-items-center rounded-lg ${TILE_TONES[tone] || TILE_TONES.accent} ${className}`,
    style: {
      width: size,
      height: size
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: Math.round(size * 0.52)
  }));
}
function MeterBadge({
  value
}) {
  const cls = value >= 85 ? "bg-danger/[0.13] text-danger border-danger/35" : value >= 70 ? "bg-warn/15 text-warn border-warn/35" : "bg-ok/15 text-ok border-ok/35";
  return /*#__PURE__*/React.createElement("span", {
    className: `inline-flex rounded-full border px-2 py-1 text-[11px] font-bold leading-none tabular-nums ${cls}`
  }, value, "%");
}

/* ── Shared card / header primitives ── */
function Card({
  className = "",
  children
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: `min-w-0 overflow-hidden rounded-[11px] border border-line bg-ink-3 ${className}`
  }, children);
}
function CardHead({
  title,
  action,
  right
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "mb-1 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-[13.5px] font-bold text-fg-1"
  }, title), right || action && /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "text-[11.5px] font-semibold text-cik-500 hover:text-cik-400"
  }, action));
}

/* ── KPI card ── */
function StatCard({
  label,
  value,
  sub,
  delta,
  icon,
  tone
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-3 rounded-[11px] border border-line bg-ink-3 px-3.5 py-[11px]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-1 text-[13px] text-fg-2"
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "text-[28px] font-bold leading-[1.05] tabular-nums text-fg-1"
  }, value), delta ? /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-xs font-semibold text-ok"
  }, delta) : sub && /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-xs text-fg-3"
  }, sub)), /*#__PURE__*/React.createElement(IconTile, {
    icon: icon,
    tone: tone,
    size: 44
  }));
}

/* ── Segmented tabs ── */
function Tabs({
  items,
  active,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1 rounded-[10px] border border-line bg-[#0C121B] p-[3px]"
  }, items.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.id,
    onClick: () => onChange(t.id),
    className: `flex-1 whitespace-nowrap rounded-lg border px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${t.id === active ? "border-cik-500/35 bg-cik-500/[0.14] text-cik-500" : "border-transparent text-fg-2 hover:text-fg-1"}`
  }, t.label)));
}

/* ── Sidebar ── */
function Sidebar() {
  const activeLabel = "Command Center";
  return /*#__PURE__*/React.createElement("aside", {
    className: "flex w-[216px] shrink-0 flex-col overflow-y-auto border-r border-line bg-ink-1 px-2 pb-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-3 pb-2.5 pt-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex flex-col leading-none"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[22px] font-extrabold tracking-[0.04em] text-fg-1"
  }, "C", /*#__PURE__*/React.createElement("span", {
    className: "text-cik-500"
  }, "I"), "K"), /*#__PURE__*/React.createElement("span", {
    className: "mt-[3px] text-[8px] font-semibold tracking-[0.22em] text-fg-3"
  }, "COOKED IN KITCHEN"))), /*#__PURE__*/React.createElement("nav", {
    className: "flex flex-col gap-px"
  }, __ds_scope.NAV.map(n => {
    const active = n.label === activeLabel;
    return /*#__PURE__*/React.createElement("a", {
      key: n.label,
      href: "#",
      onClick: e => e.preventDefault(),
      className: `flex items-center gap-2.5 rounded-[9px] px-[11px] py-[6.5px] text-[13px] ${active ? "bg-cik-500/[0.12] font-semibold text-cik-500" : "font-medium text-fg-2 hover:bg-ink-4 hover:text-fg-1"}`
    }, /*#__PURE__*/React.createElement(Icon, {
      name: n.icon,
      size: 17
    }), /*#__PURE__*/React.createElement("span", {
      className: "flex-1"
    }, n.label), n.live && /*#__PURE__*/React.createElement("span", {
      className: "h-[7px] w-[7px] rounded-full bg-ok"
    }), n.count != null && /*#__PURE__*/React.createElement("span", {
      className: `rounded-full px-1.5 py-[3px] text-[10.5px] font-bold leading-none tabular-nums ${active ? "bg-cik-500 text-[#1A1005]" : "bg-ink-4 text-fg-2"}`
    }, n.count));
  })), /*#__PURE__*/React.createElement("div", {
    className: "mt-auto pt-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-[7px] rounded-[11px] border border-line bg-ink-3 px-[11px] py-[9px]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-[5px] text-[9.5px] font-semibold uppercase tracking-[0.1em] text-fg-3"
  }, "Today's Summary"), __ds_scope.SUMMARY.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label,
    className: "flex items-baseline justify-between py-[2.5px] text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-fg-2"
  }, s.label), /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-baseline gap-[5px]"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-fg-1"
  }, s.value), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-semibold text-ok"
  }, s.delta))))), /*#__PURE__*/React.createElement("div", {
    className: "flex cursor-pointer items-center gap-2 rounded-[11px] border border-line bg-ink-3 px-2.5 py-2 hover:bg-ink-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "grid h-7 w-7 place-items-center rounded-lg bg-ink-4 text-fg-2"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bowl",
    size: 14
  })), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block text-xs font-semibold text-fg-1"
  }, "Prinkle Chicken"), /*#__PURE__*/React.createElement("span", {
    className: "block text-[10px] text-fg-3"
  }, "Restaurant \xB7 Fort St. John")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 13,
    className: "text-fg-3"
  }))));
}

/* ── Topbar ── */
function Topbar() {
  return /*#__PURE__*/React.createElement("header", {
    className: "flex h-[52px] shrink-0 items-center gap-3.5 border-b border-line bg-ink-1 px-[18px]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex cursor-pointer items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "whitespace-nowrap text-[13px] font-bold leading-tight text-fg-1"
  }, "Prinkle Chicken"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-fg-3"
  }, "Fort St. John, BC")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronDown",
    size: 13,
    className: "text-fg-3"
  })), /*#__PURE__*/React.createElement(Badge, {
    tone: "ok",
    dot: true,
    className: "shrink-0 px-[9px] text-[11.5px]"
  }, "Open \xB7 Live"), /*#__PURE__*/React.createElement("label", {
    className: "ml-auto flex max-w-[420px] flex-1 cursor-text items-center gap-2.5 rounded-[10px] border border-line bg-[#0C121B] px-3.5 py-2"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 15,
    className: "text-fg-3"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search orders, customers, menu, etc.",
    className: "min-w-0 flex-1 bg-transparent text-[13px] text-fg-1 outline-none placeholder:text-fg-3"
  }), /*#__PURE__*/React.createElement("span", {
    className: "shrink-0 text-[11px] text-fg-3"
  }, "Ctrl K")), /*#__PURE__*/React.createElement("span", {
    className: "relative ml-auto grid cursor-pointer place-items-center text-fg-2 hover:text-fg-1"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    className: "absolute -right-2 -top-1.5 rounded-full bg-danger px-1 py-0.5 text-[9px] font-bold leading-none text-white"
  }, "12")), /*#__PURE__*/React.createElement("button", {
    className: "inline-flex items-center gap-2 rounded-[10px] border border-ai/40 bg-ai/15 px-3 py-[7px] text-[13px] font-semibold text-[#B9AFFF] transition-colors hover:bg-ai/25"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkle",
    size: 15
  }), "AI Assistant"), /*#__PURE__*/React.createElement("span", {
    className: "flex cursor-pointer items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "grid h-[30px] w-[30px] place-items-center rounded-full bg-cik-500 text-[11px] font-bold text-[#1A1005]"
  }, "RM"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "block text-xs font-semibold leading-tight text-fg-1"
  }, "Ranjit M."), /*#__PURE__*/React.createElement("span", {
    className: "block text-[10px] text-fg-3"
  }, "Manager")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronDown",
    size: 12,
    className: "text-fg-3"
  })));
}

/* ── Row helpers ── */
const rowBorder = "border-b border-line";

/* ── Main screen ── */
function CommandCenterScreen() {
  const [tab, setTab] = useState("new");
  const [alertOn, setAlertOn] = useState(true);
  return /*#__PURE__*/React.createElement("div", {
    className: "flex h-screen min-w-[1380px] bg-ink-2 font-sans tabular-nums text-fg-2 antialiased"
  }, /*#__PURE__*/React.createElement(Sidebar, null), /*#__PURE__*/React.createElement("div", {
    className: "flex min-h-0 min-w-0 flex-1 flex-col"
  }, /*#__PURE__*/React.createElement(Topbar, null), /*#__PURE__*/React.createElement("main", {
    className: "flex min-h-0 flex-1 flex-col gap-2.5 overflow-auto px-4 pb-3.5 pt-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex shrink-0 items-center gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex min-w-0 flex-1 items-baseline gap-3"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "whitespace-nowrap text-[21px] font-bold tracking-tight text-fg-1"
  }, "Command Center"), /*#__PURE__*/React.createElement("p", {
    className: "truncate text-[12.5px] text-fg-3"
  }, "Real-time overview of your restaurant operations")), [["calendar", "Today"], ["clock", "All Day"], ["sync", "Live"]].map(([ic, label]) => /*#__PURE__*/React.createElement("button", {
    key: label,
    className: "inline-flex items-center gap-2 rounded-[10px] border border-line-strong bg-ink-3 px-3 py-[7px] text-[13px] font-semibold text-fg-1 transition-colors hover:bg-ink-4"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 15
  }), label))), /*#__PURE__*/React.createElement("div", {
    className: "grid shrink-0 grid-cols-5 gap-2.5"
  }, __ds_scope.KPIS.map(k => /*#__PURE__*/React.createElement(StatCard, _extends({
    key: k.label
  }, k)))), alertOn && /*#__PURE__*/React.createElement("div", {
    className: "flex shrink-0 items-center gap-3.5 rounded-[11px] border border-danger/25 bg-danger/[0.13] px-3.5 py-2"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 19,
    className: "shrink-0 text-danger"
  }), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[13.5px] font-bold text-danger"
  }, "High Order Volume Alert"), /*#__PURE__*/React.createElement("div", {
    className: "text-[12.5px] text-fg-2"
  }, "7 new orders in the last 15 minutes. Kitchen capacity at 85%.")), /*#__PURE__*/React.createElement("button", {
    className: "rounded-[10px] border border-line-strong bg-ink-3 px-3 py-[6px] text-[12.5px] font-semibold text-fg-1 hover:bg-ink-4"
  }, "View Orders"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setAlertOn(false),
    "aria-label": "Dismiss",
    className: "grid place-items-center p-1 text-fg-3 hover:text-fg-1"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 15
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid min-h-[282px] flex-auto grid-cols-[1.35fr_1fr_1fr_1.15fr] items-stretch gap-2.5"
  }, /*#__PURE__*/React.createElement(Card, {
    className: "flex flex-col px-[13px] py-[11px]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-[7px] flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold text-fg-1"
  }, "Live Order Queue"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "text-xs font-semibold text-cik-500 hover:text-cik-400"
  }, "View All (24)")), /*#__PURE__*/React.createElement(Tabs, {
    items: __ds_scope.QUEUE_TABS,
    active: tab,
    onChange: setTab
  }), __ds_scope.QUEUES[tab].map(o => /*#__PURE__*/React.createElement("div", {
    key: o.id,
    className: `flex items-center gap-2 py-[7px] ${rowBorder}`
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: o.tone,
    className: "px-[7px] text-[10px]"
  }, o.badge), /*#__PURE__*/React.createElement("span", {
    className: "w-[132px] shrink-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block text-xs font-semibold text-fg-1"
  }, o.id, " ", /*#__PURE__*/React.createElement("span", {
    className: "font-normal text-fg-3"
  }, "\xB7 ", o.kind)), /*#__PURE__*/React.createElement("span", {
    className: "block text-[11px] text-fg-3"
  }, o.items)), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block truncate text-xs text-fg-1"
  }, o.who), /*#__PURE__*/React.createElement("span", {
    className: "block truncate text-[11px] text-fg-3"
  }, o.where)), /*#__PURE__*/React.createElement("span", {
    className: "shrink-0 text-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block text-[10.5px] text-fg-3"
  }, o.at), /*#__PURE__*/React.createElement("span", {
    className: "block text-xs font-bold text-fg-1"
  }, o.eta)))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "mt-auto inline-flex pt-1.5 text-xs font-semibold text-cik-500 hover:text-cik-400"
  }, __ds_scope.QUEUE_MORE[tab])), /*#__PURE__*/React.createElement(Card, {
    className: "px-[13px] py-[11px]"
  }, /*#__PURE__*/React.createElement(CardHead, {
    title: "Kitchen Status",
    action: "View Kitchen"
  }), __ds_scope.STATIONS.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.name,
    className: `flex items-center gap-2 py-[6.5px] ${rowBorder}`
  }, /*#__PURE__*/React.createElement(IconTile, {
    icon: s.icon,
    tone: s.tone,
    size: 30
  }), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block text-xs font-semibold text-fg-1"
  }, s.name), /*#__PURE__*/React.createElement("span", {
    className: "block text-[11px] text-fg-3"
  }, s.state, " \xB7 ", s.orders)), /*#__PURE__*/React.createElement(MeterBadge, {
    value: s.load
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mt-[7px] flex items-baseline justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-fg-3"
  }, "Overall capacity"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-warn"
  }, "85%"))), /*#__PURE__*/React.createElement(Card, {
    className: "px-[13px] py-[11px]"
  }, /*#__PURE__*/React.createElement(CardHead, {
    title: "Reservations",
    action: "View All (8)"
  }), __ds_scope.RESERVATIONS.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.name,
    className: `flex items-center gap-2 py-[6.5px] ${rowBorder}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-[52px] shrink-0 text-[11px] text-fg-3"
  }, r.time), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block truncate text-xs font-semibold text-fg-1"
  }, r.name), /*#__PURE__*/React.createElement("span", {
    className: "block truncate text-[10.5px] text-fg-3"
  }, r.size)), /*#__PURE__*/React.createElement(Badge, {
    tone: r.tone,
    solid: r.solid
  }, r.state))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "mt-1.5 inline-flex text-xs font-semibold text-cik-500 hover:text-cik-400"
  }, "+ 4 more reservations")), /*#__PURE__*/React.createElement("section", {
    className: "flex min-w-0 flex-col overflow-hidden rounded-[11px] border border-ai/30 bg-aipanel px-[13px] py-[11px]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-[7px]"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkle",
    size: 15,
    className: "text-[#B9AFFF]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-bold text-fg-1"
  }, "AI Assistant"), /*#__PURE__*/React.createElement("span", {
    className: "ml-auto rounded-full border border-ai/30 bg-ai/15 px-2 py-[3px] text-[10px] font-semibold text-[#B9AFFF]"
  }, "Advisory")), /*#__PURE__*/React.createElement("div", {
    className: "mb-1.5 mt-[3px] text-[11px] text-fg-3"
  }, "Recommended actions \u2014 review before applying"), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 rounded-[9px] border border-ai/[0.18] bg-[#0A0E18]/60 px-[11px]"
  }, __ds_scope.AI_ACTIONS.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.text,
    className: "flex items-start gap-2 py-1.5"
  }, /*#__PURE__*/React.createElement(IconTile, {
    icon: a.icon,
    tone: a.tone,
    size: 22
  }), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block text-xs leading-[1.3] text-fg-2"
  }, a.text), /*#__PURE__*/React.createElement("span", {
    className: "mt-px block text-[10px] text-fg-3"
  }, a.why)), /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "mt-0.5 shrink-0 text-[10.5px] font-semibold text-[#B9AFFF] hover:text-[#D6CFFF]"
  }, "Review")))))), /*#__PURE__*/React.createElement("div", {
    className: "grid shrink-0 grid-cols-5 items-stretch gap-2.5"
  }, /*#__PURE__*/React.createElement(Card, {
    className: "px-[13px] py-2.5"
  }, /*#__PURE__*/React.createElement(CardHead, {
    title: "Delivery",
    action: "View (15)"
  }), __ds_scope.DELIVERY.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.label,
    className: `flex items-center gap-2 py-[5.5px] ${rowBorder}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: d.icon,
    size: 14,
    className: "shrink-0 text-cik-500"
  }), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1 truncate text-xs text-fg-2"
  }, d.label), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-fg-1"
  }, d.value))), /*#__PURE__*/React.createElement("span", {
    className: "mt-1.5 block text-[10.5px] text-fg-3"
  }, "Avg. delivery 28 min today")), /*#__PURE__*/React.createElement(Card, {
    className: "px-[13px] py-2.5"
  }, /*#__PURE__*/React.createElement(CardHead, {
    title: "POS Sync",
    right: /*#__PURE__*/React.createElement(Badge, {
      tone: "ok",
      dot: true
    }, "Connected")
  }), __ds_scope.POS_ROWS.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.label,
    className: `flex items-center gap-2 py-1.5 ${rowBorder}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1 text-xs text-fg-2"
  }, p.label), p.badge ? /*#__PURE__*/React.createElement(Badge, {
    tone: p.tone
  }, p.value) : /*#__PURE__*/React.createElement("span", {
    className: "whitespace-nowrap text-right text-xs font-semibold text-fg-1"
  }, p.value))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "mt-1.5 inline-flex text-[11.5px] font-semibold text-cik-500 hover:text-cik-400"
  }, "Review 2 unmapped items")), /*#__PURE__*/React.createElement(Card, {
    className: "px-[13px] py-2.5"
  }, /*#__PURE__*/React.createElement(CardHead, {
    title: "Inventory Alerts",
    action: "View (6)"
  }), __ds_scope.INVENTORY.map(i => /*#__PURE__*/React.createElement("div", {
    key: i.name,
    className: `flex items-center gap-2 py-[5.5px] ${rowBorder}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1 truncate text-xs text-fg-1"
  }, i.name), /*#__PURE__*/React.createElement(Badge, {
    tone: i.tone,
    className: "px-[7px] text-[10px]"
  }, i.state), /*#__PURE__*/React.createElement("span", {
    className: "w-11 shrink-0 text-right text-[11px] text-fg-3"
  }, i.left))), /*#__PURE__*/React.createElement("span", {
    className: "mt-1.5 block text-[10.5px] text-fg-3"
  }, "Reorder cutoff 2:00 PM")), /*#__PURE__*/React.createElement(Card, {
    className: "px-[13px] py-2.5"
  }, /*#__PURE__*/React.createElement(CardHead, {
    title: "Staff",
    right: /*#__PURE__*/React.createElement("span", {
      className: "text-[11.5px] text-fg-3"
    }, "8 on shift")
  }), __ds_scope.STAFF.map(st => /*#__PURE__*/React.createElement("div", {
    key: st.name,
    className: `flex items-center gap-2 py-[5px] ${rowBorder}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-ink-4 text-[9px] font-bold text-fg-1"
  }, st.initials), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1 truncate text-xs font-semibold leading-tight text-fg-1"
  }, st.name, " ", /*#__PURE__*/React.createElement("span", {
    className: "text-[10.5px] font-normal text-fg-3"
  }, "\xB7 ", st.role)), /*#__PURE__*/React.createElement(Badge, {
    tone: st.tone,
    className: "px-[7px] text-[10px]"
  }, st.state))), /*#__PURE__*/React.createElement("span", {
    className: "mt-1.5 block text-[10.5px] text-fg-3"
  }, "Next shift 4:30 PM \xB7 3 scheduled")), /*#__PURE__*/React.createElement(Card, {
    className: "px-[13px] py-2.5"
  }, /*#__PURE__*/React.createElement(CardHead, {
    title: "Memberships",
    right: /*#__PURE__*/React.createElement("span", {
      className: "text-[11.5px] text-fg-3"
    }, "342 active")
  }), __ds_scope.MEMBERS.map(m => /*#__PURE__*/React.createElement("div", {
    key: m.title,
    className: `flex items-center gap-2 py-[5.5px] ${rowBorder}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block truncate text-xs font-semibold text-fg-1"
  }, m.title), /*#__PURE__*/React.createElement("span", {
    className: "block truncate text-[10.5px] text-fg-3"
  }, m.sub)), /*#__PURE__*/React.createElement(Badge, {
    tone: m.tone,
    className: "px-[7px] text-[10px]"
  }, m.tag))), /*#__PURE__*/React.createElement("div", {
    className: "mt-1.5 flex items-baseline justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10.5px] text-fg-3"
  }, "Plan revenue (MRR)"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-fg-1"
  }, "$9,840 ", /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-semibold text-ok"
  }, "\u2191 4.2%"))))), /*#__PURE__*/React.createElement(Card, {
    className: "shrink-0 px-[13px] pb-3 pt-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-2 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-[13.5px] font-bold text-fg-1"
  }, "Recent Activity"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "text-[11.5px] font-semibold text-cik-500 hover:text-cik-400"
  }, "Full log")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-5 gap-2"
  }, __ds_scope.ACTIVITY.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.title,
    className: "flex items-center gap-2 rounded-[9px] border border-line bg-ink-4 px-2.5 py-2"
  }, /*#__PURE__*/React.createElement(IconTile, {
    icon: a.icon,
    tone: a.tone,
    size: 26
  }), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block truncate text-[11.5px] font-semibold leading-tight text-fg-1"
  }, a.title), /*#__PURE__*/React.createElement("span", {
    className: "block truncate text-[10px] text-fg-3"
  }, a.at, " \xB7 ", a.sub)))))))));
}
Object.assign(__ds_scope, { CommandCenterScreen, __ds_default_export_command_center_CommandCenterScreen_18qvdoy: CommandCenterScreen });
})(); } catch (e) { __ds_ns.__errors.push({ path: "export/command-center/CommandCenterScreen.jsx", error: String((e && e.message) || e) }); }

// export/command-center/tailwind.config.js
try { (() => {
/** @type {import('tailwindcss').Config} */
// CIK theme extension — merge into your app's tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // CIK dark ink ramp (blue-charcoal — never pure black)
        ink: {
          0: "#070B12",
          // deepest shell edges
          1: "#0E141D",
          // app chrome: topbar, sidebar
          2: "#141D27",
          // page background
          3: "#1B2530",
          // card / panel surface
          4: "#222E3B",
          // raised: hover rows, inputs, inner tiles
          5: "#2B3947" // highest: active segment
        },
        fg: {
          1: "#F2F5F8",
          // headings, values
          2: "#9BA3AE",
          // body, labels
          3: "#667180" // hints, timestamps
        },
        // CIK warm orange accent
        cik: {
          300: "#FFB25C",
          400: "#F9A03C",
          500: "#F08D22",
          // primary accent
          600: "#D97417"
        },
        ok: "#4ADE80",
        warn: "#FFC53D",
        danger: "#F1655F",
        info: "#58A6FF",
        ai: "#8B7CF6",
        // reserved for AI assistant surfaces only
        aipanel: "#232940",
        // AI panel background
        line: "rgba(255,255,255,0.07)",
        "line-strong": "rgba(255,255,255,0.12)"
      },
      fontFamily: {
        sans: ['"DM Sans"', "Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"]
      }
    }
  },
  plugins: []
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "export/command-center/tailwind.config.js", error: String((e && e.message) || e) }); }

// ui_kits/ops_console/CommandCenter.jsx
try { (() => {
// Command Center — recreation of the reference screenshot.
const DS = window.CIKDesignSystem_2cf231;
const {
  StatCard,
  Panel,
  Tabs,
  Badge,
  MeterBadge,
  IconTile,
  AlertBanner,
  Button,
  Icon
} = DS;
const QUEUE = {
  new: [{
    id: "#CIK-1324",
    kind: "Delivery",
    items: 2,
    who: "John D.",
    where: "North Hill Area",
    at: "10:24 AM",
    eta: "15 min"
  }, {
    id: "#CIK-1325",
    kind: "Pickup",
    items: 3,
    who: "Sarah M.",
    where: "ASAP",
    at: "10:25 AM",
    eta: "10 min"
  }, {
    id: "#CIK-1326",
    kind: "Delivery",
    items: 4,
    who: "Mike T.",
    where: "Southside",
    at: "10:26 AM",
    eta: "20 min"
  }, {
    id: "#POS-4587",
    kind: "POS Order",
    items: 2,
    who: "Walk-in Customer",
    where: "",
    at: "10:27 AM",
    eta: "5 min"
  }],
  prep: [{
    id: "#CIK-1318",
    kind: "Delivery",
    items: 3,
    who: "Emma W.",
    where: "Downtown",
    at: "10:12 AM",
    eta: "8 min"
  }, {
    id: "#CIK-1319",
    kind: "Pickup",
    items: 1,
    who: "Lisa J.",
    where: "Counter",
    at: "10:14 AM",
    eta: "4 min"
  }, {
    id: "#CIK-1321",
    kind: "Delivery",
    items: 5,
    who: "Noah P.",
    where: "Airport Rd",
    at: "10:16 AM",
    eta: "12 min"
  }, {
    id: "#POS-4581",
    kind: "POS Order",
    items: 2,
    who: "Table 6",
    where: "",
    at: "10:18 AM",
    eta: "6 min"
  }],
  ready: [{
    id: "#CIK-1310",
    kind: "Pickup",
    items: 2,
    who: "Ava R.",
    where: "Counter",
    at: "9:58 AM",
    eta: "now"
  }, {
    id: "#CIK-1312",
    kind: "Delivery",
    items: 3,
    who: "Driver Mike",
    where: "Route 2",
    at: "10:02 AM",
    eta: "now"
  }, {
    id: "#CIK-1315",
    kind: "Delivery",
    items: 1,
    who: "Driver Priya",
    where: "Route 1",
    at: "10:05 AM",
    eta: "now"
  }]
};
const STATIONS = [{
  icon: "clock",
  tone: "ok",
  name: "Fryer Station",
  state: "Busy",
  orders: "6 orders",
  load: 85
}, {
  icon: "check",
  tone: "ok",
  name: "Grill Station",
  state: "Busy",
  orders: "5 orders",
  load: 75
}, {
  icon: "bowl",
  tone: "info",
  name: "Prep Station",
  state: "Moderate",
  orders: "3 orders",
  load: 55
}, {
  icon: "box",
  tone: "danger",
  name: "Packaging",
  state: "Busy",
  orders: "8 orders",
  load: 90
}];
const RESOS = [{
  time: "10:30 AM",
  name: "David Chen",
  size: "4 people",
  state: "Seated",
  tone: "ok",
  solid: true
}, {
  time: "11:00 AM",
  name: "Lisa Johnson",
  size: "2 people",
  state: "Confirmed",
  tone: "info"
}, {
  time: "11:30 AM",
  name: "Robert Wilson",
  size: "6 people",
  state: "Arriving",
  tone: "warn"
}, {
  time: "12:00 PM",
  name: "Emily Davis",
  size: "3 people",
  state: "Confirmed",
  tone: "info"
}];
const INVENTORY = [{
  icon: "flame",
  name: "Chicken Wings",
  state: "Low Stock",
  tone: "warn",
  left: "2.1 kg left"
}, {
  icon: "bowl",
  name: "French Fries",
  state: "Low Stock",
  tone: "warn",
  left: "3.5 kg left"
}, {
  icon: "cup",
  name: "Garlic Sauce",
  state: "Critical",
  tone: "danger",
  left: "0.5 L left"
}, {
  icon: "sunrise",
  name: "Burger Buns",
  state: "Low Stock",
  tone: "warn",
  left: "12 left"
}];
const ACTIVITY = [{
  icon: "bag",
  tone: "ok",
  at: "10:24 AM",
  title: "New order #CIK-1324",
  sub: "2 items · Delivery"
}, {
  icon: "truck",
  tone: "info",
  at: "10:23 AM",
  title: "Driver Mike picked up order",
  sub: "#CIK-1320"
}, {
  icon: "dollar",
  tone: "ok",
  at: "10:22 AM",
  title: "Payment received",
  sub: "$45.50 · #CIK-1319"
}, {
  icon: "users",
  tone: "accent",
  at: "10:21 AM",
  title: "Reservation confirmed",
  sub: "Lisa Johnson · 2 people"
}, {
  icon: "sync",
  tone: "ai",
  at: "10:20 AM",
  title: "POS sync completed",
  sub: "12 orders imported"
}];
const AI_ACTIONS = [{
  icon: "trend",
  color: "var(--ok)",
  text: "Increase prep for Chicken Wings — high demand predicted"
}, {
  icon: "alert",
  color: "var(--warn)",
  text: "2 delivery orders at risk of delay"
}, {
  icon: "users",
  color: "var(--info)",
  text: "Schedule more staff for 5PM – 7PM rush"
}, {
  icon: "box",
  color: "#B9AFFF",
  text: "Inventory reorder suggested for 4 items"
}];
function Row({
  o
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 0",
      borderTop: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent",
    style: {
      fontSize: 10,
      padding: "4px 7px",
      borderRadius: 6
    }
  }, "NEW"), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 150,
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, o.id, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)",
      fontWeight: 400
    }
  }, "\xB7 ", o.kind)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("u", null, o.items), " items")), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-sm)",
      color: "var(--text-heading)"
    }
  }, o.who), o.where ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, o.where) : null), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, o.at), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-sm)",
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, o.eta)));
}
function CommandCenter({
  onNav
}) {
  const [tab, setTab] = React.useState("new");
  const [alertOn, setAlertOn] = React.useState(true);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-2xl)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, "Command Center"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      fontSize: "var(--text-md)",
      color: "var(--text-body)"
    }
  }, "Real-time overview of your restaurant operations")), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    icon: "calendar"
  }, "Today"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    icon: "grid"
  }, "All Day"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    icon: "sync"
  }, "Live")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Live Orders",
    value: "24",
    sub: "New: 7",
    icon: "bag",
    tone: "accent"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Prep Time",
    value: "18 min",
    sub: "Target: 20 min",
    icon: "clock",
    tone: "ok"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "On-Time Rate",
    value: "96%",
    sub: "Target: 95%",
    icon: "trend",
    tone: "info"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Today's Revenue",
    value: "$12,450",
    delta: "\u2191 12.5% vs yesterday",
    icon: "dollar",
    tone: "ai"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Active Drivers",
    value: "15",
    sub: "On the way: 8",
    icon: "truck",
    tone: "warn"
  })), alertOn ? /*#__PURE__*/React.createElement(AlertBanner, {
    title: "High Order Volume Alert",
    message: "You have 7 new orders in the last 15 minutes. Kitchen capacity at 85%.",
    action: "View Orders",
    onAction: () => onNav("orders"),
    onDismiss: () => setAlertOn(false)
  }) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.15fr 1fr 1fr",
      gap: 14,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Live Order Queue",
    action: "View All (24)",
    onAction: () => onNav("orders")
  }, /*#__PURE__*/React.createElement(Tabs, {
    items: [{
      id: "new",
      label: "New (7)"
    }, {
      id: "prep",
      label: "Preparing (12)"
    }, {
      id: "ready",
      label: "Ready (5)"
    }],
    active: tab,
    onChange: setTab
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, QUEUE[tab].map(o => /*#__PURE__*/React.createElement(Row, {
    key: o.id,
    o: o
  }))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav("orders");
    },
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--accent)",
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 14
  }), " 3 more new orders")), /*#__PURE__*/React.createElement(Panel, {
    title: "Delivery Overview",
    action: "View All (15)",
    onAction: () => onNav("orders")
  }, [["truck", "On the Way", "8", "Track"], ["bag", "Picked Up", "3", "Track"], ["check", "Delivered", "28", "Today"], ["clock", "Avg. Delivery Time", "28 min", "Today"]].map(([ic, l, v, a]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "11px 0",
      borderTop: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: "var(--text-sm)",
      color: "var(--text-heading)"
    }
  }, l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-md)",
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, v), a === "Track" ? /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm"
  }, "Track") : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)",
      width: 52,
      textAlign: "right"
    }
  }, a))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Kitchen Status",
    action: "View Kitchen",
    onAction: () => onNav("kitchen")
  }, STATIONS.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.name,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 0",
      borderTop: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement(IconTile, {
    icon: s.icon,
    tone: s.tone,
    size: 38
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, s.name), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, s.state, " \xB7 ", s.orders)), /*#__PURE__*/React.createElement(MeterBadge, {
    value: s.load
  })))), /*#__PURE__*/React.createElement(Panel, {
    title: "Inventory Alerts",
    action: "View All (6)",
    onAction: () => onNav("inventory")
  }, INVENTORY.map(i => /*#__PURE__*/React.createElement("div", {
    key: i.name,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "11px 0",
      borderTop: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement(IconTile, {
    icon: i.icon,
    tone: i.tone,
    size: 34
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: "var(--text-sm)",
      color: "var(--text-heading)"
    }
  }, i.name), /*#__PURE__*/React.createElement(Badge, {
    tone: i.tone
  }, i.state), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)",
      width: 70,
      textAlign: "right"
    }
  }, i.left))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Reservations",
    action: "View All (8)",
    onAction: () => onNav("reservations")
  }, RESOS.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.name,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "12px 0",
      borderTop: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)",
      width: 62,
      flex: "0 0 auto"
    }
  }, r.time), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, r.name), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, r.size)), /*#__PURE__*/React.createElement(Badge, {
    tone: r.tone,
    solid: r.solid
  }, r.state))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav("reservations");
    },
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--accent)",
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 14
  }), " 4 more reservations")), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ai-panel)",
      border: "1px solid rgba(139,124,246,0.3)",
      borderRadius: "var(--r-lg)",
      padding: "16px 18px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#B9AFFF",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkle",
    size: 17
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-lg)",
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, "AI Assistant")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)",
      marginBottom: 10
    }
  }, "Recommended Actions"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(10,14,24,0.35)",
      border: "1px solid rgba(139,124,246,0.18)",
      borderRadius: "var(--r-md)",
      padding: "4px 12px",
      marginBottom: 12
    }
  }, AI_ACTIONS.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.text,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "8px 0",
      fontSize: "var(--text-sm)",
      color: "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: a.color,
      display: "grid",
      placeItems: "center",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: a.icon,
    size: 15
  })), a.text))), /*#__PURE__*/React.createElement(Button, {
    variant: "ai",
    icon: "sparkle",
    style: {
      width: "100%"
    }
  }, "Ask AI Assistant")))), /*#__PURE__*/React.createElement(Panel, {
    title: "Recent Activity"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: 12
    }
  }, ACTIVITY.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.title,
    style: {
      background: "var(--surface-raised)",
      border: "1px solid var(--line)",
      borderRadius: "var(--r-md)",
      padding: "12px 14px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(IconTile, {
    icon: a.icon,
    tone: a.tone,
    size: 28
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, a.at)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--text-heading)",
      lineHeight: 1.35
    }
  }, a.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, a.sub))))));
}
Object.assign(window, {
  CommandCenter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ops_console/CommandCenter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ops_console/Screens.jsx
try { (() => {
// Orders + Kitchen screens — extrapolated from the Command Center system.
const DS2 = window.CIKDesignSystem_2cf231;
function OrdersScreen() {
  const {
    Panel,
    Tabs,
    Badge,
    Button,
    SearchInput,
    Icon
  } = DS2;
  const [tab, setTab] = React.useState("all");
  const ORDERS = [{
    id: "#CIK-1324",
    ch: "Delivery",
    who: "John D.",
    items: "2× Crispy Burger",
    total: "$31.50",
    state: "New",
    tone: "accent",
    at: "10:24 AM"
  }, {
    id: "#CIK-1325",
    ch: "Pickup",
    who: "Sarah M.",
    items: "3× Wings Combo",
    total: "$42.00",
    state: "New",
    tone: "accent",
    at: "10:25 AM"
  }, {
    id: "#CIK-1326",
    ch: "Delivery",
    who: "Mike T.",
    items: "4× Family Pack",
    total: "$96.80",
    state: "New",
    tone: "accent",
    at: "10:26 AM"
  }, {
    id: "#POS-4587",
    ch: "POS",
    who: "Walk-in Customer",
    items: "2× Combo #3",
    total: "$24.90",
    state: "New",
    tone: "accent",
    at: "10:27 AM"
  }, {
    id: "#CIK-1318",
    ch: "Delivery",
    who: "Emma W.",
    items: "3× Dinner Plan",
    total: "$54.00",
    state: "Preparing",
    tone: "warn",
    at: "10:12 AM"
  }, {
    id: "#CIK-1319",
    ch: "Pickup",
    who: "Lisa J.",
    items: "1× Sip Pass drink",
    total: "$6.50",
    state: "Preparing",
    tone: "warn",
    at: "10:14 AM"
  }, {
    id: "#CIK-1310",
    ch: "Pickup",
    who: "Ava R.",
    items: "2× Morning Plan",
    total: "$18.00",
    state: "Ready",
    tone: "ok",
    at: "9:58 AM"
  }, {
    id: "#CIK-1312",
    ch: "Delivery",
    who: "Driver Mike",
    items: "3× Combo Night",
    total: "$61.20",
    state: "Ready",
    tone: "ok",
    at: "10:02 AM"
  }];
  const rows = tab === "all" ? ORDERS : ORDERS.filter(o => o.state.toLowerCase() === tab);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-2xl)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, "Orders"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      fontSize: "var(--text-md)",
      color: "var(--text-body)"
    }
  }, "24 open \xB7 POS sync live")), /*#__PURE__*/React.createElement(SearchInput, {
    placeholder: "Search orders\u2026",
    shortcut: "",
    style: {
      width: 300
    }
  }), /*#__PURE__*/React.createElement(Button, {
    icon: "plus"
  }, "New Order")), /*#__PURE__*/React.createElement(Tabs, {
    style: {
      maxWidth: 560
    },
    active: tab,
    onChange: setTab,
    items: [{
      id: "all",
      label: "All (24)"
    }, {
      id: "new",
      label: "New (7)"
    }, {
      id: "preparing",
      label: "Preparing (12)"
    }, {
      id: "ready",
      label: "Ready (5)"
    }]
  }), /*#__PURE__*/React.createElement(Panel, {
    pad: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "110px 90px 1fr 1.2fr 90px 110px 80px",
      gap: 12,
      padding: "10px 20px",
      fontSize: "var(--text-2xs)",
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-kicker)",
      color: "var(--text-muted)",
      fontWeight: 600,
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Order"), /*#__PURE__*/React.createElement("span", null, "Channel"), /*#__PURE__*/React.createElement("span", null, "Customer"), /*#__PURE__*/React.createElement("span", null, "Items"), /*#__PURE__*/React.createElement("span", null, "Total"), /*#__PURE__*/React.createElement("span", null, "Status"), /*#__PURE__*/React.createElement("span", null, "Time")), rows.map(o => /*#__PURE__*/React.createElement("div", {
    key: o.id,
    style: {
      display: "grid",
      gridTemplateColumns: "110px 90px 1fr 1.2fr 90px 110px 80px",
      gap: 12,
      alignItems: "center",
      padding: "12px 20px",
      borderBottom: "1px solid var(--line)",
      fontSize: "var(--text-sm)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, o.id), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-body)"
    }
  }, o.ch), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-heading)"
    }
  }, o.who), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-body)"
    }
  }, o.items), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, o.total), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Badge, {
    tone: o.tone
  }, o.state)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)",
      fontSize: "var(--text-xs)"
    }
  }, o.at)))));
}
function KitchenScreen() {
  const {
    Panel,
    Badge,
    MeterBadge,
    IconTile,
    Button,
    Icon
  } = DS2;
  const STATIONS = [{
    icon: "clock",
    tone: "ok",
    name: "Fryer Station",
    load: 85,
    tickets: [["#CIK-1324", "2× Crispy Burger", "4:20"], ["#CIK-1325", "3× Wings Combo", "6:05"], ["#POS-4587", "2× Combo #3", "2:40"]]
  }, {
    icon: "check",
    tone: "ok",
    name: "Grill Station",
    load: 75,
    tickets: [["#CIK-1326", "4× Family Pack", "8:12"], ["#CIK-1318", "3× Dinner Plan", "3:55"]]
  }, {
    icon: "bowl",
    tone: "info",
    name: "Prep Station",
    load: 55,
    tickets: [["#CIK-1319", "1× Sip Pass drink", "1:20"], ["#CIK-1321", "5× Salads", "5:44"]]
  }, {
    icon: "box",
    tone: "danger",
    name: "Packaging",
    load: 90,
    tickets: [["#CIK-1310", "2× Morning Plan", "0:45"], ["#CIK-1312", "3× Combo Night", "1:10"], ["#CIK-1315", "1× Burger", "0:30"]]
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-2xl)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, "Kitchen"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      fontSize: "var(--text-md)",
      color: "var(--text-body)"
    }
  }, "12 tickets in production \xB7 capacity 85%")), /*#__PURE__*/React.createElement(Badge, {
    tone: "danger"
  }, "Capacity 85%"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    icon: "sync"
  }, "Live")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 14,
      alignItems: "start"
    }
  }, STATIONS.map(s => /*#__PURE__*/React.createElement(Panel, {
    key: s.name,
    pad: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "14px 16px",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement(IconTile, {
    icon: s.icon,
    tone: s.tone,
    size: 34
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: "var(--text-sm)",
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, s.name), /*#__PURE__*/React.createElement(MeterBadge, {
    value: s.load
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "6px 16px 14px"
    }
  }, s.tickets.map(([id, item, t]) => /*#__PURE__*/React.createElement("div", {
    key: id,
    style: {
      background: "var(--surface-raised)",
      border: "1px solid var(--line)",
      borderRadius: "var(--r-md)",
      padding: "10px 12px",
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, id), /*#__PURE__*/React.createElement("span", {
    style: {
      fontVariantNumeric: "tabular-nums",
      color: "var(--accent)",
      fontWeight: 700
    }
  }, t)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-body)"
    }
  }, item))))))));
}
Object.assign(window, {
  OrdersScreen,
  KitchenScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ops_console/Screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ops_console/Shell.jsx
try { (() => {
// Ops Console — sidebar + topbar shell. Composes DS primitives from the bundle.
const {
  NavItem,
  SearchInput,
  Button,
  Badge,
  Wordmark,
  Icon
} = window.CIKDesignSystem_2cf231;
const NAV = [{
  id: "command",
  icon: "grid",
  label: "Command Center"
}, {
  id: "orders",
  icon: "bag",
  label: "Orders",
  count: 24
}, {
  id: "reservations",
  icon: "calendar",
  label: "Reservations",
  count: 8
}, {
  id: "kitchen",
  icon: "flame",
  label: "Kitchen",
  count: 12
}, {
  id: "delivery",
  icon: "truck",
  label: "Delivery",
  count: 15
}, {
  id: "pos",
  icon: "sync",
  label: "POS Sync",
  live: true
}, {
  id: "customers",
  icon: "users",
  label: "Customers"
}, {
  id: "memberships",
  icon: "briefcase",
  label: "Memberships"
}, {
  id: "inventory",
  icon: "box",
  label: "Inventory",
  count: 6
}, {
  id: "staff",
  icon: "users",
  label: "Staff"
}, {
  id: "analytics",
  icon: "chart",
  label: "Analytics"
}, {
  id: "marketing",
  icon: "megaphone",
  label: "Marketing"
}, {
  id: "settings",
  icon: "gear",
  label: "Settings"
}];
function Sidebar({
  screen,
  onNav
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: "var(--sidebar-w)",
      flex: "0 0 auto",
      background: "var(--surface-shell)",
      borderRight: "1px solid var(--line)",
      display: "flex",
      flexDirection: "column",
      padding: "0 10px 14px",
      overflowY: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 14px 14px"
    }
  }, /*#__PURE__*/React.createElement(Wordmark, null)), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, NAV.map(n => /*#__PURE__*/React.createElement(NavItem, {
    key: n.id,
    icon: n.icon,
    label: n.label,
    count: n.count,
    live: n.live,
    active: screen === n.id,
    onClick: () => onNav(n.id)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--r-lg)",
      padding: "12px 14px",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-2xs)",
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-kicker)",
      color: "var(--text-muted)",
      fontWeight: 600,
      marginBottom: 10
    }
  }, "Today's Summary"), [["Revenue", "$12,450", "↑ 12.5%", "var(--ok)"], ["Orders", "126", "↑ 8.3%", "var(--ok)"], ["Avg. Prep Time", "18m", "↓ 2m", "var(--ok)"], ["On-Time Rate", "96%", "↑ 4%", "var(--ok)"]].map(([l, v, d, c]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      padding: "5px 0",
      fontSize: "var(--text-sm)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-body)"
    }
  }, l), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-heading)",
      fontWeight: 700
    }
  }, v), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-2xs)",
      color: c,
      fontWeight: 600
    }
  }, d))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--r-lg)",
      padding: "10px 12px",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 9,
      background: "var(--surface-raised)",
      display: "grid",
      placeItems: "center",
      color: "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bowl",
    size: 17
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "Prinkle Chicken"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-2xs)",
      color: "var(--text-muted)"
    }
  }, "Restaurant")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 15,
    style: {
      color: "var(--text-muted)"
    }
  }))));
}
function Topbar() {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      height: "var(--topbar-h)",
      flex: "0 0 auto",
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "0 20px",
      background: "var(--surface-shell)",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      fontSize: "var(--text-md)",
      fontWeight: 700,
      color: "var(--text-heading)",
      whiteSpace: "nowrap"
    }
  }, "Prinkle Chicken ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevronDown",
    size: 14,
    style: {
      color: "var(--text-muted)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-2xs)",
      color: "var(--text-muted)"
    }
  }, "Fort St. John, BC")), /*#__PURE__*/React.createElement(Badge, {
    tone: "ok",
    dot: true
  }, "Open \xB7 Live"), /*#__PURE__*/React.createElement(SearchInput, {
    style: {
      flex: 1,
      maxWidth: 480,
      marginLeft: "auto"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      color: "var(--text-body)",
      display: "grid",
      placeItems: "center",
      marginLeft: "auto"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: -6,
      right: -8,
      background: "var(--danger)",
      color: "#fff",
      fontSize: 10,
      fontWeight: 700,
      borderRadius: 999,
      padding: "2px 5px",
      lineHeight: 1
    }
  }, "12")), /*#__PURE__*/React.createElement(Button, {
    variant: "ai",
    icon: "sparkle",
    size: "sm"
  }, "AI Assistant"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: "50%",
      background: "var(--accent)",
      color: "#1A1005",
      display: "grid",
      placeItems: "center",
      fontSize: 12,
      fontWeight: 700
    }
  }, "RM"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--text-heading)",
      lineHeight: 1.2
    }
  }, "Ranjit M."), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--text-2xs)",
      color: "var(--text-muted)"
    }
  }, "Manager")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronDown",
    size: 14,
    style: {
      color: "var(--text-muted)"
    }
  })));
}
Object.assign(window, {
  OpsSidebar: Sidebar,
  OpsTopbar: Topbar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ops_console/Shell.jsx", error: String((e && e.message) || e) }); }

__ds_ns.AlertBanner = __ds_scope.AlertBanner;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.IconTile = __ds_scope.IconTile;

__ds_ns.MeterBadge = __ds_scope.MeterBadge;

__ds_ns.NavItem = __ds_scope.NavItem;

__ds_ns.Panel = __ds_scope.Panel;

__ds_ns.SearchInput = __ds_scope.SearchInput;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.MkButton = __ds_scope.MkButton;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.CommandCenterScreen = __ds_scope.CommandCenterScreen;

__ds_ns.NAV = __ds_scope.NAV;

__ds_ns.SUMMARY = __ds_scope.SUMMARY;

__ds_ns.KPIS = __ds_scope.KPIS;

__ds_ns.QUEUE_TABS = __ds_scope.QUEUE_TABS;

__ds_ns.QUEUE_MORE = __ds_scope.QUEUE_MORE;

__ds_ns.QUEUES = __ds_scope.QUEUES;

__ds_ns.STATIONS = __ds_scope.STATIONS;

__ds_ns.INVENTORY = __ds_scope.INVENTORY;

__ds_ns.RESERVATIONS = __ds_scope.RESERVATIONS;

__ds_ns.AI_ACTIONS = __ds_scope.AI_ACTIONS;

__ds_ns.DELIVERY = __ds_scope.DELIVERY;

__ds_ns.POS_ROWS = __ds_scope.POS_ROWS;

__ds_ns.STAFF = __ds_scope.STAFF;

__ds_ns.MEMBERS = __ds_scope.MEMBERS;

__ds_ns.ACTIVITY = __ds_scope.ACTIVITY;

})();
