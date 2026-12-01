'use strict';
const fs=require('node:fs'),path=require('node:path'),C=require('../skills/rubric-studio/assets/workspace/core.js');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'examples/household-travel'),r=C.parse(fs.readFileSync(path.join(dir,'rubric.json'),'utf8')),s=C.parse(fs.readFileSync(path.join(dir,'tests.json'),'utf8'));
if(s.runs.length)throw Error('Travel run already recorded; preserve it and write a new run explicitly.');
for(const c of s.cases){let f=s.fixtures.find(x=>x.case_id===c.fixture_ids[0]),out=C.compute(r,f),comparisons=c.expected.assertions.map(a=>({target:a.target,expected:a.value,actual:C.pointerGet(out,a.target),matches_proposed_expectation:C.equal(C.pointerGet(out,a.target),a.value)}));if(comparisons.some(x=>!x.matches_proposed_expectation))throw Error('Travel expectation mismatch: '+c.id);
s.runs.push({id:'v04_'+c.id,case_id:c.id,execution_status:'completed',verdict:'provisional_observation',performed_at:new Date().toISOString(),method:{tool:'Node.js '+process.version,executor_version:C.VERSION,model:null,prompt:null,settings:{exact_decimal:true,comparison_to_pending_oracle:true}},inputs:[r.metadata.id+'@'+r.metadata.version,f.case_id],observations:[{fixture_id:f.case_id,input:C.clone(f),result:out},{expectation_comparison:comparisons}],limitations:['Proposed oracle remains pending. Same authoring agent; no empirical validation or actual accommodation assessment.'],errors:[]});
}
fs.writeFileSync(path.join(dir,'tests.json'),C.stringify(s,true)+'\n');
let md='# 여행 숙소 기준 — 가상 시험 기록\n\n고정한 4개 합성 사례를 공통 JavaScript 계산부로 실행했다. 제안 기대값과 4개 모두 일치하지만 인간 승인 전 잠정 관측이다. 실제 숙소 평가·예약·타당성 입증이 아니다.\n\n| 가상 사례 | 총점 | 관측 | 상태 |\n|---|---:|---|---|\n';
for(const run of s.runs){let out=run.observations[0].result;md+='| '+run.case_id+' | '+out.score+' | '+out.recommendation+' | provisional_observation |\n';}
md+='\n기대값은 실행 전에 제안했다. 원래 run_plan은 미실행 계획으로 남기고 실제 관측은 runs에 추가했다. 도구와 시각·입력·trace는 tests.json에서 확인한다.\n';
fs.writeFileSync(path.join(dir,'simulation-report.md'),md);
fs.writeFileSync(path.join(dir,'rubric.md'),'# 네 친구의 여행 숙소 선택 기준\n\n초안 0.1.0 · 인간 승인 대기 · 합성 설계용\n\n| 항목 | 배점 |\n|---|---:|\n| 가격의 적절성 | 45 |\n| 이동의 편리함 | 25 |\n| 공간과 분위기 | 30 |\n\n총점 75 이상과 위치 효용 50 이상을 함께 요구한다. 성인 네 명 숙박·예산 이내·차량 한 대 주차는 필수 조건의 설계 제안이다. 미확인·상충은 보류하고 낮은 관찰과 구별한다. 앵커·증거·관찰 절차·맥락·산식은 rubric.json에 동일하게 담겼다. 전부 사용자 합의와 재검토 전의 예시이며 실제 숙소 선택에 대한 권고가 아니다.\n');
console.log(C.stringify({cases:s.cases.length,completed:s.runs.length,provisional:s.runs.length,approved_passes:0},true));
