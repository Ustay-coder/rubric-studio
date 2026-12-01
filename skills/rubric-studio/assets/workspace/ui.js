/* Rubric Studio workspace UI — offline, no model calls, MIT. */
(function(){
'use strict';
const C=window.RubricStudioCore,$=id=>document.getElementById(id),h=(tag,text,cls)=>{let x=document.createElement(tag);if(text!==undefined&&text!==null)x.textContent=String(text);if(cls)x.className=cls;return x;};
let w,archive,tab='overview',selected=0,persistEnabled=false,lastStored=null,storageKey='',saveTimer=null,restoreCandidate=null,paused=false;
const openDetails=new Set();
const labels={metadata:'기본 정보',id:'고정 식별자',version:'기준 버전',title:'제목',owner:'작성 담당',status:'상태',sources:'출처',locator:'자료 위치',note:'메모',objective:'목적',goal:'이 기준의 목적',intended_use:'사용할 상황',prohibited_uses:'사용하지 않을 상황',success_definition:'잘 설계되었다고 볼 조건',subject:'대상과 범위',type:'유형',unit:'비교 단위',context:'적용 상황',constructs:'측정하려는 개념',name:'이름',definition:'무엇을 의미하나요',rationale:'이렇게 정한 이유',source_refs:'관련 출처',measurement_target:'측정 대상',interpretation_limit:'해석할 때의 한계',criteria:'평가 항목',construct_id:'연결할 개념',evidence:'필요한 증거',description:'설명',sufficient_when:'충분하다고 볼 조건',verification:'확인 방법',evidence_context:'증거의 범위',coverage_id:'대상 범위 이름',period_id:'관찰 기간 이름',unit_id:'단위 이름',observation_protocol:'확인 절차',prompt:'질문 또는 자료 요청',neutral_probe:'추가 확인 질문',minimum_record:'남겨야 할 기록',level_assignment_rule:'수준을 선택하는 규칙',assessment:'판단 방법',method:'방식',instructions:'판단할 때의 안내',applicability:'적용 범위',rule:'언제 적용하나요',allow_not_applicable:'적용 제외 허용',scale:'채점 수준',levels:'수준별 설명',rank:'수준 순서',label:'수준 이름',anchor:'이 수준에 해당하는 모습',utility:'이 수준의 효용 (0–100)',weight:'배점',missing_policy:'정보가 부족할 때',unknown:'정보 없음',conflicting:'자료 상충',not_applicable:'적용 제외',constraints:'필수 조건',expected:'충족하려면 필요한 값',scope:'영향을 받는 범위',aggregation:'결과를 합치는 방법',weight_total:'전체 배점',na_policy:'적용 제외 계산 방식',min_coverage:'최소 근거 비율 (0–1)',display_decimals:'표시할 소수 자릿수',decision:'최소 기준과 판단 규칙',mode:'결과의 용도',compensation_policy:'항목 간 보상 정책',compensation_rationale:'보상 정책의 이유',thresholds:'반드시 넘겨야 할 최소 기준',target:'최소 기준 대상',operator:'비교 방식',value:'기준값',combine:'조건 결합',on_pass:'조건 충족 시',on_fail:'미달 시',final_authority:'최종 판단 주체',governance:'승인과 이력',approval_required:'인간 승인 필요',freeze_before_evaluation:'사용 전 기준 고정',approval:'승인 기록',by:'승인자',at:'시각',change_log:'변경 이력',author:'변경 주체',summary:'요약',tests:'연결된 시험',suite_id:'시험 묶음 이름',suite_version:'시험 묶음 버전',assumptions:'설계 가정',open_questions:'아직 결정하지 않은 사항',evaluation_context:'적용 단계와 기준일',stage_id:'적용 단계 이름',cutoff_at:'자료 기준일',applicability_frozen_at:'적용 제외 결정 마감',allowed_uses:'허용하는 사용',prohibited_transfers:'확대 적용하지 않을 범위',spec_version:'데이터 형식',extensions:'추가 메모',case_id:'가상 사례 이름',synthetic:'가상 자료 표시',rubric_id:'기준 식별자',rubric_version:'기준 버전',request_stage_id:'시험할 단계',evidence_records:'가상 증거 기록',requirement_refs:'연결할 증거 요건',version_id:'자료 버전 이름',effective_at:'자료의 유효 시각',supersedes:'대체하는 과거 자료',gates:'필수 조건의 가상 입력',level_id:'가정할 수준',evidence_refs:'연결할 가상 기록',assessment_basis:'수준 판단의 가상 전제',reason_code:'판단 근거 유형',opportunity_status:'관찰 기회',probe_status:'후속 확인',record_status:'기록 상태',anchor_refs:'연결할 수준',observation_kind:'관찰한 근거 종류',applicability_basis:'적용 제외 사전 근거',determined_at:'결정 시각',authority:'근거 확인 상태',decided_by:'결정 주체',decision_ref:'결정 근거 위치'};
const options={weighted_sum:'배점을 합쳐 보기',dimensions:'항목별로 보기',human_review:'사람이 근거를 검토',capability:'정해진 조건에서의 수행',evidence_support:'현재 자료가 지지하는 근거',readiness:'현재 준비 상태',outcome:'이미 발생한 결과',needs_review:'추가 확인',exclude:'사전 근거 확인 후 제외',renormalize:'적법한 제외만 재정규화',hard_gate:'필수 조건',synthetic_case:'가상 사례의 요건',synthetic_session:'관찰·진행 절차',total_only:'총점만 사용',guarded_total:'총점과 핵심 항목 최소 기준',advisory:'설계 검토용 신호',recommend:'설정 조건 충족',not_recommended:'설정 기준 미달',blocked:'필수 조건 미충족',all:'모두 충족해야 함',human:'사람',gte:'이상 (같으면 충족)',observed:'수준을 가정함',unknown:'정보 없음',conflicting:'자료 상충',not_applicable:'적용 제외',active:'이 기준일에 사용하는 자료',superseded:'다른 자료로 대체됨',unresolved:'확인되지 않음',level_supported:'수준을 뒷받침하는 기록',partial_performance:'일부 수행·준비만 확인',insufficient_observation:'관찰·기록 부족',unresolved_interpretation:'해석이 갈림',conflicting_evidence:'자료가 상충함',provided:'제공됨',not_provided:'제공되지 않음',not_needed:'추가 확인 불필요',complete:'기록 완전',incomplete:'기록 불완전',missing:'기록 없음',demonstrated_performance:'수행 근거',verified_support:'현재 지지 근거',verified_readiness:'준비 활동 근거',verified_nonexecution:'활동을 하지 않았다는 기록',verified_outcome:'발생한 결과 근거',unavailable:'확인할 근거 없음',human_confirmed:'인간의 확인 기록 있음',synthetic_fixture:'가상 시험을 위해 정한 전제',unconfirmed:'사전 결정 미확인',draft:'초안',pending:'검토 대기',approved:'승인 기록 있음',frozen:'고정된 원본',true:'예',false:'아니오'};
const reasonText={evidence_unknown:'항목의 증거가 아직 없습니다.',interpretation_unresolved:'기록의 해석을 더 확인해야 합니다.',evidence_conflicting:'상충하는 자료를 정리해야 합니다.',evidence_not_applicable:'적용 제외의 처리 방법을 확인하세요.',case_gate_failed:'가상 사례의 필수 조건이 충족되지 않았습니다.',session_gate_failed:'관찰 절차를 다시 확인해야 합니다.',gate_unknown:'필수 조건의 정보가 없습니다.',gate_conflicting:'필수 조건의 자료가 상충합니다.',gate_not_applicable:'필수 조건은 적용 제외로 면제되지 않습니다.',no_observed_criteria:'계산할 관찰 항목이 없습니다.',coverage_below_minimum:'정해 둔 최소 근거 비율에 못 미칩니다.',threshold_target_unresolved:'최소 기준과 비교할 값을 확인해야 합니다.',threshold_not_met:'설정한 최소 기준에 못 미칩니다.',all_requirements_met:'이 가상 입력은 설정한 조건을 충족합니다.',invalid_spec:'평가기준의 필수 정보나 연결을 수정하세요.',invalid_input:'가상 입력의 정보와 연결을 수정하세요.',stage_out_of_scope:'현재 기준을 적용할 단계와 다릅니다.',evidence_context_mismatch:'자료의 범위·기간·단위가 다릅니다.',evidence_superseded:'대체된 과거 자료를 참조했습니다.',evidence_context_unresolved:'자료가 유효한지 확인해야 합니다.',evidence_after_cutoff:'자료 기준일 이후의 기록입니다.',applicability_unconfirmed:'적용 제외를 사전에 정한 근거가 없습니다.',applicability_stage_mismatch:'적용 제외를 결정한 단계가 다릅니다.',applicability_late:'적용 제외 결정이 마감 이후입니다.'};
const dimNames={validity:'목적 적합성',completeness:'빠진 요소',clarity:'명확성',verifiability:'근거 확인 가능성',reliability:'판단의 일관성',discrimination:'수준 구분',fairness:'공정성 검토',robustness:'변화에 대한 안정성'};
function button(text,fn,cls='button quiet small'){let b=h('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
function notify(text){$('notice').textContent=text;$('notice').hidden=!text;}
function jsonText(v){return typeof v==='string'?v:C.stringify(v,true);}
function fieldLabel(path){let part=path.split('/').filter(x=>x&&!/^\d+$/.test(x)).pop();return labels[part]||part||'내용';}
function nicePath(path){return path.split('/').filter(x=>x&&!/^\d+$/.test(x)).map(x=>labels[x]||w.current.rubric.criteria.find(c=>c.id===x)?.name||x).join(' / ');}
function detail(title,path){let d=h('details'),s=h('summary',title);d.append(s);d.open=openDetails.has(path);d.addEventListener('toggle',()=>{if(d.open)openDetails.add(path);else openDetails.delete(path);});return d;}
function confirmAction(title,text,fn){let dialog=$('confirm-dialog');$('confirm-title').textContent=title;$('confirm-description').textContent=text;$('confirm-ok').onclick=()=>{dialog.close();fn();};$('confirm-cancel').onclick=()=>{dialog.close();renderContent();};dialog.showModal();}
function rootFor(rubricEdit){return rubricEdit?w.current.rubric:w.current.suite;}
function commit(path,value,rubricEdit=true){if(rubricEdit&&path==='/aggregation/method'&&value!==w.current.rubric.aggregation.method){switchMethod(value);return;}try{C.edit(w,path,value,rubricEdit);changed();}catch(e){notify(e.message);}}
function switchMethod(method){
 confirmAction('결과를 합치는 방식을 바꿀까요?',method==='dimensions'?'각 항목의 배점과 총점 최소 기준을 제거합니다. 항목별 최소 기준이 없으면 직접 추가해야 합니다. 원본은 보존됩니다.':'배점을 0으로 두고 총점 최소 기준을 미입력으로 추가합니다. 직접 값을 채워야 계산할 수 있습니다. 원본은 보존됩니다.',()=>{
  const r=w.current.rubric,before={aggregation:C.clone(r.aggregation),criteria:C.clone(r.criteria),decision:C.clone(r.decision)};C.startDraft(w);
  if(method==='dimensions'){r.aggregation={method:'dimensions',display_decimals:r.aggregation.display_decimals};r.criteria.forEach(c=>delete c.weight);r.decision.compensation_policy='dimensions';r.decision.thresholds=r.decision.thresholds.filter(t=>t.target!=='total');}
  else{r.aggregation={method:'weighted_sum',weight_total:100,na_policy:'renormalize',min_coverage:1,display_decimals:r.aggregation.display_decimals};r.criteria.forEach(c=>c.weight=0);r.decision.compensation_policy=r.decision.thresholds.length?'guarded_total':'total_only';r.decision.thresholds.unshift({id:C.uniqueId('total_min',r.decision.thresholds.map(t=>t.id)),target:'total',operator:'gte',value:null});}
  for(const key of ['aggregation','criteria','decision'])C.recordChange(w,'/'+key,before[key],r[key]);changed(true);
 });
}
function changed(full=false){scheduleSave();renderHeader();renderLive();if(full)renderContent();}
function availableRefs(path){
 let r=w.current.rubric,parts=path.split('/'),key=parts[parts.length-2];
 if(key==='source_refs')return r.metadata.sources.map(s=>[s.id,s.locator]);
 if(key==='requirement_refs')return [...r.criteria,...r.constraints].flatMap(c=>c.evidence.map(e=>[e.id,e.description||e.id]));
 let fi=path.match(/^\/fixtures\/(\d+)/),f=fi?w.current.suite?.fixtures[Number(fi[1])]:null;
 if((key==='evidence_refs'||key==='supersedes')&&f)return f.evidence_records.map(e=>[e.id,e.summary||e.id]);
 if(path.endsWith('/construct_id'))return r.constructs.map(c=>[c.id,c.name]);
 if(path.endsWith('/target'))return [['total','전체 점수'],...r.criteria.map(c=>[c.id,c.name])];
 let ci=path.match(/\/criteria\/([^/]+)\//),criterion=ci&&r.criteria.find(c=>c.id===ci[1]);
 if((path.endsWith('/level_id')||key==='anchor_refs')&&criterion)return criterion.scale.levels.map(l=>[l.id,l.label+' ('+l.utility+')']);
 return null;
}
function isReadOnly(path,rubricEdit){return rubricEdit&&(/^\/metadata\/(id|version|status)$/.test(path)||/^\/governance(\/|$)/.test(path)||/^\/tests(\/|$)/.test(path)||path==='/spec_version'||/\/id$/.test(path)||/\/rank$/.test(path))||!rubricEdit&&/^\/fixtures\/\d+\/(rubric_id|rubric_version|synthetic|case_id)$/.test(path);}
function makeDefault(s,key='new'){
 if(s.type==='nullable')return null;if(s.type==='enum')return s.values[0];if(s.type==='boolean')return false;if(s.type==='number')return new C.Decimal(s.min??0);
 if(s.type==='string')return '';if(s.type==='id')return C.uniqueId(key.replace(/[^a-z0-9_]/g,'_').slice(0,30)||'new',allIds());if(s.type==='version')return '0.1.0';
 if(s.type==='array')return [];
 if(s.type==='object'){let o={};for(let[k,ss]of Object.entries(s.fields))o[k]=makeDefault(ss,k==='id'?key:k);return o;}
 return {};
}
function allIds(){let out=[];function walk(v){if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object'){if(typeof v.id==='string')out.push(v.id);Object.values(v).forEach(walk);}}walk(w.current.rubric);return out;}
function addArray(path,schema,rubricEdit=true){
 try{
   if(rubricEdit)C.startDraft(w);let arr=C.pointerGet(rootFor(rubricEdit),path),before=C.clone(arr),key=path.split('/').pop(),v=makeDefault(schema.item,key.replace(/s$/,''));
   if(key==='criteria'){
     v.name='새 항목';v.construct_id=w.current.rubric.constructs[0]?.id||'';v.scale.levels=[{id:'low',rank:0,label:'낮은 수준',anchor:'',utility:0},{id:'high',rank:1,label:'높은 수준',anchor:'',utility:100}];
     if(w.current.rubric.aggregation.method==='weighted_sum')v.weight=new C.Decimal(10);
     v.applicability.allow_not_applicable=false;v.missing_policy.not_applicable='needs_review';
     if(w.current.suite)for(let f of w.current.suite.fixtures)f.criteria[v.id]=C.unknownObservation();
   }
   if(key==='constraints'&&w.current.suite)for(let f of w.current.suite.fixtures)f.gates[v.id]={status:'unknown',value:null,evidence_refs:[],rationale:'새 필수 조건의 가상 입력 미작성'};
   if(key==='levels')v.rank=arr.length;
   arr.push(v);C.recordChange(w,path,before,arr,rubricEdit);openDetails.add(path+'/'+(arr.length-1));changed(true);
 }catch(e){notify(e.message);}
}
function removeArray(path,index,rubricEdit=true){
 let arr=C.pointerGet(rootFor(rubricEdit),path),v=arr[index];
 confirmAction('이 항목을 삭제할까요?','연결된 최소 기준·증거 참조는 수정이 필요할 수 있습니다. 평가 항목을 지우면 해당 항목의 가상 입력도 함께 삭제합니다. 원본과 과거 기록은 보존됩니다.',()=>{
   try{if(rubricEdit)C.startDraft(w);let before=C.clone(arr);arr.splice(index,1);if(path.endsWith('/levels'))arr.forEach((l,k)=>l.rank=k);
   if(path==='/criteria'&&w.current.suite)for(let f of w.current.suite.fixtures)delete f.criteria[v.id];
   if(path==='/constraints'&&w.current.suite)for(let f of w.current.suite.fixtures)delete f.gates[v.id];
   C.recordChange(w,path,before,arr,rubricEdit);changed(true);}catch(e){notify(e.message);}
 });
}
function field(value,s,path,rubricEdit=true,customLabel=null){
 const wrap=h('div',null,'field'),key=path.split('/').pop(),label=h('label',customLabel||labels[key]||key),domId='field-'+(rubricEdit?'r':'s')+path.replace(/[^a-zA-Z0-9_-]/g,'-');label.htmlFor=domId;
 if(s.type==='nullable'){
   if(value===null){
     wrap.append(label,h('div','미확인 값','null-note'));
     wrap.append(button('값 입력',()=>{commit(path,makeDefault(s.inner,key),rubricEdit);renderContent();}));return wrap;
   }
   let f=field(value,s.inner,path,rubricEdit,customLabel);f.append(button('미확인으로 두기',()=>{commit(path,null,rubricEdit);renderContent();}));return f;
 }
 if(s.type==='object'){
   wrap.append(h('h4',customLabel||labels[key]||key));let inside=h('div',null,'object-fields');
   for(let[k,ss]of Object.entries(s.fields)){if(!Object.hasOwn(value||{},k)){inside.append(h('p',(labels[k]||k)+' 입력 필요','null-note'));inside.append(button('항목 추가',()=>{if(rubricEdit)C.startDraft(w);let obj=C.pointerGet(rootFor(rubricEdit),path);obj[k]=makeDefault(ss,k);C.recordChange(w,path+'/'+k,null,obj[k],rubricEdit);changed(true);}));}else inside.append(field(value[k],ss,path+'/'+k,rubricEdit));}
   for(let[k,ss]of Object.entries(s.optional||{})){if(Object.hasOwn(value||{},k))inside.append(field(value[k],ss,path+'/'+k,rubricEdit));else if(k==='weight'&&w.current.rubric.aggregation.method==='weighted_sum')inside.append(button('배점 입력',()=>{C.startDraft(w);let obj=C.pointerGet(rootFor(rubricEdit),path);obj[k]=new C.Decimal(10);C.recordChange(w,path+'/'+k,null,obj[k]);changed(true);}));}
   wrap.append(inside);return wrap;
 }
 if(s.type==='array'){
   wrap.append(h('h4',customLabel||labels[key]||key));let arr=Array.isArray(value)?value:[];
   arr.forEach((v,index)=>{let item=h('div',null,'array-item'),head=h('div',null,'array-head');head.append(h('span',v?.name||v?.label||v?.id||((labels[key]||key)+' '+(index+1))));if(!isReadOnly(path,rubricEdit)){head.append(button('삭제',()=>removeArray(path,index,rubricEdit),'button quiet small danger'));}item.append(head,field(v,s.item,path+'/'+index,rubricEdit,labels[key]||'내용'));wrap.append(item);});
   if(!isReadOnly(path,rubricEdit))wrap.append(button((labels[key]||'항목')+' 추가',()=>addArray(path,s,rubricEdit)));return wrap;
 }
 if(s.type==='map'||s.type==='objectAny'){
   wrap.append(h('h4',customLabel||labels[key]||key));if(s.type==='map')for(let[k,v]of Object.entries(value||{})){let d=detail(w.current.rubric.criteria.find(c=>c.id===k)?.name||k,path+'/'+k);d.append(field(v,s.item,path+'/'+k,rubricEdit,k));wrap.append(d);}else{for(let[k,v]of Object.entries(value||{})){let ss=typeof v==='string'?{type:'string'}:typeof v==='boolean'?{type:'boolean'}:C.R&&v!==null&&C.Decimal&&v instanceof C.Decimal?{type:'number'}:{type:'any'};if(ss.type!=='any')wrap.append(field(v,ss,path+'/'+k,rubricEdit,k));else wrap.append(h('pre',jsonText(v)));}if(!Object.keys(value||{}).length)wrap.append(h('p','추가 메모 없음','null-note'));}return wrap;
 }
 wrap.append(label);let input,refs=availableRefs(path);
 if(s.type==='enum'||s.type==='boolean'||refs){
   input=h('select');let entries=refs||s.type==='boolean'?refs||[[true,'예'],[false,'아니오']]:s.values.map(v=>[v,options[v]||String(v)]);
   if(refs&&!entries.some(([id])=>id===value))entries=[['','선택하세요'],...entries];
   for(let [v,name]of entries){let opt=h('option',name);opt.value=String(v);input.append(opt);}input.value=String(value??'');input.disabled=isReadOnly(path,rubricEdit);
   input.addEventListener('change',()=>{let val=s.type==='boolean'?input.value==='true':s.type==='enum'&&typeof s.values[0]==='boolean'?input.value==='true':input.value;commit(path,val,rubricEdit);});
 }else if(s.type==='any'){
   wrap.append(h('pre',jsonText(value)));return wrap;
 }else{
   const long=typeof value==='string'&&(value.length>65||/definition|rationale|anchor|instructions|interpretation_limit|prompt|probe|record|rule|summary|goal|intended_use|success_definition/.test(key));
   input=h(long?'textarea':'input');if(!long)input.type='text';input.value=value==null?'':String(value);input.readOnly=isReadOnly(path,rubricEdit);
   if(s.type==='number')input.inputMode='decimal';
   input.addEventListener('change',()=>{let val=input.value;if(s.type==='number'){try{val=val.trim()?new C.Decimal(val.trim()):null;}catch(e){input.setAttribute('aria-invalid','true');}}commit(path,val,rubricEdit);});
 }
 input.id=domId;input.dataset.path=path;wrap.append(input);if(isReadOnly(path,rubricEdit))wrap.append(h('small','현재 버전과 원본 기록을 보존하는 관리 정보입니다.'));return wrap;
}
function errorsBlock(parent,fixture=null){
 let errors=C.validateRubric(w.current.rubric);if(!errors.length&&fixture)errors=C.validateInput(w.current.rubric,fixture);if(!errors.length)return;
 let box=h('div',null,'error-list');box.append(h('strong','계산 전에 확인할 사항 '+errors.length+'개'));let ul=h('ul');for(let e of errors.slice(0,8))ul.append(h('li',nicePath(e.path)+': '+e.message));box.append(ul);if(errors.length>8)box.append(h('p','상세 설정에서 나머지 항목도 확인하세요.'));parent.append(box);
}
function title(parent,name,lead){parent.append(h('h2',name),h('p',lead,'lead'));}
function caseLabel(f,j){return w.presentation.case_labels?.[f.case_id]||w.current.suite?.cases?.find(c=>c.fixture_ids.includes(f.case_id))?.purpose?.slice(0,42)||('가상 사례 '+(j+1));}
function renderHeader(){
 let r=w.current.rubric;$('document-title').textContent=r.metadata?.title||'평가기준 초안';$('document-goal').textContent=r.objective?.goal||'이 기준을 만들 목적을 작성하세요.';$('context-line').textContent=(r.subject?.type||'평가기준')+' / '+({before_booking:'예약 전 기준 설계',structured_interview:'구조화 면접 기준',pilot_8_week:'8주 파일럿 기준'}[r.evaluation_context?.stage_id]||'적용 범위는 상세 설정에서 확인');$('draft-status').textContent=options[r.metadata?.status]||'초안';$('draft-status').className='badge'+(r.metadata?.status==='draft'?' warn':'');$('version-status').textContent='버전 '+(r.metadata?.version||'미정');document.title=(r.metadata?.title||'기준 초안')+' · Rubric Studio';
}
function renderOverview(parent){
 let r=w.current.rubric;title(parent,'사용하기 전에, 기준부터 살펴보세요.','먼저 중요한 규칙과 빠진 정보를 확인하고, 가상 사례를 바꾸며 기준이 의도대로 작동하는지 확인하세요.');
 if(r.aggregation?.method==='weighted_sum'){
   let strip=h('div',null,'weight-strip'),key=h('div',null,'weight-key');for(let c of r.criteria){let seg=h('span');let width=Number(c.weight);seg.style.flex=Number.isFinite(width)&&width>0?String(width):'1';seg.title=c.name+' '+(c.weight??'?')+'%';strip.append(seg);key.append(h('span',c.name+' '+(c.weight??'?')+'%'));}parent.append(strip,key);
 }
 errorsBlock(parent);
 let sec=h('section',null,'rule-section');sec.append(h('h3','지금 결정할 사항'));
 let issues=w.analysis.issues||[];if(issues.length)for(let issue of issues.slice(0,4)){let row=h('div',null,'issue');row.append(h('strong',issue.title||'검토 사항'),h('p',issue.description||issue.impact||''));if(issue.proposal)row.append(h('p','제안: '+issue.proposal));sec.append(row);}
 else sec.append(h('p','현재 품질 진단이 없습니다. 기준을 작성하고 AI 재검토를 요청해 주세요.','check-note'));
 if(w.analysis.status==='stale')sec.prepend(h('p','기준이 바뀌었습니다. 아래 진단은 이전 버전에 대한 내용입니다.','form-note'));
 for(let q of r.open_questions||[])sec.append(h('div',q,'issue'));
 parent.append(sec);
 let criteria=h('section',null,'rule-section');criteria.append(h('div',null,'section-head'));criteria.firstChild.append(h('h3','현재 기준'),button('기준 편집',()=>navigate('editor')));
 for(let c of r.criteria){let row=h('div',null,'criterion-row'),head=h('div',null,'criterion-title');head.append(h('h3',c.name),h('span',r.aggregation.method==='weighted_sum'?(c.weight??'?')+'점':'항목별 보기','badge'));row.append(head,h('p',c.definition));let mins=r.decision?.thresholds?.filter(t=>t.target===c.id)||[];if(mins.length)row.append(h('small','최소 효용 '+mins.map(t=>String(t.value)).join(', ')+' 이상'));criteria.append(row);}
 parent.append(criteria);
}
function renderEditor(parent){
 title(parent,'기준 편집','항목과 설명, 증거와 규칙을 함께 수정하세요. 수정한 기준은 새 초안으로 남고 품질 진단에는 재검토가 필요합니다.');
 if(!w.current.rubric.criteria||!w.current.rubric.metadata||!w.current.rubric.aggregation||!w.current.rubric.decision){parent.append(field(w.current.rubric,C.schemas.Rubric,'',true,'초안의 필수 정보'));errorsBlock(parent);return;}
 let basics=detail('목적·단계·출처 설정','basic');for(let key of ['metadata','objective','subject','evaluation_context','constructs'])basics.append(field(w.current.rubric[key],C.schemas.Rubric.fields[key],'/'+key));parent.append(basics);
 let r=w.current.rubric,head=h('div',null,'section-head');head.append(h('h3','평가 항목'),button('항목 추가',()=>addArray('/criteria',C.schemas.Rubric.fields.criteria)));parent.append(head);
 r.criteria.forEach((c,j)=>{
   let d=detail(c.name+' · '+(r.aggregation.method==='weighted_sum'?(c.weight??'?')+'점':'항목별 결과'),'/criteria/'+j),inside=h('div'),grid=h('div',null,'field-grid');
   if(Object.keys(C.schemas.Criterion.fields).some(k=>!Object.hasOwn(c,k))){d.append(field(c,C.schemas.Criterion,'/criteria/'+j));parent.append(d);return;}
   for(let k of ['name','weight'])if(Object.hasOwn(c,k))grid.append(field(c[k],k==='weight'?{type:'number'}:C.schemas.Criterion.fields[k],'/criteria/'+j+'/'+k));
   inside.append(grid,field(c.definition,C.schemas.Criterion.fields.definition,'/criteria/'+j+'/definition'));
   let more=detail('수준·증거·상세 설정','/criteria/'+j+'/more');for(let[k,ss]of Object.entries(C.schemas.Criterion.fields))if(!['id','name','definition'].includes(k))more.append(field(c[k],ss,'/criteria/'+j+'/'+k));
   inside.append(more,button('항목 삭제',()=>removeArray('/criteria',j),'button quiet small danger'));d.append(inside);parent.append(d);
 });
 for(let key of ['constraints','aggregation','decision','assumptions','open_questions']){let d=detail(labels[key],'/'+key);d.append(field(r[key],C.schemas.Rubric.fields[key],'/'+key));parent.append(d);}
 let gov=detail('버전·승인·변경 기록','governance');gov.append(h('pre',C.stringify(r.governance,true)));parent.append(gov);errorsBlock(parent);
}
function renderQuality(parent){
 title(parent,'점검 사항','AI의 해석과 제안을 근거와 함께 검토하세요. 계산 결과만으로 타당성이나 공정성이 입증되지는 않습니다.');
 let stale=w.analysis.status==='stale'||w.analysis.rubric_fingerprint!==C.fingerprint(w.current.rubric);if(stale)parent.append(h('p','기준 수정 후 재검토가 필요합니다. 아래 내용은 원래 분석 시점의 기록입니다.','form-note'));
 parent.append(button('AI 재검토 준비',()=>{showExport();notify('작업 파일을 저장하고 재검토 요청문과 함께 현재 AI 대화에 전달하세요.');}));
 let filter=h('select');filter.setAttribute('aria-label','점검 상태 필터');for(let[v,l]of[['all','모든 차원'],['not_reviewed','미검토·실증 자료 부족'],['issues','발견한 문제']]){let o=h('option',l);o.value=v;filter.append(o);}parent.append(filter);
 let area=h('div');parent.append(area);
 function draw(){area.replaceChildren();for(let id of C.DIMENSIONS){let item=(w.analysis.dimensions||[]).find(x=>x.id===id)||{id,status:'not_reviewed',note:'아직 검토하지 않았습니다.'};let issues=(w.analysis.issues||[]).filter(x=>x.dimension===id);
 if(filter.value==='not_reviewed'&&!['not_reviewed','empirical_required'].includes(item.status)||filter.value==='issues'&&!issues.length)continue;
 let row=h('section',null,'dimension'),head=h('div',null,'dimension-head');head.append(h('h3',dimNames[id]),h('span',stale?'재검토 필요':({not_reviewed:'미검토',empirical_required:'실증 자료 필요',ai_exploratory:'AI 탐색 검토',reviewed:'검토 기록 있음'}[item.status]||'확인 필요'),'badge warn'));row.append(head,h('p',item.note||''));for(let issue of issues){let block=h('div',null,'issue');block.append(h('strong',issue.title||''),h('p',issue.description||''));if(issue.evidence)block.append(h('p','근거: '+issue.evidence));if(issue.proposal)block.append(h('p','수정 제안: '+issue.proposal));row.append(block);}area.append(row);}
 }filter.addEventListener('change',draw);draw();
}
function renderCompare(parent){
 title(parent,'수정 전후','원본은 보존됩니다. 변경한 규칙과 설명, 그 영향을 함께 확인하세요.');
 let changes=C.diff(w.baseline.rubric,w.current.rubric);if(!changes.length){parent.append(h('p','아직 기준을 수정하지 않았습니다.','empty'));return;}
 let table=h('table'),thead=h('thead'),tr=h('tr');['변경 위치','원본','수정 초안'].forEach(x=>tr.append(h('th',x)));thead.append(tr);table.append(thead);let body=h('tbody');
 for(let c of changes){let row=h('tr');row.append(h('td',nicePath(c.path)),h('td',jsonText(c.before)),h('td',jsonText(c.after)));body.append(row);}table.append(body);let wrapper=h('div',null,'comparison');wrapper.append(table);parent.append(wrapper);
 parent.append(button('원본으로 되돌리기',()=>confirmAction('원본으로 돌아갈까요?','현재 초안은 파일로 저장한 뒤 되돌릴 수 있습니다. 되돌리면 기준과 가상 입력을 원본으로 복원하며 기존 계산 이력은 과거 기록으로 남습니다.',()=>{let prev=C.clone(w.current);w.current=C.clone(w.baseline);w.revision=Number(w.revision)+1;w.change_log.push({revision:w.revision,path:'restore_baseline',before:prev,after:C.clone(w.current),actor:'local_editor',at:new Date().toISOString()});w.analysis.status=w.analysis.rubric_fingerprint===C.fingerprint(w.current.rubric)?'ai_exploratory':'stale';changed(true);})));
}
function ensureSuite(){
 let r=w.current.rubric;if(!w.current.suite){C.startDraft(w);let id=r.tests?.suite_id||r.metadata.id+'_tests',version=r.tests?.suite_version||'0.1.0';r.tests={suite_id:id,suite_version:version};w.current.suite={test_suite_version:'0.3.0',suite_id:id,suite_version:version,rubric_id:r.metadata.id,rubric_version:r.metadata.version,fixtures:[],cases:[],runs:[]};}
}
function addScenario(){
 ensureSuite();let s=w.current.suite,r=w.current.rubric,id=C.uniqueId('case',s.fixtures.map(f=>f.case_id)),f={case_id:id,synthetic:true,rubric_id:r.metadata.id,rubric_version:r.metadata.version,request_stage_id:r.evaluation_context.stage_id,evidence_records:[],criteria:{},gates:{}};
 for(let c of r.criteria)f.criteria[c.id]=C.unknownObservation();for(let g of r.constraints)f.gates[g.id]={status:'unknown',value:null,evidence_refs:[],rationale:'필수 조건의 가상 입력 미작성'};
 s.fixtures.push(f);s.cases.push({id,type:'boundary',execution:'deterministic',purpose:'화면에서 작성한 합성 입력의 규칙 동작 관측',fixture_ids:[id],procedure:{steps:['구조·맥락 확인 후 고정 입력 계산'],variants:[]},expected:{kind:'observation',assertions:[],observation_questions:['이 가상 입력에서 기준은 어떻게 작동하는가?']},oracle:{status:'pending',proposed_by:'local_editor',approved_by:null,approved_at:null,basis:'수치 기대값을 아직 정하지 않은 관측 계획'},run_plan:{status:'not_run',reason:'개별 가상 계산과 전체 시험 절차는 별도 기록'}});
 C.recordChange(w,'/fixtures',[],[f],false);selected=s.fixtures.length-1;changed(true);
}
function selectStatus(f,group,cid,status){
 let o=f[group][cid],before=C.clone(o);o.status=status;o[group==='criteria'?'level_id':'value']=null;
 if(group==='criteria'){o.assessment_basis={reason_code:status==='observed'?'level_supported':status==='conflicting'?'conflicting_evidence':status==='not_applicable'?'not_applicable':'insufficient_observation',opportunity_status:'unknown',probe_status:'unknown',record_status:status==='conflicting'?'incomplete':'missing',anchor_refs:[],observation_kind:status==='unknown'?'unavailable':status==='observed'?'unavailable':status};if(status==='not_applicable')o.applicability_basis={stage_id:w.current.rubric.evaluation_context.stage_id,determined_at:null,authority:'unconfirmed',decided_by:null,decision_ref:null,evidence_refs:[]};else delete o.applicability_basis;}
 C.recordChange(w,'/fixtures/'+selected+'/'+group+'/'+cid,before,o,false);changed(true);
}
function fillSynthetic(f){
 const before=C.clone(f),r=w.current.rubric;
 for(let[group,defs]of[['criteria',r.criteria],['gates',r.constraints]])for(let def of defs){let o=f[group][def.id];if(o?.status!=='observed'||group==='criteria'&&!def.scale.levels.some(l=>l.id===o.level_id)||group==='gates'&&typeof o.value!=='boolean')continue;
 let id=C.uniqueId('synthetic_'+def.id,f.evidence_records.map(e=>e.id));
 f.evidence_records.push({id,synthetic:true,locator:'HTML에서 명시적으로 추가한 합성 시험 전제',summary:'사용자가 선택한 고정 수준·조건을 가정하는 자료. 실제 관찰·진위 확인·인간 승인 기록이 아님.',requirement_refs:def.evidence.map(e=>e.id),context:{...C.clone(def.evidence_context),version_id:'fixture_v1',effective_at:r.evaluation_context.cutoff_at,status:'active',supersedes:[]}});
 o.evidence_refs=[id];o.rationale='사용자가 명시적으로 정한 고정 입력의 합성 전제';
 if(group==='criteria'){let target=r.constructs.find(x=>x.id===def.construct_id)?.measurement_target;o.assessment_basis={reason_code:'level_supported',opportunity_status:'provided',probe_status:'not_needed',record_status:'complete',anchor_refs:[o.level_id],observation_kind:{capability:'demonstrated_performance',evidence_support:'verified_support',readiness:'verified_readiness',outcome:'verified_outcome'}[target]||'unavailable'};}
 }
 C.recordChange(w,'/fixtures/'+selected,before,f,false);changed(true);notify('선택한 고정 입력의 가상 근거를 추가했습니다. 실제 관찰·승인 사실은 아닙니다.');
}
function renderSimulate(parent){
 title(parent,'가상 사례로 시험하기','수준과 필수 조건을 바꾸며 규칙의 동작을 확인하세요. 아래 입력은 실제 평가 대상의 채점이 아닌 합성 시험 전제입니다.');
 parent.append(button('가상 사례 추가',addScenario));
 const fs=w.current.suite?.fixtures||[];if(!fs.length){parent.append(h('p','가상 사례를 추가하면 수준과 정보 상태를 직접 바꿀 수 있습니다.','empty'));return;}
 selected=Math.min(selected,fs.length-1);let f=fs[selected],picker=h('select');picker.setAttribute('aria-label','편집할 가상 사례');fs.forEach((x,j)=>{let o=h('option',caseLabel(x,j));o.value=j;picker.append(o);});picker.value=selected;picker.addEventListener('change',()=>{selected=Number(picker.value);renderContent();renderLive();});parent.append(picker);
 let inputIntro=h('p','관찰된 수준을 가정했다면 가상 근거가 필요합니다. ‘가상 근거 추가’는 선택한 고정 입력을 시험 전제로 명시하는 동작입니다.','form-note');parent.append(inputIntro);
 for(let[group,defs]of[['criteria',w.current.rubric.criteria],['gates',w.current.rubric.constraints]])for(let c of defs){
  let o=f[group][c.id];if(!o){parent.append(h('p',(c.name||c.description)+': 입력이 없습니다. 상세 설정에서 연결을 확인하세요.','form-note'));continue;}
  let row=h('section',null,'observation'),grid=h('div',null,'field-grid');row.append(h('h4',c.name||c.description));
  let statusWrap=h('div',null,'field'),status=h('select'),label=h('label','정보 상태');label.htmlFor='status-'+group+'-'+c.id;status.id=label.htmlFor;for(let st of ['observed','unknown','conflicting','not_applicable']){let opt=h('option',options[st]);opt.value=st;status.append(opt);}status.value=o.status;status.addEventListener('change',()=>selectStatus(f,group,c.id,status.value));statusWrap.append(label,status);grid.append(statusWrap);
  if(o.status==='observed'){
   let vWrap=h('div',null,'field'),v=h('select'),vl=h('label',group==='criteria'?'가정할 수준':'가정할 조건');vl.htmlFor='value-'+group+'-'+c.id;v.id=vl.htmlFor;let empty=h('option','선택하세요');empty.value='';v.append(empty);
   let entries=group==='criteria'?c.scale.levels.map(l=>[l.id,l.label+' · 효용 '+l.utility]):[['true','예'],['false','아니오']];
   for(let[val,l]of entries){let opt=h('option',l);opt.value=val;v.append(opt);}v.value=String((group==='criteria'?o.level_id:o.value)??'');
   v.addEventListener('change',()=>{let value=v.value===''?null:group==='criteria'?v.value:v.value==='true';commit('/fixtures/'+selected+'/'+group+'/'+c.id+'/'+(group==='criteria'?'level_id':'value'),value,false);if(group==='criteria'&&o.assessment_basis.reason_code==='level_supported'&&o.assessment_basis.record_status==='complete'){o.assessment_basis.anchor_refs=value?[value]:[];}changed();});vWrap.append(vl,v);grid.append(vWrap);
  }
  row.append(grid);let d=detail('근거와 가상 입력 상세','obs-'+group+'-'+c.id);d.append(field(o,group==='criteria'?C.schemas.Input.fields.criteria.item:C.schemas.Input.fields.gates.item,'/fixtures/'+selected+'/'+group+'/'+c.id,false));row.append(d);parent.append(row);
 }
 parent.append(button('선택한 수준의 가상 근거 추가',()=>confirmAction('가상 시험 전제를 추가할까요?','선택한 수준·조건을 뒷받침한다고 가정한 합성 기록을 만듭니다. 실제 자료 확인이나 인간 승인을 뜻하지 않습니다.',()=>fillSynthetic(f))));
 let extra=detail('자료·단계·가상 기록 상세','input-extra');for(let key of ['request_stage_id','evidence_records'])extra.append(field(f[key],C.schemas.Input.fields[key],'/fixtures/'+selected+'/'+key,false));parent.append(extra);
 errorsBlock(parent,f);
 parent.append(button('현재 가상 입력의 계산 기록 남기기',()=>{recordRun(f);notify('현재 규칙·입력·이유를 개별 가상 계산으로 기록했습니다. 정식 시험 통과나 인간 승인 기록은 아닙니다.');scheduleSave();renderLive();}));
 let logs=detail('실행과 과거 기록','runs');logs.append(h('p','이 화면의 개별 계산 '+w.runs.length+'건. 전체 시험의 기대값 비교·인간 승인은 별도입니다.','check-note'));for(let run of w.runs.slice(-5).reverse())logs.append(h('p',run.performed_at+' / '+run.result.case_id+' / '+(options[run.result.recommendation]||run.result.run_status),'check-note'));parent.append(logs);
}
function recordRun(f){let result=C.compute(w.current.rubric,f);w.runs.push({id:'interactive_'+(w.runs.length+1),kind:'interactive_calculation',execution_status:'completed',verdict:'provisional_observation',performed_at:new Date().toISOString(),method:{tool:'Browser JavaScript',executor_version:C.VERSION,model:null,prompt:null,settings:{exact_decimal:true}},rubric_snapshot:C.clone(w.current.rubric),input:C.clone(f),result,limitations:['개별 계산'+'이며 suite 전체 시험 완료·기대값 승인·자료 진위 검증이 아님']});return result;}
function renderLive(){
 const panel=$('live-panel');panel.replaceChildren();panel.append(h('h2','가상 사례의 동작'),h('p','현재 초안에 입력을 적용한 계산입니다.','panel-intro'));
 let fs=w.current.suite?.fixtures||[];if(!fs.length){panel.append(h('p','가상 사례를 추가해 기준을 시험하세요.','empty'),button('가상 시험 열기',()=>navigate('simulate')));return;}
 selected=Math.min(selected,fs.length-1);let picker=h('select');picker.setAttribute('aria-label','결과를 볼 가상 사례');fs.forEach((f,j)=>{let opt=h('option',caseLabel(f,j));opt.value=j;picker.append(opt);});picker.value=selected;picker.addEventListener('change',()=>{selected=Number(picker.value);renderLive();if(tab==='simulate')renderContent();});panel.append(picker);
 let result;try{result=C.compute(w.current.rubric,fs[selected]);}catch(e){panel.append(h('p','입력을 더 확인해야 합니다: '+e.message,'form-note'));return;}
 const scoreLine=h('div',null,'score-line');scoreLine.append(h('span',result.score===null?'—':C.R(result.score).decimal(Number(w.current.rubric.aggregation.display_decimals),true),'score-value'),h('span',result.score===null?'계산 보류 또는 항목별 결과':'/ 100','score-caption'));panel.append(scoreLine);
 panel.append(h('span',options[result.recommendation]||({invalid_spec:'기준 입력 확인',invalid_input:'가상 입력 확인',out_of_scope:'적용 단계 다름'}[result.run_status]||'추가 확인'),'badge '+(['blocked','not_recommended'].includes(result.recommendation)?'bad':result.recommendation==='recommend'?'':'warn')));
 let reasons=h('ul',null,'result-reasons');for(let reason of result.reasons){let name=[...w.current.rubric.criteria,...w.current.rubric.constraints].find(c=>c.id===reason.source_id);let item=h('li',(name?(name.name||name.description)+': ':'')+(reasonText[reason.code]||reason.code));reasons.append(item);}panel.append(reasons);
 for(let c of w.current.rubric.criteria){let cr=result.criterion_results[c.id];if(cr){let row=h('div',null,'result-row');row.append(h('span',c.name),h('span',cr.utility===null?(cr.excluded?'적용 제외':'확인 필요'):String(cr.utility)));panel.append(row);}}
 const base=w.baseline.suite?.fixtures?.find(f=>f.case_id===fs[selected].case_id);if(base&&w.current.rubric.metadata.version!==w.baseline.rubric.metadata.version){let prev=C.compute(w.baseline.rubric,base);panel.append(h('p','원본: '+(prev.score===null?'계산 보류':prev.score)+' / '+(options[prev.recommendation]||prev.run_status),'panel-footnote'));}
 panel.append(h('p','설정한 조건의 가상 동작입니다. AI 품질 재검토와 인간의 최종 판단은 별도입니다.','panel-footnote'),button('입력 바꾸기',()=>navigate('simulate')));
 let trace=detail('계산 근거 자세히','live-trace');trace.append(h('pre',C.stringify({errors:result.errors,trace:result.trace},true)));panel.append(trace);
}
function renderContent(){
 const parent=$('content');parent.replaceChildren();for(let b of document.querySelectorAll('[data-tab]'))b.setAttribute('aria-current',b.dataset.tab===tab?'page':'false');
 try{({overview:renderOverview,editor:renderEditor,quality:renderQuality,compare:renderCompare,simulate:renderSimulate}[tab]||renderOverview)(parent);}catch(e){parent.append(h('h2','입력 내용을 확인해 주세요'),h('p',e.message),button('현재 작업 파일 저장',()=>download('workspace.json',C.stringify(w,true),'application/json')));}
}
function navigate(name){tab=name;w.presentation.active_tab=name;renderContent();}
function storageState(text){$('save-status').textContent=text;}
function offerRestore(data,title){restoreCandidate=data;$('restore-panel').hidden=false;$('restore-title').textContent=title;$('restore-description').textContent='현재 파일과 임시저장이 다릅니다. 복원하기 전 현재 작업을 파일로 내보낼 수 있습니다.';paused=true;storageState('복원할 내용을 선택하세요');}
function initStorage(){
 try{let storage=window.localStorage,key='rubric-studio-probe-'+Math.random().toString(36).slice(2);storage.setItem(key,'ok');if(storage.getItem(key)!=='ok')throw Error('저장 확인 실패');storage.removeItem(key);storageKey='rubric-studio:1:'+w.workspace_id+':'+C.fingerprint(w.baseline.rubric);lastStored=storage.getItem(storageKey);persistEnabled=true;storageState('자동 임시저장 사용 가능');if(lastStored){let old=C.parse(lastStored);if(!C.validateWorkspace(old).length&&!C.equal(old,w))offerRestore(old,'이전에 임시저장한 작업이 있습니다.');}}
 catch(e){persistEnabled=false;storageState('자동저장 불가 · 파일로 저장하세요');}
}
function scheduleSave(){storageState(persistEnabled?'변경 내용 저장 대기':'저장 필요 · 파일로 내보내세요');clearTimeout(saveTimer);saveTimer=setTimeout(save,400);}
function save(){
 if(!persistEnabled||paused)return;
 try{let existing=localStorage.getItem(storageKey);if(existing!==lastStored){let candidate=existing?C.parse(existing):null;if(candidate)offerRestore(candidate,'다른 탭에서 수정한 내용이 있습니다.');else{paused=true;notify('임시저장 상태가 바뀌었습니다. 현재 작업을 파일로 저장하세요.');}return;}let text=C.stringify(w);localStorage.setItem(storageKey,text);if(localStorage.getItem(storageKey)!==text)throw Error('쓰기 확인 실패');lastStored=text;storageState('임시저장됨 · 파일 저장도 가능합니다');}
 catch(e){persistEnabled=false;storageState('자동저장 실패 · 파일로 저장하세요');notify('현재 편집 내용은 화면에 남아 있습니다. 작업 저장에서 파일로 내려받으세요.');}
}
function download(name,text,mime='text/plain'){
 try{let blob=new Blob([text],{type:mime+';charset=utf-8'}),url=URL.createObjectURL(blob),a=h('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);notify(name+' 다운로드를 요청했습니다. 브라우저의 다운로드 목록에서 파일을 확인하세요.');}
 catch(e){notify('다운로드를 시작할 수 없습니다. 다운로드를 허용하는 브라우저에서 이 HTML을 열어 주세요.');}
}
function safeJson(v){return C.stringify(v).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');}
function escapeHtml(v){return String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function exportHtml(){
 const r=w.current.rubric,summary='<h1>'+escapeHtml(r.metadata.title)+'</h1><p>'+escapeHtml(r.objective.goal)+'</p><p>버전 '+escapeHtml(r.metadata.version)+' · '+escapeHtml(r.metadata.status)+'</p><table><thead><tr><th>평가 항목</th><th>배점</th></tr></thead><tbody>'+r.criteria.map(c=>'<tr><td>'+escapeHtml(c.name)+'</td><td>'+escapeHtml(c.weight??'항목별 결과')+'</td></tr>').join('')+'</tbody></table>';
 const values={TITLE:escapeHtml(r.metadata.title),SUMMARY:summary,CSS:archive.css,CORE:archive.core,UI:archive.ui,SEED:safeJson(w),ARCHIVE:safeJson(archive),CSP:archive.csp};
 return archive.template.replace(/@@(TITLE|SUMMARY|CSS|CORE|UI|SEED|ARCHIVE|CSP)@@/g,(_,key)=>values[key]);
}
function showExport(){$('export-panel').hidden=false;$('export-button').setAttribute('aria-expanded','true');}
function closeExport(){$('export-panel').hidden=true;$('export-button').setAttribute('aria-expanded','false');}
async function importFile(file){
 try{if(file.size>20*1024*1024)throw Error('20MB 이하 파일을 사용하세요.');let text=await file.text(),data=C.parse(text),next=data.workspace_format_version?data:C.createWorkspace(data),errors=C.validateWorkspace(next);if(errors.length)throw Error(errors.join(' '));
 confirmAction('이 작업을 불러올까요?','현재 작업은 자동으로 덮어쓰지 않습니다. 필요한 내용은 먼저 파일로 저장하세요. 불러온 자료의 진위·승인 여부는 별도 확인 대상입니다.',()=>{w=next;selected=0;tab='overview';paused=false;persistEnabled=false;renderHeader();renderContent();renderLive();initStorage();notify('작업 파일을 불러왔습니다.');});
 }catch(e){notify('파일을 불러오지 못했습니다. '+e.message+' 현재 작업은 보존됩니다.');}
}
try{
 w=C.parse($('workspace-seed').textContent);archive=C.parse($('workspace-archive').textContent);let errors=C.validateWorkspace(w);if(errors.length)throw Error(errors.join(' '));
 $('app').hidden=false;$('static-summary').hidden=true;tab=w.presentation.active_tab||'overview';
 document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.tab)));
 $('export-button').onclick=()=>$('export-panel').hidden?showExport():closeExport();$('close-export').onclick=closeExport;
 $('download-html').onclick=()=>download('rubric-studio.html',exportHtml(),'text/html');
 $('download-workspace').onclick=()=>download('workspace.json',C.stringify(w,true),'application/json');
 $('download-rubric').onclick=()=>{if(C.validateRubric(w.current.rubric).length)notify('불완전한 초안입니다. 저장은 가능하지만 계산 가능한 기준을 뜻하지 않습니다.');download('rubric.json',C.stringify(w.current.rubric,true),'application/json');};
 $('download-tests').onclick=()=>{if(w.current.suite)download('tests.json',C.stringify(w.current.suite,true),'application/json');else notify('작성한 가상 시험이 없습니다.');};
 $('recheck-button').onclick=()=>download('recheck-request.md',C.recheckRequest(w));
 $('import-button').onclick=()=>$('import-file').click();$('import-file').onchange=e=>{let f=e.target.files[0];if(f)importFile(f);e.target.value='';};
 $('restore-button').onclick=()=>{if(restoreCandidate){w=restoreCandidate;selected=0;paused=false;lastStored=localStorage.getItem(storageKey);$('restore-panel').hidden=true;renderHeader();renderContent();renderLive();storageState('임시저장 복원됨');notify('임시저장한 작업을 복원했습니다.');}};
 $('keep-button').onclick=()=>{paused=false;lastStored=localStorage.getItem(storageKey);$('restore-panel').hidden=true;storageState('현재 파일에서 이어갑니다');};
 window.addEventListener('storage',e=>{if(e.key===storageKey&&e.newValue!==lastStored&&e.newValue){try{offerRestore(C.parse(e.newValue),'다른 탭에서 저장한 작업이 있습니다.');}catch(err){paused=true;notify('다른 탭의 저장 상태를 확인할 수 없습니다. 파일로 저장해 주세요.');}}});
 window.addEventListener('beforeunload',()=>{if(saveTimer)save();});
 window.RubricStudio={get workspace(){return C.clone(w);},get result(){let f=w.current.suite?.fixtures?.[selected];return f?C.compute(w.current.rubric,f):null;},exportHtml,importFile,core:C};
 renderHeader();renderContent();renderLive();initStorage();
}catch(e){$('app').hidden=true;$('static-summary').hidden=false;notify('편집 화면을 시작할 수 없습니다. '+e.message);}
})();
