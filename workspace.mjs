// Resolve a bare name beside the current document. The workspace still
// validates the full path, allowed suffix and any existing destination.
export function drawingPath(target, current) {
  if (!target || target.includes('/') || target.includes('\\')) return target;
  return current.slice(0, current.lastIndexOf('/') + 1) + target;
}

export function savedMessage(path, storage, exporting = false) {
  if (storage === 'temporary') {
    const action = exporting ? 'Export saved' : 'Saved';
    return action + ' to ' + path + ' in temporary files. Download a copy from Files before leaving.';
  }
  return exporting
    ? 'Export saved on this device; syncing with the server: ' + path + '.'
    : 'Saved on this device to ' + path + '; syncing with server…';
}
