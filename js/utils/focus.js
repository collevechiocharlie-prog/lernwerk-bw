export function preserveFocus(container, renderFn, preferredSelector = null) {
  if (!container) {
    renderFn();
    return;
  }

  const active = document.activeElement;
  let capturedSelector = null;

  if (active && container.contains(active)) {
    if (active.id && typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
      capturedSelector = `#${CSS.escape(active.id)}`;
    } else if (active.dataset?.checkKey && typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
      capturedSelector = `[data-check-key="${CSS.escape(active.dataset.checkKey)}"]`;
    } else if (active.id) {
      capturedSelector = `#${active.id}`;
    }
  }

  renderFn();

  const tryFocus = (selector) => {
    if (!selector) return false;
    try {
      const target = container.querySelector(selector);
      if (target && !target.disabled && typeof target.focus === 'function') {
        target.focus({ preventScroll: true });
        return true;
      }
    } catch {
      // Ignore invalid selectors
    }
    return false;
  };

  if (preferredSelector && tryFocus(preferredSelector)) {
    return;
  }
  if (capturedSelector) {
    tryFocus(capturedSelector);
  }
}
