import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
test('unapproved refresh fails without creating artifacts', () => {
 const cwd = mkdtempSync(join(tmpdir(), 'catalog-hold-'))
 try {
  const script = fileURLToPath(new URL('./sync-catalog.mjs', import.meta.url))
  const result = spawnSync(process.execPath, [script, cwd], {cwd, encoding:'utf8'})
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Catalog export HOLD/)
  assert.deepEqual(readdirSync(cwd), [])
 } finally { rmSync(cwd, {recursive:true, force:true}) }
})
