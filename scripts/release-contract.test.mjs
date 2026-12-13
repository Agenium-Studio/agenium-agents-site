import test from 'node:test'
import assert from 'node:assert/strict'
import {host,expected,normalizeRelease} from './release-contract.mjs'
const fixture=()=>{const version='0.3.3',tag='desktop-v'+version+'-preview',hash='a'.repeat(64),base='https://github.com/'+host+'/releases/download/'+tag+'/'
 const assets=Object.entries(expected).flatMap(([target,exts])=>exts.map(ext=>({target,name:'agenium-agents-'+version+'-'+target+ext,sha256:hash,size:10,signing:target.startsWith('mac-')?'adhoc':'unsigned'})))
 const m={schema:1,product:'agenium-agents-desktop',version,tag,channel:'preview',sourceCommit:'b'.repeat(40),nativeSmokeTest:true,notarized:false,updaterEnabled:false,assets}
 const r={draft:false,prerelease:true,tag_name:tag,published_at:'2026-12-13T00:00:00Z',assets:[...assets.map(a=>({name:a.name,size:a.size,digest:'sha256:'+hash,state:'uploaded',browser_download_url:base+a.name})),...['SHA256SUMS.txt','release-manifest.json'].map(name=>({name,state:'uploaded',browser_download_url:base+name}))]}
 return {m,r}}
test('accepts all eight verified files',()=>{let {m,r}=fixture();assert.equal(normalizeRelease(m,r).assets.length,8)})
test('rejects draft and missing native evidence',()=>{let {m,r}=fixture();r.draft=true;assert.throws(()=>normalizeRelease(m,r));r.draft=false;m.nativeSmokeTest=false;assert.throws(()=>normalizeRelease(m,r))})
test('rejects missing file or digest',()=>{let {m,r}=fixture();r.assets[0].digest='sha256:'+'c'.repeat(64);assert.throws(()=>normalizeRelease(m,r));r.assets.pop();assert.throws(()=>normalizeRelease(m,r))})
test('rejects foreign links',()=>{let {m,r}=fixture();r.assets[0].browser_download_url='https://example.com/a';assert.throws(()=>normalizeRelease(m,r))})
test('rejects wrong channel',()=>{let {m,r}=fixture();m.channel='stable';assert.throws(()=>normalizeRelease(m,r))})
