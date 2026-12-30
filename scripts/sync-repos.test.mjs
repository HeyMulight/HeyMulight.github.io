import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildProjects} from './sync-repos.mjs';

const repo = name => ({name, html_url: 'https://github.com/HeyMulight/'+name, pushed_at:'2026-12-29', description:name});
const sample = {
  'road-lab': {accent: '#8ED8FF'},
  editor: {code:'ML-01', title:{zh:'剪辑台'}, featured:true},
  movie: {code:'ML-01', kind:{en:'Film'}}
};
test('partial metadata and repeated codes keep both languages and unique numbers', () => {
  const rows = buildProjects({overrides:sample}, [...Object.keys(sample),'new-repo'].map(repo));
  assert.equal(rows.length,4);
  assert.equal(rows[0].title.zh,'Road Lab');
  assert.equal(rows[0].desc.en,'road-lab');
  assert.equal(rows[1].code,'ML-01');
  assert.equal(new Set(rows.map(p=>p.code)).size,rows.length);
  for (const p of rows) for (const field of ['title','desc','kind']) {
    assert.ok(p[field].zh && p[field].en);
  }
});
test('missing featured data cannot replace the existing catalogue', () => {
  assert.throws(()=>buildProjects({overrides:sample},[]), /Keeping the previous/);
});
test('private and hidden repositories are not listed', () => {
  const rows=buildProjects({overrides:sample}, [repo('editor'), {...repo('road-lab'),private:true}, {...repo('movie'),topics:['hide']}]);
  assert.deepEqual(rows.map(p=>p.id),['editor']);
});
