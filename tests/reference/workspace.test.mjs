import assert from 'node:assert/strict';
import {drawingPath, savedMessage} from '../../workspace.mjs';
assert.equal(drawingPath('Signal.svg', '/Untitled.svg'), '/Signal.svg');
assert.equal(drawingPath('Output.png', '/Pictures/A.svg'), '/Pictures/Output.png');
for (const target of ['/Other/B.svg', '../B.svg', 'sub/B.svg', '', 'sub\\B.svg'])
  assert.equal(drawingPath(target, '/Pictures/A.svg'), target);
for (const exporting of [false, true]) {
  const temp = savedMessage('/Signal.svg', 'temporary', exporting);
  assert.match(temp, /temporary files.*Download a copy/);
  assert.doesNotMatch(temp, /sync|server/);
  assert.match(savedMessage('/Signal.svg', 'mirror', exporting), /syncing/);
}
