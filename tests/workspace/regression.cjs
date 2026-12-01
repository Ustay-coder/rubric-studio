'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const C=require('../../skills/rubric-studio/assets/workspace/core.js');
const root=path.resolve(__dirname,'../..');
const folders=['examples/interview','examples/new-business',...fs.readdirSync(path.join(root,'examples/interview/variants')).map(x=>'examples/interview/variants/'+x)];
let rows=[],cases=0,semantic=0;
for(const folder of folders){
 const r=C.parse(fs.readFileSync(path.join(root,folder,'rubric.json'),'utf8')),s=C.parse(fs.readFileSync(path.join(root,folder,'tests.json'),'utf8'));
 cases+=s.cases.length;
 for(const run of s.runs){if(run.verdict==='observation_only'){semantic++;continue;}
 for(const ob of run.observations){if(!ob.result)continue;
 const rubric=ob.rubric_snapshot||ob.intentional_invalid_spec_snapshot||r;
 const got=C.compute(rubric,ob.input),old=ob.result;
 const keys=['run_status','score','score_status','coverage','recommendation','unresolved','blocked_scopes','gate_results'];
 let differences=[];
 for(const k of keys)if(!C.equal(got[k],old[k]))differences.push({field:k,expected:old[k],actual:got[k]});
 if(!C.equal(got.reasons,old.reasons))differences.push({field:'reasons',expected:old.reasons,actual:got.reasons});
 if(got.run_status==='computed'&&!C.equal(got.criterion_results,old.criterion_results))differences.push({field:'criterion_results',expected:old.criterion_results,actual:got.criterion_results});
 rows.push({suite:folder,case:run.case_id,fixture:ob.fixture_id||ob.variant_id||null,matched:differences.length===0,differences,errors:got.errors});
 }}
}
const result={tool:'Node.js '+process.version,core_version:C.VERSION,case_definitions:cases,ai_exploratory_not_rerun:semantic,computed_snapshots:rows.length,matched:rows.filter(x=>x.matched).length,failures:rows.filter(x=>!x.matched),limit:'Comparison against historical provisional observations, not human-approved oracles or real-world validity.'};
if(process.argv[2])fs.writeFileSync(process.argv[2],C.stringify(result,true)+'\n');
console.log(C.stringify({...result,failures:result.failures.slice(0,5)},true));
if(result.failures.length)process.exitCode=1;
