(function () {
  "use strict";

  const MEASURE_BUTTON_SELECTORS = [
    '[data-testid="toolbar-item-measure"]',
    'button[title="Measure"]',
    'button[aria-label="Measure"]'
  ];

  const MOUSE_BUTTON_SELECTORS = [
    '[data-testid="toolbar-item-mouse"]',
    'button[title="Mouse"]',
    'button[aria-label="Mouse"]'
  ];

  const state = {
    measureMode: false,
    hasStartPoint: false,
    lastMeasureButton: null,
    lastMouseButton: null,
    suppressNextContextMenu: false,
    ignoreMeasureButtonClickUntil: 0,
    lastPointerHandledAt: 0
  };

  document.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("mousedown", onMouseDown, true);
  document.addEventListener("click", onClick, true);
  document.addEventListener("contextmenu", onContextMenu, true);
  document.addEventListener("keydown", onKeyDown, true);

  function onPointerDown(event) {
    handleMouseStart(event);
  }

  function onMouseDown(event) {
    handleMouseStart(event);
  }

  function onClick(event) {
    const measureButton = findMeasureButtonFromEvent(event);
    if (measureButton) {
      rememberMeasureButton(measureButton);
      if (Date.now() >= state.ignoreMeasureButtonClickUntil) {
        state.measureMode = true;
        state.hasStartPoint = false;
        keepMeasureModeArmed();
      }
      return;
    }

    const mouseButton = findMouseButtonFromEvent(event);
    if (mouseButton) {
      rememberMouseButton(mouseButton);
      state.measureMode = false;
      state.hasStartPoint = false;
      return;
    }

    if (!state.measureMode || event.button !== 0) {
      return;
    }

    if (Date.now() - state.lastPointerHandledAt < 250) {
      return;
    }

    trackLeftClickProgress();
  }

  function handleMouseStart(event) {
    if (event.type === "mousedown" && Date.now() - state.lastPointerHandledAt < 80) {
      return;
    }

    const measureButton = findMeasureButtonFromEvent(event);
    if (measureButton) {
      rememberMeasureButton(measureButton);
      if (event.button === 0 && Date.now() >= state.ignoreMeasureButtonClickUntil) {
        state.measureMode = true;
        state.hasStartPoint = false;
        keepMeasureModeArmed();
      }
      return;
    }

    const mouseButton = findMouseButtonFromEvent(event);
    if (mouseButton) {
      rememberMouseButton(mouseButton);
      if (event.button === 0) {
        state.measureMode = false;
        state.hasStartPoint = false;
      }
      return;
    }

    if (!state.measureMode) {
      return;
    }

    if (event.button === 2) {
      cancelWebsiteMeasurement(event);
      return;
    }

    if (event.button === 0) {
      state.lastPointerHandledAt = Date.now();
      trackLeftClickProgress();
    }
  }

  function onContextMenu(event) {
    if (state.suppressNextContextMenu) {
      swallowEvent(event);
      state.suppressNextContextMenu = false;
      return;
    }

    if (state.measureMode) {
      cancelWebsiteMeasurement(event);
    }
  }

  function onKeyDown(event) {
    if (!isMeasureShortcut(event) || event.repeat || isEditableTarget(event.target)) {
      return;
    }

    const measureButton = findMeasureButton();
    if (!measureButton) {
      return;
    }

    swallowEvent(event);
    clickToolbarButton(measureButton);
  }

  function isMeasureShortcut(event) {
    return event.ctrlKey && !event.altKey && !event.metaKey && event.key.toLowerCase() === "q";
  }

  function isEditableTarget(target) {
    if (!(target instanceof Element)) {
      return false;
    }

    const editable = target.closest("input, textarea, select, [contenteditable]");
    return Boolean(editable && editable.getAttribute("contenteditable") !== "false");
  }

  function trackLeftClickProgress() {
    if (!state.hasStartPoint) {
      state.hasStartPoint = true;
      return;
    }

    state.measureMode = false;
    state.hasStartPoint = false;
  }

  function cancelWebsiteMeasurement(event) {
    const mouseButton = findMouseButton();
    if (!mouseButton) {
      return;
    }

    swallowEvent(event);
    state.suppressNextContextMenu = true;
    state.ignoreMeasureButtonClickUntil = Date.now() + 300;

    clickToolbarButton(mouseButton);

    state.measureMode = false;
    state.hasStartPoint = false;

    window.setTimeout(function () {
      state.suppressNextContextMenu = false;
    }, 50);
  }

  function swallowEvent(event) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
  }

  function findMeasureButtonFromEvent(event) {
    return findToolbarButtonFromEvent(event, MEASURE_BUTTON_SELECTORS);
  }

  function findMouseButtonFromEvent(event) {
    return findToolbarButtonFromEvent(event, MOUSE_BUTTON_SELECTORS);
  }

  function findToolbarButtonFromEvent(event, selectors) {
    if (!(event.target instanceof Element)) {
      return null;
    }

    return event.target.closest(selectors.join(", "));
  }

  function findMeasureButton() {
    if (state.lastMeasureButton && document.contains(state.lastMeasureButton)) {
      return state.lastMeasureButton;
    }

    const button = document.querySelector(MEASURE_BUTTON_SELECTORS.join(", "));
    if (button) {
      rememberMeasureButton(button);
    }
    return button;
  }

  function findMouseButton() {
    if (state.lastMouseButton && document.contains(state.lastMouseButton)) {
      return state.lastMouseButton;
    }

    const button = document.querySelector(MOUSE_BUTTON_SELECTORS.join(", "));
    if (button) {
      rememberMouseButton(button);
    }
    return button;
  }

  function rememberMeasureButton(button) {
    state.lastMeasureButton = button;
  }

  function rememberMouseButton(button) {
    state.lastMouseButton = button;
  }

  function clickToolbarButton(button) {
    button.focus({ preventScroll: true });
    button.click();
  }

  function keepMeasureModeArmed() {
    window.setTimeout(function () {
      const measureButton = findMeasureButton();
      const mouseButton = findMouseButton();
      if (!measureButton || !mouseButton) {
        state.measureMode = false;
        state.hasStartPoint = false;
      }
    }, 150);
  }
})();