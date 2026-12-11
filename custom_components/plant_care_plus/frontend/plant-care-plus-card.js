(() => {
  // src/translations/en.json
  var en_default = {
    plants: "Plants",
    all_plants: "All plants",
    last_watered: "Last watered",
    next_check: "Next check",
    days_since: "Days since",
    moisture: "Moisture",
    temperature: "Temperature",
    humidity: "Humidity",
    illuminance: "Illuminance",
    conductivity: "Conductivity",
    record_watering: "Record watering?",
    plant_unavailable: "Plant unavailable",
    select_an_ha_plant_care_status_sensor: "Select an HA+ Plant Care status sensor.",
    no_care_recommendation_available: "No care recommendation available.",
    not_available: "Not available",
    watering_recorded: "Watering recorded",
    could_not_record_watering_please_try_again: "Could not record watering. Please try again.",
    plant_status_measurements_watering_schedule_and_care_action: "Plant status, measurements, watering schedule, and care action.",
    select: "Select {value1}",
    mark_selected_watered: "Mark selected watered ({value1})",
    of_plants_recorded_could_not_record_they_remain_selected_for_retry: "{value1} of {value2} plants recorded. Could not record {value3}; they remain selected for retry.",
    watering_recorded_for_selected_plants: "Watering recorded for selected plants",
    all_plants_with_card_and_table_views_and_bulk_watering: "All plants with card and table views and bulk watering.",
    mark_watered: "Mark watered",
    cards: "Cards",
    table: "Table",
    mark_selected_watered_2: "Mark selected watered",
    plant: "Plant",
    status: "Status",
    no_plants_available: "No plants available.",
    confirm_water_one: "Mark {name} as watered now?",
    confirm_water_many: "Mark {count} plants as watered now?",
    plant_view: "Plant view",
    plants_table: "Plants table",
    select_all_plants: "Select all plants",
    state_ok: "Ok",
    state_approaching: "Approaching",
    state_check: "Check",
    state_needs_attention: "Needs attention",
    state_overdue: "Overdue",
    state_unknown: "Unknown",
    state_unavailable: "Unavailable",
    integration_settings: "Integration settings"
  };

  // node_modules/@ha-plus/ui/src/dom.js
  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== void 0) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function icon(name) {
    const node = el("ha-icon");
    node.setAttribute("icon", name);
    return node;
  }
  function button(text, handler, disabled = false, className) {
    const registry = document.defaultView?.customElements;
    const native = registry?.get("ha-button") ? "ha-button" : registry?.get("mwc-button") ? "mwc-button" : "button";
    const node = el(native, text, className);
    node.type = "button";
    node.disabled = disabled;
    if (native === "ha-button") node.appearance = className?.split(" ").includes("primary") ? "accent" : "plain";
    if (native === "mwc-button") node.raised = Boolean(className?.split(" ").includes("primary"));
    node.addEventListener("click", () => {
      if (!node.disabled) handler();
    });
    return node;
  }

  // node_modules/@ha-plus/ui/src/native.js
  function actionButton(label, handler, disabled = false, appearance = "plain") {
    const modern = Boolean(customElements.get("ha-button"));
    const node = el(modern ? "ha-button" : "mwc-button", label);
    node.type = "button";
    node.disabled = disabled;
    if (modern) {
      node.appearance = appearance === "danger" ? "plain" : appearance;
      node.variant = appearance === "danger" ? "danger" : "brand";
    } else {
      node.raised = appearance === "accent";
      if (appearance === "danger") node.classList.add("destructive");
    }
    node.addEventListener("click", () => {
      if (!node.disabled) handler();
    });
    return node;
  }
  function iconButton(label, name, handler, disabled = false) {
    const node = el("ha-icon-button");
    node.label = label;
    node.setAttribute("aria-label", label);
    node.disabled = disabled;
    node.append(icon(name));
    node.addEventListener("click", () => {
      if (!node.disabled) handler();
    });
    return node;
  }
  async function focusControl(control) {
    if (!control) return;
    await control.updateComplete;
    if (!control.isConnected) return;
    const inner = control.shadowRoot?.querySelector(
      "ha-selector, ha-selector-select, ha-select, ha-picker-field, ha-combo-box, ha-input, ha-textfield, input, textarea, button, [tabindex='0']"
    );
    if (inner) return focusControl(inner);
    control.focus?.();
  }

  // node_modules/@ha-plus/ui/src/styles.js
  var panelHeaderStyles = `
  .ha-plus-header {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    height: var(--header-height, 56px);
    min-height: var(--header-height, 56px);
    padding: 0 12px;
    box-sizing: border-box;
    font-family: var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif));
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    background: var(--app-header-background-color, var(--primary-background-color, #fafafa));
    color: var(--app-header-text-color, var(--primary-text-color, #212121));
  }
  .ha-plus-header-heading { flex: 1; min-width: 0; }
  .ha-plus-header h1 { margin: 0; font-size: 20px; font-weight: 400; line-height: 24px; overflow-wrap: anywhere; }
  .ha-plus-header-icon { width: 32px; height: 32px; object-fit: contain; flex-shrink: 0; }
  .ha-plus-header :is(ha-menu-button, ha-icon-button) { flex-shrink: 0; }
  @media (max-width: 480px) {
    .ha-plus-header { gap: 4px; padding-inline: 4px; }
    .ha-plus-header h1 { font-size: 18px; line-height: 22px; }
  }
`;
  var themeStyles = `${panelHeaderStyles}
  :host { display:block; color:var(--primary-text-color,#212121); font-family:var(--primary-font-family,var(--paper-font-body1_-_font-family,Roboto,sans-serif)); }
  *, *::before, *::after { box-sizing:border-box; }
  [hidden] { display:none !important; }
  a { color:var(--primary-color,#03a9f4); }
  ha-icon { flex-shrink:0; }
  button, input, select, textarea { font:inherit; }
  button { min-height:44px; padding:10px 16px; border:0; border-radius:var(--ha-button-border-radius,999px); background:var(--secondary-background-color,#f5f5f5); color:var(--primary-color,#03a9f4); cursor:pointer; font-weight:500; }
  button:hover { filter:brightness(.96); }
  button.primary { background:var(--primary-color,#03a9f4); color:var(--text-primary-color,#fff); }
  button.danger { color:var(--error-color,#db4437); }
  button:disabled { opacity:.5; cursor:default; }
  :is(button,input,select,textarea,a,summary,[tabindex]):focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:3px; }
  .icon-button { display:grid; place-items:center; width:44px; height:44px; min-width:44px; padding:0; border-radius:50%; color:inherit; background:transparent; }
  .icon-button:hover { background:var(--secondary-background-color,#f5f5f5); }
  input:not([type=checkbox]):not([type=radio]), textarea { min-height:48px; border:1px solid var(--divider-color,#e0e0e0); border-radius:var(--ha-input-border-radius,14px); padding:10px 14px; color:var(--primary-text-color,#212121); background:var(--secondary-background-color,#f5f5f5); max-width:100%; }
  ha-card { display:block; background:var(--ha-card-background,var(--card-background-color,#fff)); color:var(--primary-text-color,#212121); border-radius:var(--ha-card-border-radius,12px); box-shadow:var(--ha-card-box-shadow,none); border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,#e0e0e0)); }
  .field { position:relative; min-width:0; }
  .field-label { display:block; margin-bottom:8px; color:var(--secondary-text-color,#727272); font-size:14px; }
  .combobox { display:flex; align-items:center; gap:8px; width:100%; justify-content:space-between; text-align:start; border:1px solid var(--divider-color,#e0e0e0); border-radius:14px; color:var(--primary-text-color,#212121); min-height:48px; padding:10px 14px; }
  .combobox span { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .listbox { position:absolute; z-index:10; inset-inline:0; top:100%; margin-top:4px; max-height:300px; overflow:auto; padding:6px; background:var(--card-background-color,#fff); border:1px solid var(--divider-color,#e0e0e0); border-radius:14px; box-shadow:var(--ha-card-box-shadow,0 4px 16px #0003); }
  .option { display:block; width:100%; text-align:start; border-radius:10px; background:transparent; color:var(--primary-text-color,#212121); white-space:normal; overflow-wrap:anywhere; }
  .option[aria-selected=true] { color:var(--primary-color,#03a9f4); background:var(--secondary-background-color,#f5f5f5); }
  .ha-plus-content { max-width:1000px; margin:auto; padding:24px; }
  .notice { padding:12px 16px; margin-bottom:16px; background:var(--secondary-background-color,#f5f5f5); border-radius:14px; overflow-wrap:anywhere; }
  .error { color:var(--error-color,#db4437); white-space:pre-wrap; }
  dialog { font:inherit; background:var(--ha-card-background,var(--card-background-color,#fff)); color:var(--primary-text-color,#212121); border:1px solid var(--divider-color,#e0e0e0); border-radius:var(--ha-dialog-border-radius,20px); padding:24px; width:420px; max-width:calc(100% - 32px); max-height:calc(100% - 32px); overflow:auto; }
  dialog::backdrop { background:#0008; }
  dialog h2 { margin:0 0 16px; font-size:1.3rem; }
  dialog p { white-space:pre-line; overflow-wrap:anywhere; }
  dialog form { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:12px; margin-top:24px; }
  @media(max-width:700px) { .ha-plus-content { padding:16px; } .ha-plus-header h1 { font-size:18px; } }
`;
  var nativeStyles = `
  .ha-plus-header-heading { flex: 1; min-width: 0; }
  .ha-plus-header-heading h1 { overflow-wrap: anywhere; }
  .ha-plus-header-heading p { margin: 4px 0 0; font-size: 12px; }
  .ha-plus-dialog-message { white-space: pre-line; overflow-wrap: anywhere; padding: 8px 24px; }
  .ha-plus-dialog-actions { display: flex; flex-wrap: wrap; justify-content: end; gap: 8px; }
  ha-alert.notice { padding: 0; background: transparent; }
  ha-form.field { min-width: 0; }
  ha-dialog { --mdc-dialog-min-width: min(420px, calc(100vw - 32px)); --mdc-dialog-max-width: 560px; }
`;
  var appStyles = `${themeStyles}${nativeStyles}
  :host {
    container-type: inline-size;
  }

  h2 {
    font-size: 20px;
    font-weight: 500;
    margin: 0 0 16px;
  }

  h3 {
    font-size: 16px;
    margin: 0;
  }

  p {
    line-height: 1.5;
  }

  section {
    margin-bottom: 24px;
  }

  details {
    margin-top: 16px;
  }

  summary {
    cursor: pointer;
    padding: 8px 0;
  }

  .ha-plus-muted,
  .ha-plus-message {
    color: var(--secondary-text-color, #727272);
    font-size: 14px;
    overflow-wrap: anywhere;
  }

  .ha-plus-message {
    align-self: center;
  }

  .ha-plus-padded-card {
    padding: 20px;
    margin-bottom: 20px;
  }

  .ha-plus-row,
  .ha-plus-chips,
  .ha-plus-card-actions,
  .ha-plus-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .ha-plus-row h3 {
    flex: 1;
  }

  .ha-plus-chips {
    margin-top: 12px;
  }

  .ha-plus-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    padding: 7px 12px;
    border-radius: 999px;
    background: var(--secondary-background-color, #f5f5f5);
    border: 1px solid var(--divider-color, #e0e0e0);
    font-size: 13px;
    overflow-wrap: anywhere;
  }

  .ha-plus-chip.active {
    color: var(--primary-color, #03a9f4);
    background: var(--primary-color-light, var(--secondary-background-color, #f5f5f5));
    border-color: var(--primary-color, #03a9f4);
  }

  .ha-plus-chip ha-icon {
    --mdc-icon-size: 18px;
  }

  .ha-plus-form-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
    align-items: end;
    gap: 12px;
  }


  .ha-plus-value {
    margin: 12px 0 4px;
    font-size: 20px;
    font-weight: 500;
  }

  .ha-plus-card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    gap: 16px;
  }

  .ha-plus-card-grid > ha-card {
    margin: 0;
  }

  .ha-plus-detail-row {
    padding: 12px 0;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    overflow-wrap: anywhere;
  }

  .ha-plus-detail-row:last-child {
    border: 0;
  }

  .ha-plus-create {
    margin: 16px 0;
  }

  .ha-plus-create form {
    display: flex;
    align-items: end;
    gap: 12px;
    flex-wrap: wrap;
    margin-top: 12px;
  }

  .ha-plus-compact-content {
    padding: 16px;
  }

  .ha-plus-compact .ha-plus-form-grid {
    grid-template-columns: 1fr;
  }

  .ha-plus-compact .ha-plus-card-grid {
    display: block;
  }

  .ha-plus-compact .ha-plus-group {
    margin-bottom: 12px;
    padding: 12px;
  }

  .ha-plus-detail-card {
    overflow: hidden;
  }

  .ha-plus-card-header {
    display: grid;
    align-items: center;
    cursor: pointer;
    gap: 16px;
    grid-template-columns: 64px minmax(0, 1fr);
    padding: 20px 20px 12px;
  }

  .ha-plus-card-header h2 {
    line-height: 1.3;
    margin-bottom: 4px;
    overflow-wrap: anywhere;
  }

  .ha-plus-card-header:focus-visible {
    outline-offset: -2px;
  }

  .ha-plus-avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--secondary-background-color, #f5f5f5);
    border-radius: 50%;
    height: 64px;
    width: 64px;
    overflow: hidden;
  }

  .ha-plus-avatar img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }

  .ha-plus-avatar ha-icon {
    color: var(--primary-color, #03a9f4);
    --mdc-icon-size: 34px;
  }

  .ha-plus-status {
    font-weight: 500;
    text-transform: capitalize;
    overflow-wrap: anywhere;
  }

  [data-tone=success] {
    color: var(--success-color, #43a047);
  }

  [data-tone=warning] {
    color: var(--warning-color, #ff9800);
  }

  [data-tone=error] {
    color: var(--error-color, #db4437);
  }

  .ha-plus-description {
    color: var(--secondary-text-color, #727272);
    margin: 0;
    padding: 0 20px 16px;
    overflow-wrap: anywhere;
  }

  .ha-plus-stats {
    display: grid;
    gap: 1px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    background: var(--divider-color, #e0e0e0);
    border-block: 1px solid var(--divider-color, #e0e0e0);
  }

  .ha-plus-stat {
    display: grid;
    align-items: center;
    grid-template-columns: 24px minmax(0, 1fr);
    gap: 10px;
    min-height: 64px;
    padding: 10px 14px;
    border: 0;
    border-radius: 0;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color, #212121);
    text-align: start;
  }

  .ha-plus-stat:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }

  .ha-plus-stat ha-icon {
    color: var(--state-icon-color, #44739e);
  }

  .ha-plus-stat-label {
    color: var(--secondary-text-color, #727272);
    display: block;
    font-size: 0.78rem;
  }

  .ha-plus-stat-value {
    display: block;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ha-plus-card-actions {
    padding: 16px 20px 20px;
  }

  .ha-plus-feedback {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    max-width: 100%;
    position: relative;
    overflow: hidden;
  }

  button.ha-plus-feedback.success {
    background: var(--success-color, #43a047);
    opacity: 1;
    cursor: default;
  }

  .ha-plus-feedback.success::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: #fff6;
    animation: ha-plus-splash 600ms ease-out forwards;
  }

  .ha-plus-feedback.success ha-icon {
    animation: ha-plus-check-in 350ms ease-out;
  }

  .ha-plus-toolbar {
    gap: 12px;
    margin-bottom: 16px;
  }

  .ha-plus-toolbar button[aria-pressed=true] {
    background: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }

  .ha-plus-table {
    overflow-x: auto;
    background: var(--card-background-color, #fff);
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: var(--ha-card-border-radius, 12px);
  }

  .ha-plus-table table {
    border-collapse: collapse;
    width: 100%;
    white-space: nowrap;
  }

  .ha-plus-table th,
  .ha-plus-table td {
    text-align: start;
    padding: 12px;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }

  .ha-plus-table input[type=checkbox] {
    width: 20px;
    height: 20px;
    accent-color: var(--primary-color, #03a9f4);
    cursor: pointer;
  }

  .ha-plus-text-button {
    background: transparent;
    border: 0;
    padding: 4px;
    text-align: start;
  }

  @keyframes ha-plus-splash {
    from { transform: scale(0); opacity: 1; }
    to { transform: scale(2); opacity: 0; }
  }

  @keyframes ha-plus-check-in {
    from { transform: scale(0.4); }
    to { transform: scale(1); }
  }

  @media (max-width: 700px) {
    .ha-plus-form-grid {
      grid-template-columns: 1fr 1fr;
    }

    .ha-plus-form-grid .field:first-child,
    .ha-plus-form-grid .primary {
      grid-column: 1 / -1;
    }
  }

  @container (max-width: 420px) {
    .ha-plus-stats {
      grid-template-columns: 1fr;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ha-plus-feedback.success::after,
    .ha-plus-feedback.success ha-icon {
      animation: none;
    }

    .ha-plus-feedback.success::after {
      display: none;
    }
  }
`;

  // node_modules/@ha-plus/ui/src/preferences.js
  function haContext() {
    if (typeof window === "undefined") return void 0;
    try {
      return window.parent?.document.querySelector("home-assistant")?.hass || window.document.querySelector("home-assistant")?.hass;
    } catch {
      return void 0;
    }
  }
  function preferences(hass = haContext()) {
    const locale = hass?.locale || {};
    const language = locale.language || hass?.language || "en";
    const numberLocales = { comma_decimal: "en-US", decimal_comma: "de-DE", space_comma: "sv-SE" };
    const numberLanguage = numberLocales[locale.number_format] || (locale.number_format === "system" && typeof navigator !== "undefined" ? navigator.language : language);
    const direction = hass?.translationMetadata?.translations?.[language]?.isRTL || /^(ar|fa|he|ur)(-|$)/i.test(language) ? "rtl" : "ltr";
    const dateLocales = { DMY: "en-GB", MDY: "en-US", YMD: "sv-SE" };
    const dateLanguage = dateLocales[locale.date_format] || (locale.date_format === "system" && typeof navigator !== "undefined" ? navigator.language : language);
    const timeLanguage = locale.time_format === "system" && typeof navigator !== "undefined" ? navigator.language : language;
    const languageHour12 = new Intl.DateTimeFormat(timeLanguage, { hour: "numeric" }).resolvedOptions().hour12;
    return {
      dateLanguage,
      language,
      direction,
      numberLanguage,
      useGrouping: locale.number_format !== "none",
      timeZone: locale.time_zone === "local" ? Intl.DateTimeFormat().resolvedOptions().timeZone : hass?.config?.time_zone,
      hour12: ["12", "am_pm"].includes(locale.time_format) ? true : ["24", "twenty_four"].includes(locale.time_format) ? false : languageHour12,
      unitSystem: { ...hass?.config?.unit_system }
    };
  }
  function applyPreferences(host, hass) {
    const value = preferences(hass);
    if (host.getAttribute("dir") !== value.direction) host.setAttribute("dir", value.direction);
    if (host.getAttribute("lang") !== value.language) host.setAttribute("lang", value.language);
    return value;
  }
  function formatNumber(hass, value, options = {}) {
    const settings = preferences(hass);
    return new Intl.NumberFormat(settings.numberLanguage, { useGrouping: settings.useGrouping, ...options }).format(value);
  }
  function formatEntityState(hass, entity) {
    if (!entity) return hass?.localize?.("state.default.unavailable") || "Unavailable";
    if (typeof hass?.formatEntityState === "function") return hass.formatEntityState(entity);
    if (["unknown", "unavailable"].includes(entity.state)) {
      return hass?.localize?.(`state.default.${entity.state}`) || entity.state;
    }
    const number = entity.state === "" ? NaN : Number(entity.state);
    const precision = entity.attributes?.suggested_display_precision;
    const value = Number.isFinite(number) ? formatNumber(
      hass,
      number,
      Number.isInteger(precision) && precision >= 0 && precision <= 20 ? { minimumFractionDigits: precision, maximumFractionDigits: precision } : {}
    ) : entity.state;
    const unit = entity.attributes?.unit_of_measurement;
    return unit ? `${value}\xA0${unit}` : String(value);
  }
  function relativeCalendarDate(hass, value, now = Date.now()) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return void 0;
    const settings = preferences(hass);
    const formatter = new Intl.DateTimeFormat("en-CA", { timeZone: settings.timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
    const day = (value2) => {
      const parts = Object.fromEntries(formatter.formatToParts(value2).map(({ type, value: value3 }) => [type, value3]));
      return Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day)) / 864e5;
    };
    const days = day(date) - day(new Date(now));
    if (days === 0) return new Intl.RelativeTimeFormat(settings.language, { numeric: "auto" }).format(0, "day");
    return new Intl.RelativeTimeFormat(settings.language, { numeric: "always" }).format(days, "day");
  }

  // node_modules/@ha-plus/ui/src/translations/en.json
  var en_default2 = {
    save: "Save",
    cancel: "Cancel",
    close: "Close",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    refresh: "Refresh",
    loading: "Loading\u2026",
    retry: "Retry",
    settings: "Settings",
    yes: "Yes",
    no: "No",
    apply: "Apply",
    confirm: "Confirm",
    more_actions: "More actions",
    dashboard_load_failed: "Home Assistant's dashboard controls could not load. Reload and try again.",
    controls_load_failed: "Home Assistant's to-do controls could not load. Reload and try again.",
    component_load_failed: "Home Assistant could not load {component}. Reload and try again."
  };

  // node_modules/@ha-plus/ui/src/localize.js
  var nativeKeys = {
    save: "ui.common.save",
    cancel: "ui.common.cancel",
    close: "ui.common.close",
    delete: "ui.common.delete",
    edit: "ui.common.edit",
    add: "ui.common.add",
    refresh: "ui.common.refresh",
    loading: "ui.common.loading",
    retry: "ui.common.retry",
    yes: "ui.common.yes",
    no: "ui.common.no",
    apply: "ui.common.apply"
  };
  function localize(hass, messages, key, values = {}) {
    const shortKey = key.replace(/^common\./, "");
    const nativeKey = nativeKeys[shortKey];
    const native = nativeKey && hass?.localize?.(nativeKey);
    const message = native && native !== nativeKey ? native : messages[key] || en_default2[shortKey] || key;
    return String(message).replace(/\{([\w]+)\}/g, (match, name) => {
      if (!Object.hasOwn(values, name)) return match;
      return typeof values[name] === "number" ? formatNumber(hass, values[name]) : String(values[name]);
    });
  }

  // node_modules/@ha-plus/ui/src/ha-actions.js
  function showMoreInfo(host, entityId) {
    if (!/^[a-z_]+\.[a-z0-9_]+$/.test(entityId || "")) return false;
    const root = host || (() => {
      try {
        return window.parent.document.querySelector("home-assistant");
      } catch {
        return void 0;
      }
    })();
    if (!root) return false;
    const Event = root.ownerDocument.defaultView.CustomEvent;
    root.dispatchEvent(new Event("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
    return true;
  }
  function integrationUrl(domain, add = false) {
    if (!/^[a-z0-9_]+$/.test(domain)) throw new TypeError("Invalid integration domain");
    return add ? `/config/integrations/dashboard/add?domain=${domain}` : `/config/integrations/integration/${domain}`;
  }
  function showToast(host, message) {
    if (!host) {
      try {
        host = window.parent.document.querySelector("home-assistant");
      } catch {
        return false;
      }
    }
    if (!host) return false;
    const Event = host.ownerDocument.defaultView.CustomEvent;
    host.dispatchEvent(new Event("hass-notification", { bubbles: true, composed: true, detail: { message } }));
    return true;
  }
  function setActionState(control, { busy = false, success = false } = {}) {
    control.disabled = busy || success;
    control.loading = busy;
    control.classList.toggle("success", success);
    if (control.localName === "ha-button") control.variant = success ? "success" : "brand";
    control.setAttribute("aria-busy", String(busy));
  }
  function navigate(host, path) {
    if (!path.startsWith("/") || path.startsWith("//")) throw new TypeError("Navigation must stay within Home Assistant");
    const view = host?.ownerDocument.defaultView || window.parent;
    view.history.pushState(null, "", path);
    view.dispatchEvent(new view.CustomEvent("location-changed", { detail: { replace: false } }));
  }

  // node_modules/@ha-plus/ui/src/collection-layout.js
  var collectionLayoutStyles = `
  .ha-plus-collection-layout {
    --ha-plus-collection-header-height: var(--header-height, 56px);
    display: grid;
    grid-template-columns: 256px minmax(0, 1fr);
    min-height: calc(100dvh - var(--ha-plus-collection-header-height));
  }
  .ha-plus-collection-layout.ha-plus-embedded { --ha-plus-collection-header-height: 0px; }
  .ha-plus-collection-nav {
    display: flex;
    flex-direction: column;
    position: sticky;
    top: var(--ha-plus-collection-header-height);
    height: calc(100dvh - var(--ha-plus-collection-header-height));
    box-sizing: border-box;
    padding: 12px 8px;
    border-inline-end: 1px solid var(--divider-color, #e0e0e0);
    background: var(--sidebar-background-color, var(--card-background-color, #fff));
  }
  .ha-plus-collection-items { flex: 1; overflow: auto; min-height: 0; }
  .ha-plus-collection-nav h2 { margin: 20px 16px 8px; color: var(--secondary-text-color, #727272); font-size: 12px; font-weight: 500; }
  .ha-plus-collection-item {
    display: flex; align-items: center; gap: 16px; width: 100%; min-height: 56px;
    box-sizing: border-box; padding: 8px 16px; border: 0; border-radius: 4px;
    background: transparent; color: var(--primary-text-color, #212121); text-align: start;
    font: inherit; text-decoration: none; cursor: pointer;
  }
  .ha-plus-collection-item:hover { background: var(--secondary-background-color, #f5f5f5); }
  .ha-plus-collection-item[aria-current=page] { color: var(--primary-color, #03a9f4); background: var(--ha-color-fill-primary-quiet-resting, var(--secondary-background-color, #f5f5f5)); }
  .ha-plus-collection-item:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: -2px; }
  .ha-plus-collection-name { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .ha-plus-collection-count { color: var(--secondary-text-color, #727272); font-size: 12px; }
  .ha-plus-collection-create { padding: 16px 8px 4px; }
  .ha-plus-create-button {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 40px; padding: 0 16px; border: 0; border-radius: var(--ha-button-border-radius, 999px);
    background: var(--ha-color-fill-primary-normal-resting, #d9f2fc);
    color: var(--ha-color-on-primary-quiet, var(--primary-color, #03a9f4));
    text-decoration: none; font: 500 14px var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif)); cursor: pointer;
  }
  ha-button.ha-plus-create-button, mwc-button.ha-plus-create-button { padding: 0; background: transparent; }
  .ha-plus-collection-create .ha-plus-create-button { width: 100%; box-sizing: border-box; --ha-button-width: 100%; }
  .ha-plus-create-button:hover { background: var(--ha-color-fill-primary-normal-hover, #caebf9); }
  .ha-plus-create-button:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 3px; }
  .ha-plus-create-button ha-icon { --mdc-icon-size: 20px; }
  .ha-plus-collection-body { display: flex; flex-direction: column; min-width: 0; min-height: calc(100dvh - var(--ha-plus-collection-header-height)); }
  .ha-plus-collection-content { flex: 1; min-width: 0; width: 100%; max-width: 1000px; margin-inline: auto; padding: 24px; box-sizing: border-box; }
  .ha-plus-collection-mobile { display: none; padding: 16px; }
  .ha-plus-collection-mobile label { display: block; margin-bottom: 8px; color: var(--secondary-text-color, #727272); }
  .ha-plus-collection-mobile select { width: 100%; min-height: 48px; padding: 8px 12px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #212121); border: 1px solid var(--divider-color, #e0e0e0); border-radius: 4px; font: inherit; }
  .ha-plus-collection-mobile .ha-plus-create-button { margin-top: 12px; }
  .ha-plus-collection-host { container-type: inline-size; }
  @media (max-width: 750px) {
    .ha-plus-collection-layout { display: block; }
    .ha-plus-collection-nav { display: none; }
    .ha-plus-collection-mobile { display: block; }
    .ha-plus-collection-content { padding: 0 16px 24px; }
  }
  @container (max-width: 750px) {
    .ha-plus-collection-layout { display: block; }
    .ha-plus-collection-nav { display: none; }
    .ha-plus-collection-mobile { display: block; }
    .ha-plus-collection-content { padding: 0 16px 24px; }
  }
`;

  // node_modules/@ha-plus/ui/src/loader.js
  var nativeComponents;
  async function loadNativeComponents(host) {
    const required = ["ha-form", "ha-checkbox", "ha-dialog", "ha-icon-button"];
    if (required.every((name) => customElements.get(name))) return;
    if (!nativeComponents) {
      nativeComponents = (async () => {
        if (!window.loadCardHelpers) {
          let resolver = host;
          while (resolver && resolver.localName !== "partial-panel-resolver") {
            resolver = resolver.parentElement || resolver.getRootNode().host;
          }
          const dashboard = Object.values(resolver?.routerOptions?.routes || {}).find((route) => route.tag === "ha-panel-lovelace");
          if (!dashboard?.load) {
            throw new Error(localize(host._hass, en_default2, "dashboard_load_failed"));
          }
          await dashboard.load();
        }
        const helpers = await window.loadCardHelpers();
        const entities = helpers.createCardElement({ type: "entities", entities: [] });
        await entities.constructor.getConfigElement();
        helpers.createCardElement({ type: "todo-list", entity: "todo.ha_plus_ui" });
        let loadingTimeout;
        try {
          await Promise.race([
            customElements.whenDefined("hui-todo-list-card"),
            new Promise((_, reject) => {
              loadingTimeout = setTimeout(() => reject(new Error(localize(host._hass, en_default2, "controls_load_failed"))), 15e3);
            })
          ]);
        } finally {
          clearTimeout(loadingTimeout);
        }
        for (const name of required) {
          if (!customElements.get(name)) {
            throw new Error(localize(host._hass, en_default2, "component_load_failed", { component: name }));
          }
        }
      })().catch((error) => {
        nativeComponents = void 0;
        throw error;
      });
    }
    await nativeComponents;
  }

  // node_modules/@ha-plus/ui/src/footer.js
  var footerStyles = `
  .ha-plus-footer {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 24px;
    margin-top: auto;
    padding: 4px 16px;
    border-top: 1px solid var(--divider-color, #e0e0e0);
    color: var(--secondary-text-color, #727272);
    font: 14px var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif));
  }
  .ha-plus-footer a { color: var(--primary-color, #03a9f4); text-decoration: none; min-height: 32px; display: inline-flex; align-items: center; }
  .ha-plus-footer a:hover { text-decoration: underline; }
  .ha-plus-footer a:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 4px; }
  .ha-plus-page-body { display: flex; flex-direction: column; min-height: calc(100dvh - var(--header-height, 56px)); }
  .ha-plus-page-body > main { flex: 1; width: 100%; box-sizing: border-box; }
`;
  function appFooter({ githubUrl, documentationUrl, version } = {}) {
    const footer = el("footer", void 0, "ha-plus-footer");
    footer.append(el("style", footerStyles));
    for (const [label, href] of [["GitHub", githubUrl], ["Documentation", documentationUrl]]) {
      if (!href) continue;
      const link = el("a", label);
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      footer.append(link);
    }
    const number = el("span", version ? `v${String(version).replace(/^v/, "")}` : "");
    number.dataset.version = "";
    footer.append(number);
    return footer;
  }

  // node_modules/@ha-plus/ui/src/index.js
  /*! @ha-plus/ui v0.3.3 | MIT | Copyright (c) 2026 HA+ contributors | https://github.com/zvikarp/ha-plus-packages/blob/main/LICENSE */
  var nextId = 0;
  function panelHeader(title, { hass, narrow, actions = [], subtitle, domain, iconUrl, onRefresh, refreshing = false } = {}) {
    const header = el("header", void 0, "ha-plus-header");
    const menu = el("ha-menu-button");
    menu.hass = hass;
    menu.narrow = narrow;
    const heading = el("div", void 0, "ha-plus-header-heading");
    heading.append(el("h1", title));
    if (subtitle) heading.append(el("p", subtitle, "ha-plus-muted"));
    header.append(menu);
    if (iconUrl) {
      const logo = el("img", void 0, "ha-plus-header-icon");
      logo.src = iconUrl;
      logo.alt = "";
      header.append(logo);
    }
    header.append(heading);
    if (onRefresh) header.append(iconButton(localize(hass, {}, "common.refresh"), "mdi:refresh", onRefresh, refreshing));
    header.append(...actions);
    if (domain && hass?.user?.is_admin) {
      const settings = iconButton(localize(hass, {}, "settings"), "mdi:cog", () => navigate(header, integrationUrl(domain)));
      settings.dataset.settings = "";
      header.append(settings);
    }
    return header;
  }
  function confirmDialog(host, { title, message, confirmLabel = "Confirm", cancelLabel = "Cancel", returnFocus = host.shadowRoot.activeElement }) {
    if (document.defaultView?.customElements.get("ha-dialog")) {
      return nativeConfirmation(host, { title, message, confirmLabel, cancelLabel, returnFocus });
    }
    const dialog = el("dialog");
    const id = `ha-plus-dialog-${++nextId}`;
    const heading = el("h2", title);
    heading.id = `${id}-title`;
    const description = el("p", message);
    description.id = `${id}-description`;
    dialog.setAttribute("aria-labelledby", heading.id);
    dialog.setAttribute("aria-describedby", description.id);
    const form = el("form");
    form.method = "dialog";
    const cancel = el("button", cancelLabel);
    cancel.type = "submit";
    cancel.value = "cancel";
    cancel.autofocus = true;
    const confirm = el("button", confirmLabel, "primary");
    confirm.type = "submit";
    confirm.value = "confirm";
    form.append(cancel, confirm);
    dialog.append(heading, description, form);
    host.shadowRoot.append(dialog);
    return new Promise((resolve, reject) => {
      dialog.addEventListener("close", () => {
        const confirmed = dialog.returnValue === "confirm";
        dialog.remove();
        resolve(confirmed);
        Promise.resolve().then(() => focusControl(returnFocus));
      }, { once: true });
      try {
        dialog.showModal();
      } catch (error) {
        dialog.remove();
        reject(error);
      }
    });
  }
  function nativeConfirmation(host, { title, message, confirmLabel, cancelLabel, returnFocus }) {
    const dialog = el("ha-dialog");
    const modern = "headerTitle" in dialog;
    dialog.heading = title;
    dialog.headerTitle = title;
    dialog.setAttribute("header-title", title);
    const content = el("p", message, "ha-plus-dialog-message");
    dialog.append(content);
    return new Promise((resolve) => {
      let settled = false;
      let response = false;
      let closing = false;
      const finish = (confirmed) => {
        if (settled) return;
        settled = true;
        observer.disconnect();
        dialog.remove();
        resolve(confirmed);
        host.ownerDocument.defaultView.requestAnimationFrame(() => focusControl(returnFocus));
      };
      const close = (confirmed) => {
        if (closing || settled) return;
        closing = true;
        response = confirmed;
        cancel.disabled = true;
        confirm.disabled = true;
        dialog.open = false;
      };
      const observer = new host.ownerDocument.defaultView.MutationObserver(() => {
        if (!host.shadowRoot.contains(dialog) || connected && !host.isConnected) finish(false);
      });
      const connected = host.isConnected;
      observer.observe(host.shadowRoot, { childList: true });
      if (connected) observer.observe(host.ownerDocument, { childList: true, subtree: true });
      const cancel = button(cancelLabel, () => close(false));
      cancel.setAttribute("autofocus", "");
      const confirm = button(confirmLabel, () => close(true), false, "primary");
      if (modern) {
        const footer = el("div", void 0, "ha-plus-dialog-actions");
        footer.slot = "footer";
        footer.append(cancel, confirm);
        dialog.append(footer);
      } else {
        cancel.slot = "secondaryAction";
        confirm.slot = "primaryAction";
        dialog.append(cancel, confirm);
      }
      dialog.addEventListener("closed", () => finish(response));
      host.shadowRoot.append(dialog);
      dialog.open = true;
      Promise.resolve(dialog.updateComplete).then(() => {
        if (!settled) focusControl(cancel);
      });
    });
  }

  // src/plant-care-plus-card.js
  var t = (key, values) => localize(haContext(), en_default, key, values);
  var CARD_TAG = "plant-care-plus-card";
  var DOMAIN = "plant_care_plus";
  var sensorGridStyles = `
  .ha-plus-detail-card { overflow: visible; }
  .sensor-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
    gap: 0 20px;
    margin-block: 12px 20px;
  }
  .sensor {
    display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start;
    min-height: 76px; padding-block: 12px; gap: 4px 8px;
    border-block-start: 1px solid var(--divider-color, #e0e0e0);
  }
  .sensor .stat-value { grid-column: 1; overflow-wrap: anywhere; }
  .sensor :is(ha-icon-button, button) { grid-area: 1 / 2 / span 2; }
`;
  var STAT_ROWS = [
    ["last_watered", t("last_watered"), "mdi:water-check"],
    ["next_watering", t("next_check"), "mdi:calendar-clock"],
    ["days_since_watered", t("days_since"), "mdi:calendar-range"],
    ["moisture", t("moisture"), "mdi:water-percent"],
    ["temperature", t("temperature"), "mdi:thermometer"],
    ["humidity", t("humidity"), "mdi:water-percent"],
    ["illuminance", t("illuminance"), "mdi:brightness-5"],
    ["conductivity", t("conductivity"), "mdi:flash"]
  ];
  function confirmWater(host, names) {
    return confirmDialog(host, {
      title: host._t("record_watering"),
      returnFocus: host.shadowRoot.querySelector(".water"),
      message: host._t(names.length === 1 ? "confirm_water_one" : "confirm_water_many", { name: names[0], count: names.length }) + (names.length > 1 ? `

${names.join("\n")}` : ""),
      confirmLabel: host._t("mark_watered"),
      cancelLabel: host._t("common.cancel")
    });
  }
  function relativeDate(entity, key, hass) {
    if (!entity || !["last_watered", "next_watering"].includes(key)) return null;
    const result = relativeCalendarDate(hass, entity.state);
    return result ? result[0].toUpperCase() + result.slice(1) : null;
  }
  var PlantCarePlusCard = class extends HTMLElement {
    _t(key, values) {
      return localize(this._hass, en_default, key, values);
    }
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._renderBase();
    }
    setConfig(config) {
      if (!config?.entity || !config.entity.startsWith("sensor.")) {
        throw new Error("HA+ Plant Care card requires a care-status sensor entity");
      }
      this._config = { ...config };
      this._update();
    }
    set hass(hass) {
      this._hass = hass;
      applyPreferences(this, hass);
      if (hass.connection && !this._nativeLoading && !this._nativeReady) {
        this._nativeLoading = true;
        loadNativeComponents(this).then(() => {
          this._nativeReady = true;
          this._upgradeActions();
        }).catch((error) => {
          const message = this.shadowRoot.querySelector(".message");
          if (message) message.textContent = error.message;
        }).finally(() => {
          this._nativeLoading = false;
        });
      }
      const toolbar = this.shadowRoot.querySelector(".toolbar");
      const settings = toolbar?.querySelector("[data-settings]");
      if (toolbar && hass.user?.is_admin && !this._panel && !settings) {
        const control = iconButton(this._t("integration_settings"), "mdi:cog", () => {
          if (this._hass?.user?.is_admin) navigate(this, integrationUrl(DOMAIN));
        });
        control.dataset.settings = "";
        toolbar.append(control);
      } else if (!hass.user?.is_admin || this._panel) settings?.remove();
      this._update();
    }
    _upgradeActions() {
      const current = this.shadowRoot.querySelector(".water");
      if (!current || current.localName !== "button" || this._watering) return;
      const control = actionButton(current.textContent, () => {
        this._markWatered();
      }, current.disabled, "accent");
      control.className = current.className;
      control.hidden = current.hidden;
      control.innerHTML = current.innerHTML;
      current.replaceWith(control);
    }
    getCardSize() {
      return 9;
    }
    static getStubConfig() {
      return { entity: "sensor.plant_care_status" };
    }
    _renderBase() {
      this.shadowRoot.innerHTML = `
      <style>${appStyles}${sensorGridStyles}</style>
      <div class="ha-plus-detail-card">
        <div class="header ha-plus-card-header">
          <div class="picture ha-plus-avatar"><ha-icon icon="mdi:sprout"></ha-icon></div>
          <div><h2></h2><span class="status ha-plus-status"></span></div>
        </div>
        <p class="reason ha-plus-description"></p>
        <div class="stats sensor-grid"></div>
        <div class="ha-plus-card-actions">
          <button class="water primary ha-plus-feedback" type="button"><ha-icon icon="mdi:watering-can"></ha-icon>${this._t("mark_watered")}</button>
          <span class="message ha-plus-message" role="status" aria-live="polite"></span>
        </div>
      </div>`;
      const stats = this.shadowRoot.querySelector(".stats");
      for (const [key, label] of STAT_ROWS) {
        const item = el("div", void 0, "sensor");
        item.dataset.key = key;
        const edit = iconButton(`Edit ${label}`, "mdi:pencil", () => {
          const entityId = this._related?.[key];
          if (!entityId || !this._hass?.user?.is_admin) return;
          this.dispatchEvent(new CustomEvent("hass-more-info", {
            bubbles: true,
            composed: true,
            detail: { entityId, view: "settings" }
          }));
        }, true);
        item.append(el("span", label, "ha-plus-stat-label"), el("span", "\u2014", "stat-value ha-plus-stat-value"), edit);
        stats.append(item);
      }
      const header = this.shadowRoot.querySelector(".header");
      header.tabIndex = 0;
      header.setAttribute("role", "button");
      header.addEventListener("click", () => this._showEntity(this._config?.entity));
      header.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          this._showEntity(this._config?.entity);
        }
      });
      this.shadowRoot.querySelector(".water").addEventListener(
        "click",
        () => this._markWatered()
      );
    }
    _update() {
      if (!this._hass || !this._config) return;
      const statusEntity = this._hass.states[this._config.entity];
      if (!statusEntity) {
        this.shadowRoot.querySelector("h2").textContent = this._t("plant_unavailable");
        this.shadowRoot.querySelector(".status").textContent = this._config.entity;
        this.shadowRoot.querySelector(".reason").textContent = this._t("select_an_ha_plant_care_status_sensor");
        this._related = {};
        for (const item of this.shadowRoot.querySelectorAll(".sensor")) {
          item.lastElementChild.disabled = true;
          item.querySelector(".stat-value").textContent = this._t("not_available");
        }
        this.shadowRoot.querySelector(".water").disabled = true;
        return;
      }
      this._statusEntity = statusEntity;
      this._related = statusEntity.attributes.related_entities || {};
      const linkedEntity = this._hass.states[statusEntity.attributes.linked_plant_entity];
      const name = this._config.name || statusEntity.attributes.plant_name || linkedEntity?.attributes.friendly_name || statusEntity.attributes.friendly_name || this._config.entity;
      this.shadowRoot.querySelector("h2").textContent = name;
      const status = this.shadowRoot.querySelector(".status");
      status.textContent = this._label(statusEntity.state);
      const tones = { ok: "success", approaching: "warning", check: "warning", needs_attention: "error", overdue: "error" };
      status.dataset.tone = tones[statusEntity.state] || "";
      this.shadowRoot.querySelector(".reason").textContent = statusEntity.attributes.reason || this._t("no_care_recommendation_available");
      this.shadowRoot.querySelector(".water").disabled = Boolean(this._watering);
      const picture = linkedEntity?.attributes.entity_picture;
      const pictureContainer = this.shadowRoot.querySelector(".picture");
      const currentImage = pictureContainer.querySelector("img");
      if (picture) {
        const image = currentImage || document.createElement("img");
        image.src = picture;
        image.alt = "";
        if (!currentImage) pictureContainer.replaceChildren(image);
      } else if (currentImage) {
        const icon2 = document.createElement("ha-icon");
        icon2.icon = "mdi:sprout";
        pictureContainer.replaceChildren(icon2);
      }
      for (const [key] of STAT_ROWS) {
        const entityId = this._related[key];
        const entity = entityId ? this._hass.states[entityId] : void 0;
        const row = this.shadowRoot.querySelector(`[data-key="${key}"]`);
        row.lastElementChild.disabled = !entity || !this._hass.user?.is_admin;
        row.querySelector(".stat-value").textContent = this._formatState(entity, key);
      }
    }
    _formatState(entity, key) {
      const relative = relativeDate(entity, key, this._hass);
      if (relative) return relative;
      if (!entity) return this._t("not_available");
      return formatEntityState(this._hass, entity);
    }
    _label(value) {
      return this._t(`state_${value || "unknown"}`);
    }
    _showMoreInfo(key) {
      this._showEntity(this._related?.[key]);
    }
    _showEntity(entityId) {
      if (!entityId) return;
      showMoreInfo(this, entityId);
    }
    async _markWatered() {
      if (this._watering) return;
      this._watering = true;
      const button2 = this.shadowRoot.querySelector(".water");
      const message = this.shadowRoot.querySelector(".message");
      button2.disabled = true;
      try {
        const name = this.shadowRoot.querySelector("h2").textContent;
        if (!await confirmWater(this, [name])) return;
        message.textContent = "";
        await this._hass.callService(DOMAIN, "water", { entity_id: this._config.entity });
        setActionState(button2, { success: true });
        showToast(this, this._t("watering_recorded"));
        button2.setAttribute("aria-label", this._t("watering_recorded"));
        button2.innerHTML = '<ha-icon icon="mdi:check"></ha-icon>';
        await new Promise((resolve) => setTimeout(resolve, 3e3));
      } catch (error) {
        message.textContent = this._t("could_not_record_watering_please_try_again");
        console.error("HA+ Plant Care could not record watering", error);
      } finally {
        this._watering = false;
        setActionState(button2);
        button2.removeAttribute("aria-label");
        button2.innerHTML = '<ha-icon icon="mdi:watering-can"></ha-icon>';
        button2.append(document.createTextNode(this._t("mark_watered")));
        this._update();
        if (this._nativeReady) this._upgradeActions();
      }
    }
  };
  if (!customElements.get(CARD_TAG)) {
    customElements.define(CARD_TAG, PlantCarePlusCard);
  }
  window.customCards = window.customCards || [];
  if (!window.customCards.some((card) => card.type === CARD_TAG)) {
    window.customCards.push({
      type: CARD_TAG,
      name: "HA+ Plant Care",
      description: t("plant_status_measurements_watering_schedule_and_care_action")
    });
  }
  var PlantCarePlusDashboard = class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }
    static getStubConfig() {
      return {};
    }
    setConfig(config) {
      if (config.entities !== void 0 && (!Array.isArray(config.entities) || config.entities.some((id) => typeof id !== "string" || !id.startsWith("sensor.")))) {
        throw new Error("entities must be a list of care-status sensor IDs");
      }
      this._config = config;
      this._update();
    }
    set hass(hass) {
      this._hass = hass;
      applyPreferences(this, hass);
      this._update();
    }
    _setupNavigation() {
      const root = this.shadowRoot;
      const layout = el("div", void 0, "ha-plus-collection-layout");
      const nav = el("nav", void 0, "ha-plus-collection-nav");
      nav.setAttribute("aria-label", t("plants"));
      this._plantItems = el("div", void 0, "ha-plus-collection-items");
      nav.append(this._plantItems);
      const body = el("div", void 0, "ha-plus-collection-body");
      this._mobile = el("div", void 0, "ha-plus-collection-mobile");
      this._plantPicker = el("select");
      this._plantPicker.id = "plant-navigation";
      const label = el("label", t("plants"));
      label.htmlFor = this._plantPicker.id;
      this._plantPicker.addEventListener("change", () => this._selectPlant(this._plantPicker.value));
      this._mobile.append(label, this._plantPicker);
      this._content = el("div", void 0, "ha-plus-collection-content");
      this._empty = el("p", t("no_plants_available"));
      body.append(this._mobile, this._content);
      if (this._panel) layout.append(nav);
      layout.append(body);
      root.append(el("style", appStyles + collectionLayoutStyles + `
      .ha-plus-collection-layout.compact { display:block; min-height:0; }
      .compact .ha-plus-collection-body { min-height:0; }
      .compact .ha-plus-collection-mobile:not([hidden]) { display:block; }
    `), layout);
      if (!this._panel) layout.classList.add("compact");
    }
    _update() {
      if (!this._hass || !this._config) return;
      if (!this._content) this._setupNavigation();
      const { states } = this._hass;
      const ids = this._config.entities || Object.keys(states).filter((id) => {
        const attributes = states[id].attributes;
        return id.startsWith("sensor.") && attributes.plant_name && attributes.related_entities?.last_watered;
      });
      const plants = [...new Set(ids)].filter((id) => states[id]).map((id) => {
        const attributes = states[id].attributes;
        return [id, attributes.plant_name || attributes.friendly_name || id];
      }).sort((a, b) => a[1].localeCompare(b[1]));
      const signature = JSON.stringify(plants);
      if (this._plantSignature !== signature) {
        this._plantSignature = signature;
        this._mobile.hidden = !plants.length;
        this._plantItems.replaceChildren();
        this._plantPicker.replaceChildren();
        for (const [id, name] of plants) {
          const choice = el("button", void 0, "ha-plus-collection-item");
          choice.type = "button";
          choice.dataset.plant = id;
          choice.append(el("ha-icon"), el("span", name, "ha-plus-collection-name"));
          choice.firstElementChild.icon = "mdi:sprout";
          choice.addEventListener("click", () => this._selectPlant(id));
          this._plantItems.append(choice);
          const option = el("option", name);
          option.value = id;
          this._plantPicker.append(option);
        }
        this._selectPlant(plants.some(([id]) => id === this._selectedPlant) ? this._selectedPlant : plants[0]?.[0]);
      } else if (this._card) {
        this._card.hass = this._hass;
      }
    }
    _selectPlant(id) {
      this._selectedPlant = id;
      for (const option of this._plantPicker.options) option.selected = option.value === id;
      for (const choice of this._plantItems.querySelectorAll("button")) {
        choice.setAttribute("aria-current", choice.dataset.plant === id ? "page" : "false");
      }
      if (!id) {
        this._card = void 0;
        this._content.replaceChildren(this._empty);
        return;
      }
      if (!this._card || this._card._config.entity !== id) {
        this._card = document.createElement(CARD_TAG);
        this._card._panel = this._panel;
        this._card.setConfig({ entity: id });
        this._content.replaceChildren(this._card);
      }
      this._card.hass = this._hass;
    }
  };
  if (!customElements.get("plant-care-plus-dashboard")) {
    customElements.define("plant-care-plus-dashboard", PlantCarePlusDashboard);
  }
  if (!window.customCards.some((card) => card.type === "plant-care-plus-dashboard")) {
    window.customCards.push({ type: "plant-care-plus-dashboard", name: "HA+ Plant Care Dashboard", description: t("plant_status_measurements_watering_schedule_and_care_action") });
  }
  var PlantCarePlusPanel = class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }
    set hass(value) {
      this._hass = value;
      applyPreferences(this, value);
      this._renderHeader();
      if (this._dashboard) this._dashboard.hass = value;
    }
    set panel(value) {
      this._panelConfig = value;
      const version = this.shadowRoot.querySelector("[data-version]");
      if (version) version.textContent = value?.config?.version ? `v${value.config.version}` : "";
    }
    set narrow(value) {
      this._narrow = value;
      this._renderHeader();
    }
    connectedCallback() {
      if (!this._dashboard) {
        this.shadowRoot.append(el("style", appStyles));
        this._dashboard = document.createElement("plant-care-plus-dashboard");
        this._dashboard._panel = true;
        this._dashboard.setConfig({});
        const body = el("div", void 0, "ha-plus-page-body");
        const main = el("main");
        main.append(this._dashboard);
        body.append(main, appFooter({
          githubUrl: "https://github.com/zvikarp/ha-plus-plant-care",
          documentationUrl: "https://github.com/zvikarp/ha-plus-plant-care#readme",
          version: this._panelConfig?.config?.version
        }));
        this.shadowRoot.append(body);
      }
      this._renderHeader();
      if (this._hass) this._dashboard.hass = this._hass;
    }
    _renderHeader() {
      if (!this._dashboard) return;
      const existing = this.shadowRoot.querySelector("header");
      if (existing && existing._admin === Boolean(this._hass?.user?.is_admin)) {
        const menu = existing.querySelector("ha-menu-button");
        menu.hass = this._hass;
        menu.narrow = this._narrow;
        return;
      }
      const header = panelHeader("HA+ Plant Care", {
        hass: this._hass,
        narrow: this._narrow,
        domain: DOMAIN,
        iconUrl: "/plant_care_plus/icon.png",
        onRefresh: () => {
          this._dashboard.hass = this._hass;
        }
      });
      header._admin = Boolean(this._hass?.user?.is_admin);
      const previous = this.shadowRoot.querySelector("header");
      if (previous) previous.replaceWith(header);
      else this.shadowRoot.insertBefore(header, this.shadowRoot.querySelector(".ha-plus-page-body"));
    }
  };
  if (!customElements.get("plant-care-plus-panel")) customElements.define("plant-care-plus-panel", PlantCarePlusPanel);
  window.customIcons = window.customIcons || {};
  window.customIcons["plant-care-plus"] = {
    getIcon: async (name) => name === "logo" ? { path: "M 402.98360,25.99947 C 449.34452,25.99947 486.98373,63.63849 486.98373,109.99963 L 486.98373,401.99917 C 486.98373,448.36030 449.34452,485.99933 402.98360,485.99933 L 110.98355,485.99933 C 64.62262,485.99933 26.98342,448.36030 26.98342,401.99917 L 26.98342,109.99963 C 26.98342,63.63849 64.62262,25.99947 110.98355,25.99947 L 402.98360,25.99947 Z M 143.09315,380.82868 C 132.21972,395.12508 124.07564,410.40120 118.54933,426.90731 C 116.17641,433.99412 120.00393,441.67478 127.09119,444.04756 C 134.17845,446.42034 141.85910,442.59276 144.23137,435.50529 C 149.36843,420.16140 157.24667,406.15824 167.87198,393.12808 C 167.95140,393.14218 168.03083,393.15560 168.11091,393.16767 C 247.03108,405.54760 299.92132,389.29849 335.19614,355.02202 C 386.50245,305.16747 400.36190,214.06508 399.75078,108.71124 C 399.72780,104.73200 397.95484,100.96347 394.90385,98.40817 C 391.85285,95.85287 387.83234,94.76915 383.91029,95.44488 C 307.38011,108.63072 241.66099,126.86274 193.90585,153.06129 C 155.82029,173.95530 128.85890,200.06662 115.58826,232.18302 C 102.32353,264.28265 102.43381,302.71484 120.27240,348.88406 L 120.27437,348.88809 C 121.22683,352.55865 122.67946,356.23458 124.60734,359.82864 C 139.75006,340.20557 160.05479,322.29631 185.79656,305.45736 C 192.05084,301.36606 200.45026,303.12216 204.54166,309.37688 C 208.63307,315.63159 206.87717,324.03094 200.62224,328.12224 C 175.79878,344.36062 156.54497,361.52166 142.86276,380.65623 L 143.09315,380.82868 Z M 256.98375,185.99972 C 256.98375,205.49659 259.44398,218.49551 276.96608,236.01733 C 294.47426,253.52560 307.51637,255.99969 326.98373,255.99969 C 307.48689,255.99969 294.48818,258.46022 276.96608,275.98205 C 259.45708,293.49032 256.98375,306.53214 256.98375,325.99966 C 256.98375,306.50279 254.52351,293.50387 237.00141,275.98205 C 219.49323,258.47377 206.45113,255.99969 186.98376,255.99969 C 206.48060,255.99969 219.47931,253.53915 237.00141,236.01733 C 254.51041,218.50906 256.98375,205.46723 256.98375,185.99972 Z", viewBox: "0 0 513 512" } : void 0
  };
})();
