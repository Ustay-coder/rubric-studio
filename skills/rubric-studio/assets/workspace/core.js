/* Rubric Studio 0.4.0 — exact, offline spec 0.3 computation and workspace state. MIT. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.RubricStudioCore=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const VERSION='0.4.0', ID=/^[a-z][a-z0-9_]{0,63}$/, VER=/^\d+\.\d+\.\d+$/;
class Decimal {
  constructor(value){this.lexeme=String(value);if(!/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(this.lexeme))throw Error('유효한 JSON 숫자가 아닙니다.');}
  valueOf(){return Number(this.lexeme);}
  toString(){return this.lexeme;}
}
const isNumber=v=>v instanceof Decimal||(typeof v==='number'&&Number.isFinite(v));
const gcd=(a,b)=>{a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t;}return a;};
class Rational {
  constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('0으로 나눌 수 없습니다.');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}
  static of(v){if(v instanceof Rational)return v;if(!isNumber(v)&&typeof v!=='string')throw Error('숫자가 필요합니다.');let s=String(v),m=/^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(s);if(!m)throw Error('숫자 형식 오류');let exp=Number(m[4]||0)-(m[3]||'').length;if(m[2].length+(m[3]||'').length>2048||Math.abs(exp)>4096)throw Error('정확 계산의 숫자 크기 한도를 넘었습니다.');let n=BigInt((m[1]||'')+m[2]+(m[3]||''));return exp>=0?new Rational(n*10n**BigInt(exp)):new Rational(n,10n**BigInt(-exp));}
  add(b){b=Rational.of(b);return new Rational(this.n*b.d+b.n*this.d,this.d*b.d);}
  sub(b){b=Rational.of(b);return new Rational(this.n*b.d-b.n*this.d,this.d*b.d);}
  mul(b){b=Rational.of(b);return new Rational(this.n*b.n,this.d*b.d);}
  div(b){b=Rational.of(b);return new Rational(this.n*b.d,this.d*b.n);}
  cmp(b){b=Rational.of(b);let v=this.n*b.d-b.n*this.d;return v<0n?-1:v>0n?1:0;}
  fraction(){return this.n+'/'+this.d;}
  decimal(places=6,force=false){
    let den=this.d,k2=0,k5=0;while(den%2n===0n){den/=2n;k2++;}while(den%5n===0n){den/=5n;k5++;}
    let digits=force?places:den===1n?Math.max(k2,k5):places;
    digits=Math.max(0,Math.min(digits,4096));let scale=10n**BigInt(digits),sign=this.n<0n?'-':'',n=this.n<0n?-this.n:this.n,q=n*scale/this.d,rem=n*scale%this.d;if(rem*2n>=this.d)q++;
    let s=q.toString().padStart(digits+1,'0');if(digits)s=s.slice(0,-digits)+'.'+s.slice(-digits);if(!force&&s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');return sign+(s==='0'?'0':s);
  }
  number(places=6){return new Decimal(this.decimal(places));}
}
const R=v=>Rational.of(v), eq=(a,b)=>isNumber(a)&&isNumber(b)?R(a).cmp(R(b))===0:a===b;
function parse(text){
  if(typeof text!=='string'||new TextEncoder().encode(text).length>20*1024*1024)throw Error('JSON 파일은 20MB 이하여야 합니다.');
  let p=0;const ws=()=>{while(/[ \t\r\n]/.test(text[p]||'')&&p<text.length)p++;};
  function val(depth=0){
    if(depth>128)throw Error('JSON 중첩 한도를 넘었습니다.');ws();let c=text[p];
    if(c==='"'){let start=p++;while(p<text.length){if(text[p]==='\\'){p+=2;continue;}if(text[p++]==='"')return JSON.parse(text.slice(start,p));}throw Error('문자열이 닫히지 않았습니다.');}
    if(c==='{'){p++;let out=Object.create(null);ws();if(text[p]==='}'){p++;return out;}while(true){ws();if(text[p]!=='"')throw Error('객체 키가 필요합니다.');let key=val(depth+1);if(Object.hasOwn(out,key))throw Error('중복 JSON 키: '+key);ws();if(text[p++]!==':')throw Error(': 문자가 필요합니다.');out[key]=val(depth+1);ws();c=text[p++];if(c==='}')return out;if(c!==',')throw Error('객체 구분자 오류');}}
    if(c==='['){p++;let out=[];ws();if(text[p]===']'){p++;return out;}while(true){out.push(val(depth+1));ws();c=text[p++];if(c===']')return out;if(c!==',')throw Error('배열 구분자 오류');}}
    for(let [word,value]of[['true',true],['false',false],['null',null]])if(text.slice(p,p+word.length)===word){p+=word.length;return value;}
    let m=/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(text.slice(p));if(m){p+=m[0].length;return new Decimal(m[0]);}
    throw Error('JSON 값을 읽을 수 없습니다. 위치 '+p);
  }
  let out=val();ws();if(p!==text.length)throw Error('JSON 뒤에 잘못된 내용이 있습니다.');return out;
}
function stringify(value,pretty=false,canonical=false){
  function enc(v,level){
    if(v instanceof Decimal)return v.lexeme;
    if(v===null||typeof v==='string'||typeof v==='boolean')return JSON.stringify(v);
    if(typeof v==='number'){if(!Number.isFinite(v))throw Error('비유한 숫자는 저장할 수 없습니다.');return String(v);}
    if(Array.isArray(v)){let a=v.map(x=>enc(x,level+1));return wrap('[',']',a,level);}
    if(v&&typeof v==='object'){let keys=Object.keys(v);if(canonical)keys.sort();return wrap('{','}',keys.map(k=>JSON.stringify(k)+(pretty?': ':':')+enc(v[k],level+1)),level);}
    throw Error('지원하지 않는 JSON 값');
  }
  function wrap(a,b,items,l){return !items.length?a+b:pretty?a+'\n'+'  '.repeat(l+1)+items.join(',\n'+'  '.repeat(l+1))+'\n'+'  '.repeat(l)+b:a+items.join(',')+b;}
  return enc(value,0);
}
const clone=v=>parse(stringify(v));
const equal=(a,b)=>{if(isNumber(a)&&isNumber(b))return eq(a,b);if(Array.isArray(a)||Array.isArray(b))return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>equal(v,b[i]));if(a&&b&&typeof a==='object'&&typeof b==='object')return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]));return a===b;};
function fingerprint(v){let s=stringify(v,false,true),h=14695981039346656037n;for(let c of s){h^=BigInt(c.codePointAt(0));h=BigInt.asUintN(64,h*1099511628211n);}return 'fnv1a64:'+h.toString(16).padStart(16,'0');}
function stamp(v){
  if(typeof v!=='string')return null;
  let m=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.exec(v);if(!m)return null;
  let [y,mo,d,h,mi,s]=m.slice(1,7).map(Number),dt=new Date(0);dt.setUTCFullYear(y,mo-1,d);dt.setUTCHours(h,mi,s,0);
  if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d||h>23||mi>59||s>59)return null;
  let off=0;if(m[8]!=='Z'){let oh=Number(m[8].slice(1,3)),om=Number(m[8].slice(4,6));if(oh>23||om>59)return null;off=(oh*60+om)*60*(m[8][0]==='-'?-1:1);}
  return R(String(dt.getTime())).div(1000).add(m[7]?'0'+m[7]:'0').sub(off);
}
const S={type:'string'}, I={type:'id'}, V={type:'version'}, B={type:'boolean'}, N={type:'number'}, ANY={type:'any'};
const en=(...values)=>({type:'enum',values}), ar=(item,min=0)=>({type:'array',item,min}), ob=(fields,optional={},ext=true)=>({type:'object',fields,optional,ext}), nullable=s=>({type:'nullable',inner:s});
const rn=(min,max,integer=false)=>({type:'number',min,max,integer});
const Ctx=ob({coverage_id:I,period_id:I,unit_id:I},{},false);
const Evidence=ob({id:I,description:S,sufficient_when:S,verification:S,source_refs:ar(I)});
const Basis=ob({reason_code:en('level_supported','partial_performance','insufficient_observation','unresolved_interpretation','conflicting_evidence','not_applicable'),opportunity_status:en('provided','not_provided','unknown'),probe_status:en('provided','not_provided','not_needed','unknown'),record_status:en('complete','incomplete','missing'),anchor_refs:ar(I),observation_kind:en('demonstrated_performance','verified_support','verified_nonexecution','verified_readiness','verified_outcome','unavailable','unresolved','conflicting','not_applicable')});
const AppBasis=ob({stage_id:I,determined_at:nullable(S),authority:en('human_confirmed','synthetic_fixture','unconfirmed'),decided_by:nullable(S),decision_ref:nullable(S),evidence_refs:ar(I)},{},false);
const Criterion=ob({id:I,name:S,definition:S,construct_id:I,rationale:S,source_refs:ar(I),evidence:ar(Evidence,1),evidence_context:Ctx,observation_protocol:ob({prompt:S,neutral_probe:S,minimum_record:S,level_assignment_rule:S}),assessment:ob({method:en('human_review'),instructions:S}),applicability:ob({rule:S,allow_not_applicable:B}),scale:ob({levels:ar(ob({id:I,rank:rn(0,undefined,true),label:S,anchor:S,utility:rn(0,100)}),2)}),missing_policy:ob({unknown:en('needs_review'),conflicting:en('needs_review'),not_applicable:en('needs_review','exclude')})},{weight:N});
const Gate=ob({id:I,type:en('hard_gate'),description:S,evidence:ar(Evidence,1),expected:B,rationale:S,source_refs:ar(I),scope:en('synthetic_case','synthetic_session'),evidence_context:Ctx});
const Rubric=ob({
 spec_version:en('0.3.0'),evaluation_context:ob({stage_id:I,cutoff_at:S,applicability_frozen_at:S,allowed_uses:ar(S,1),prohibited_transfers:ar(S,1)},{},false),
 metadata:ob({id:I,version:V,title:S,owner:S,status:en('draft','approved','frozen'),sources:ar(ob({id:I,locator:S,note:S}))}),
 objective:ob({goal:S,intended_use:S,prohibited_uses:ar(S,1),success_definition:S}),subject:ob({type:S,unit:S,context:S}),
 constructs:ar(ob({id:I,name:S,definition:S,rationale:S,source_refs:ar(I),measurement_target:en('capability','evidence_support','readiness','outcome'),interpretation_limit:S}),1),
 criteria:ar(Criterion,1),constraints:ar(Gate),
 aggregation:ob({method:en('weighted_sum','dimensions'),display_decimals:rn(0,6,true)},{weight_total:N,na_policy:en('renormalize'),min_coverage:N}),
 decision:ob({mode:en('advisory'),scope:en('synthetic_case'),compensation_policy:en('total_only','guarded_total','dimensions'),compensation_rationale:S,thresholds:ar(ob({id:I,target:I,operator:en('gte'),value:rn(0,100)}),1),combine:en('all'),on_pass:en('recommend'),on_fail:en('not_recommended'),final_authority:en('human')}),
 governance:ob({approval_required:en(true),freeze_before_evaluation:en(true),approval:ob({status:en('pending','approved'),by:nullable(S),at:nullable(S),scope:S}),change_log:ar(ob({version:V,summary:S,author:S}))}),
 tests:nullable(ob({suite_id:I,suite_version:V})),assumptions:ar(S),open_questions:ar(S)
});
const Record=ob({id:I,synthetic:en(true),locator:S,summary:S,requirement_refs:ar(I,1),context:ob({coverage_id:I,period_id:I,unit_id:I,version_id:I,effective_at:nullable(S),status:en('active','superseded','unresolved'),supersedes:ar(I)},{},false)});
const Obs=ob({status:en('observed','unknown','conflicting','not_applicable'),level_id:nullable(I),evidence_refs:ar(I),rationale:S,assessment_basis:Basis},{applicability_basis:AppBasis});
const GateObs=ob({status:en('observed','unknown','conflicting','not_applicable'),value:nullable(B),evidence_refs:ar(I),rationale:S});
const Input=ob({case_id:I,synthetic:en(true),rubric_id:I,rubric_version:V,request_stage_id:I,evidence_records:ar(Record),criteria:{type:'map',item:Obs},gates:{type:'map',item:GateObs}},{context:{type:'objectAny'}},false);
function schema(value,s,path,errors,code){
  const bad=m=>errors.push({path,code,message:m});
  if(s.type==='any')return;
  if(s.type==='nullable'){if(value!==null)schema(value,s.inner,path,errors,code);return;}
  if(s.type==='enum'){if(!s.values.includes(value))bad('선택 가능한 값: '+s.values.join(', '));return;}
  if(s.type==='string'||s.type==='id'||s.type==='version'){if(typeof value!=='string'||!value.trim()||(s.type==='id'&&!ID.test(value))||(s.type==='version'&&!VER.test(value)))bad('비어 있지 않은 '+(s.type==='id'?'식별자':s.type==='version'?'버전':'문자열')+'가 필요합니다.');return;}
  if(s.type==='boolean'){if(typeof value!=='boolean')bad('예/아니오 값이 필요합니다.');return;}
  if(s.type==='number'){if(!isNumber(value)){bad('숫자가 필요합니다.');return;}try{let v=R(value);if(s.integer&&v.d!==1n||s.min!==undefined&&v.cmp(s.min)<0||s.max!==undefined&&v.cmp(s.max)>0)bad('숫자 범위 또는 정수 조건을 확인하세요.');}catch(e){bad(e.message);}return;}
  if(s.type==='array'){if(!Array.isArray(value)){bad('목록이 필요합니다.');return;}if(value.length<s.min)bad('최소 '+s.min+'개 항목이 필요합니다.');value.forEach((v,i)=>schema(v,s.item,path+'/'+i,errors,code));return;}
  if(!value||typeof value!=='object'||Array.isArray(value)||isNumber(value)){bad('객체가 필요합니다.');return;}
  if(s.type==='objectAny')return;
  if(s.type==='map'){for(let k of Object.keys(value)){if(!ID.test(k))bad('잘못된 식별자 '+k);schema(value[k],s.item,path+'/'+k,errors,code);}return;}
  for(let [k,def]of Object.entries(s.fields))if(!Object.hasOwn(value,k))errors.push({path:path+'/'+k,code,message:'필수 항목을 입력하세요.'});else schema(value[k],def,path+'/'+k,errors,code);
  for(let k of Object.keys(value))if(!Object.hasOwn(s.fields,k)){if(Object.hasOwn(s.optional,k))schema(value[k],s.optional[k],path+'/'+k,errors,code);else if(k==='extensions'&&s.ext)schema(value[k],{type:'objectAny'},path+'/'+k,errors,code);else errors.push({path:path+'/'+k,code,message:'지원하지 않는 필드입니다.'});}
}
function validateRubric(r){
  let errors=[];schema(r,Rubric,'',errors,'invalid_spec');if(errors.length)return errors;
  const need=(ok,path,message)=>{if(!ok)errors.push({path,code:'invalid_spec',message});};
  const unique=(items,path)=>need(new Set(items).size===items.length,path,'식별자 또는 참조가 중복됩니다.');
  const sourceIds=r.metadata.sources.map(x=>x.id),cons=r.constructs.map(x=>x.id),cids=r.criteria.map(x=>x.id);
  unique(sourceIds,'/metadata/sources');unique(cons,'/constructs');unique(cids,'/criteria');unique(r.constraints.map(x=>x.id),'/constraints');need(!cids.includes('total'),'/criteria','total은 예약된 식별자입니다.');
  const refs=(x,path)=>{unique(x.source_refs,path+'/source_refs');need(x.source_refs.every(id=>sourceIds.includes(id)),path+'/source_refs','존재하는 출처를 연결하세요.');};
  r.constructs.forEach((c,j)=>{refs(c,'/constructs/'+j);need(r.criteria.some(x=>x.construct_id===c.id),'/constructs/'+j,'이 구성개념에 연결할 항목이 필요합니다.');});
  let allReq=[];
  r.criteria.forEach((c,j)=>{
    let p='/criteria/'+j;refs(c,p);need(cons.includes(c.construct_id),p+'/construct_id','존재하는 구성개념을 연결하세요.');
    unique(c.scale.levels.map(l=>l.id),p+'/scale/levels');
    c.scale.levels.forEach((l,k)=>{need(eq(l.rank,k),p+'/scale/levels/'+k+'/rank','수준 순서는 0부터 연속이어야 합니다.');if(k)need(R(l.utility).cmp(c.scale.levels[k-1].utility)>=0,p+'/scale/levels/'+k+'/utility','높은 수준의 효용이 낮아질 수 없습니다.');});
  });
  for(let group of ['criteria','constraints'])r[group].forEach((c,j)=>{refs(c,'/'+group+'/'+j);c.evidence.forEach((e,k)=>{allReq.push(e.id);refs(e,'/'+group+'/'+j+'/evidence/'+k);});});
  unique(allReq,'/evidence');
  let a=r.aggregation,method=a.method;
  if(method==='weighted_sum'){
    need(['weight_total','na_policy','min_coverage'].every(k=>Object.hasOwn(a,k)),'/aggregation','가중합의 배점 합·제외 정책·최소 근거 비율이 필요합니다.');
    let weights=r.criteria.map(c=>c.weight);need(weights.every(v=>isNumber(v)&&R(v).cmp(0)>0),'/criteria/weight','각 배점은 양수여야 합니다.');
    if(weights.every(isNumber))need(weights.reduce((s,v)=>s.add(v),R(0)).cmp(100)===0,'/criteria/weight','배점 합을 100으로 맞추세요.');
    need(eq(a.weight_total,100)&&a.na_policy==='renormalize','/aggregation','배점 합 100과 허용된 제외 재정규화가 필요합니다.');
    need(isNumber(a.min_coverage)&&R(a.min_coverage).cmp(0)>0&&R(a.min_coverage).cmp(1)<=0,'/aggregation/min_coverage','최소 근거 비율은 0 초과 1 이하여야 합니다.');
  }else{
    need(r.criteria.every(c=>!Object.hasOwn(c,'weight')),'/criteria','항목별 결과 방식에서는 배점을 두지 않습니다.');
    need(!['weight_total','na_policy','min_coverage'].some(k=>Object.hasOwn(a,k)),'/aggregation','항목별 결과 방식의 불필요한 합계 필드를 제거하세요.');
  }
  let ts=r.decision.thresholds,targets=ts.map(t=>t.target),pol=r.decision.compensation_policy;
  unique(ts.map(t=>t.id),'/decision/thresholds');unique(targets,'/decision/thresholds/target');
  need(targets.every(t=>t==='total'||cids.includes(t)),'/decision/thresholds','최소 기준의 대상을 확인하세요.');
  need(method==='weighted_sum'&&targets.filter(t=>t==='total').length===1&&((pol==='total_only'&&ts.length===1)||(pol==='guarded_total'&&ts.length>1))||method==='dimensions'&&pol==='dimensions'&&!targets.includes('total')&&ts.length>0,'/decision/compensation_policy','합산 방식·보상 정책·최소 기준의 조합을 확인하세요.');
  let ec=r.evaluation_context,cut=stamp(ec.cutoff_at),frozen=stamp(ec.applicability_frozen_at);need(!!cut&&!!frozen&&frozen.cmp(cut)<=0,'/evaluation_context','시간대 포함 시각과 적용성 결정 시점 ≤ 기준일이 필요합니다.');
  let ap=r.governance.approval;need(ap.scope===r.metadata.id+'@'+r.metadata.version,'/governance/approval/scope','승인의 대상 버전이 일치해야 합니다.');
  need(ap.status==='pending'?ap.by===null&&ap.at===null:typeof ap.by==='string'&&!!stamp(ap.at),'/governance/approval','승인 상태와 승인자·시각이 일치해야 합니다.');
  need(r.metadata.status==='draft'||ap.status==='approved','/metadata/status','미승인 기준을 승인·고정으로 표시할 수 없습니다.');
  return errors;
}
const KINDS={capability:['demonstrated_performance'],evidence_support:['verified_support','verified_nonexecution'],readiness:['verified_readiness','verified_nonexecution'],outcome:['verified_outcome']};
function validateInput(r,i){
 let errors=[];schema(i,Input,'',errors,'invalid_input');if(errors.length)return errors;
 const need=(ok,path,message)=>{if(!ok)errors.push({path,code:'invalid_input',message});};
 const unique=(xs,p)=>need(new Set(xs).size===xs.length,p,'중복 참조가 있습니다.');
 need(i.rubric_id===r.metadata.id&&i.rubric_version===r.metadata.version,'/rubric_version','가상 입력과 기준 버전이 다릅니다.');
 const records=new Map(i.evidence_records.map(e=>[e.id,e])),reqs=new Set([...r.criteria,...r.constraints].flatMap(c=>c.evidence.map(e=>e.id)));
 need(records.size===i.evidence_records.length,'/evidence_records','증거 식별자가 중복됩니다.');
 i.evidence_records.forEach((e,j)=>{
   let p='/evidence_records/'+j,c=e.context;unique(e.requirement_refs,p+'/requirement_refs');need(e.requirement_refs.every(x=>reqs.has(x)),p+'/requirement_refs','존재하는 증거 요건을 연결하세요.');unique(c.supersedes,p+'/context/supersedes');
   need(c.effective_at===null?c.status==='unresolved':!!stamp(c.effective_at),p+'/context/effective_at','시간대가 있는 유효 시각 또는 미확인 상태가 필요합니다.');
   for(let id of c.supersedes){let old=records.get(id);need(!!old&&old!==e,p+'/context/supersedes','없는 자료나 자기 자신을 대체할 수 없습니다.');if(!old||old===e)continue;need(old.context.status==='superseded'&&['coverage_id','period_id','unit_id'].every(k=>c[k]===old.context[k]),p+'/context','대체 자료의 상태·범위·기간·단위가 맞아야 합니다.');let a=stamp(c.effective_at),b=stamp(old.context.effective_at);if(a&&b)need(a.cmp(b)>=0,p+'/context/effective_at','대체한 자료보다 과거일 수 없습니다.');}
 });
 let done=new Set(),active=new Set();function cycle(id){if(active.has(id))return true;if(done.has(id))return false;active.add(id);for(let x of records.get(id).context.supersedes)if(records.has(x)&&cycle(x))return true;active.delete(id);done.add(id);return false;}
 need(![...records.keys()].some(cycle),'/evidence_records','대체 참조가 순환합니다.');
 for(let [group,defs]of[['criteria',r.criteria],['gates',r.constraints]]){
   let keys=Object.keys(i[group]),ids=defs.map(c=>c.id);need(keys.length===ids.length&&keys.every(k=>ids.includes(k)),'/'+group,'모든 항목 ID를 정확히 포함해야 합니다.');
   for(let c of defs){
     let o=i[group][c.id];if(!o)continue;let p='/'+group+'/'+c.id,st=o.status,refs=o.evidence_refs;unique(refs,p+'/evidence_refs');need(refs.every(ref=>records.has(ref)),p+'/evidence_refs','없는 증거 기록을 참조했습니다.');let known=refs.filter(ref=>records.has(ref)),vk=group==='criteria'?'level_id':'value';
     if(st==='observed'){
       let covered=new Set(known.flatMap(ref=>records.get(ref).requirement_refs));need(refs.length>0&&c.evidence.every(e=>covered.has(e.id)),p+'/evidence_refs','필요한 증거 요건을 모두 연결하세요.');
       need(group==='criteria'?c.scale.levels.some(l=>l.id===o.level_id):typeof o.value==='boolean',p+'/'+vk,'유효한 수준 또는 예/아니오 관찰값이 필요합니다.');
     }else{
       need(o[vk]===null,p+'/'+vk,'정보 부족·상충·제외에는 관찰값을 넣지 않습니다.');
       if(st==='conflicting')need(new Set(refs).size>=2,p+'/evidence_refs','상충하는 두 자료 이상을 연결하세요.');
       if(st==='not_applicable'&&group==='criteria')need(c.applicability.allow_not_applicable,p,'이 항목은 적용 제외를 허용하지 않습니다.');
     }
     if(group!=='criteria')continue;
     let b=o.assessment_basis,target=r.constructs.find(x=>x.id===c.construct_id).measurement_target;
     if(st==='observed'){
       need(['level_supported','partial_performance'].includes(b.reason_code)&&b.opportunity_status==='provided'&&['provided','not_needed'].includes(b.probe_status)&&b.record_status==='complete'&&equal(b.anchor_refs,[o.level_id]),p+'/assessment_basis','관찰된 수준을 뒷받침하는 기회·기록·앵커를 확인하세요.');
       if(b.reason_code==='partial_performance'){let level=c.scale.levels.find(l=>l.id===o.level_id);need(b.probe_status==='provided'&&!!level&&R(level.rank).cmp(c.scale.levels.length-1)<0,p+'/assessment_basis','부분 수행은 후속 확인과 최고보다 낮은 수준이 필요합니다.');}
       need(KINDS[target].includes(b.observation_kind),p+'/assessment_basis/observation_kind','측정하려는 대상과 관찰 종류가 다릅니다.');
     }else{
       let codes={unknown:['insufficient_observation','unresolved_interpretation'],conflicting:['conflicting_evidence'],not_applicable:['not_applicable']};
       need(codes[st].includes(b.reason_code)&&b.anchor_refs.length===0,p+'/assessment_basis','정보 상태와 판단 근거가 다릅니다.');
       if(st==='conflicting')need(b.record_status!=='missing',p+'/assessment_basis/record_status','상충 자료가 있으면 기록 없음으로 둘 수 없습니다.');
       let kind=st==='unknown'?(b.reason_code==='unresolved_interpretation'?'unresolved':'unavailable'):st;need(b.observation_kind===kind,p+'/assessment_basis/observation_kind','정보 상태에 맞는 관찰 종류를 사용하세요.');
     }
     if(st==='not_applicable'){
       let ab=o.applicability_basis;need(!!ab,p+'/applicability_basis','적용 제외의 사전 결정 근거가 필요합니다.');if(ab){need(ab.determined_at===null||!!stamp(ab.determined_at),p+'/applicability_basis/determined_at','적용 제외 시각을 확인하세요.');need(ab.evidence_refs.every(x=>records.has(x)),p+'/applicability_basis/evidence_refs','없는 적용성 증거입니다.');if(ab.authority!=='unconfirmed')need(!!stamp(ab.determined_at)&&!!ab.decided_by&&!!ab.decision_ref&&ab.evidence_refs.length>0,p+'/applicability_basis','사전 결정의 시각·주체·근거를 입력하세요.');}
     }else need(!Object.hasOwn(o,'applicability_basis'),p+'/applicability_basis','적용 제외가 아닌 관찰에 제외 근거를 넣지 않습니다.');
   }
 }
 return errors;
}
function compute(r,i){
 const out={run_status:null,rubric_id:r?.metadata?.id||null,rubric_version:r?.metadata?.version||null,case_id:i?.case_id||null,score:null,score_status:null,coverage:null,criterion_results:{},gate_results:{},recommendation:null,unresolved:[],trace:[],final_authority:'human',decision_scope:'synthetic_case',blocked_scopes:[],reasons:[],errors:[],decision_context:r?.evaluation_context?{...clone(r.evaluation_context),request_stage_id:i?.request_stage_id??null}:null};
 const add=(code,type,id,scope,action)=>{let x={code,source_type:type,source_id:id,scope,next_action:action};if(!out.reasons.some(y=>equal(x,y)))out.reasons.push(x);};
 let errors=validateRubric(r),status=errors.length?'invalid_spec':null;if(!errors.length){errors=validateInput(r,i);if(errors.length)status='invalid_input';}
 if(errors.length){out.run_status=status;out.errors=errors;out.trace=[{preflight_status:status}];add(status,'execution',status==='invalid_spec'?'spec':'input',status==='invalid_spec'?'rubric':'synthetic_case',status==='invalid_spec'?'correct_spec':'correct_input');return out;}
 const ec=r.evaluation_context;
 if(i.request_stage_id!==ec.stage_id){out.run_status='out_of_scope';out.trace=[{preflight_status:'out_of_scope'}];add('stage_out_of_scope','execution','stage','synthetic_case','define_new_stage');return out;}
 const records=new Map(i.evidence_records.map(e=>[e.id,e]));
 for(let [group,defs]of[['criteria',r.criteria],['gates',r.constraints]])for(let c of defs){
   let o=i[group][c.id],refs=[...o.evidence_refs];
   if(group==='criteria'&&o.status==='not_applicable'){let ab=o.applicability_basis;refs.push(...ab.evidence_refs);if(ab.authority==='unconfirmed')add('applicability_unconfirmed','criterion',c.id,'synthetic_case','confirm_applicability');if(ab.stage_id!==ec.stage_id)add('applicability_stage_mismatch','criterion',c.id,'synthetic_case','define_new_stage');if(stamp(ab.determined_at)&&stamp(ab.determined_at).cmp(stamp(ec.applicability_frozen_at))>0)add('applicability_late','criterion',c.id,'synthetic_case','establish_prior_scope');}
   for(let ref of refs){let ctx=records.get(ref).context;
     if(['coverage_id','period_id','unit_id'].some(k=>ctx[k]!==c.evidence_context[k]))add('evidence_context_mismatch','evidence',ref,'synthetic_session','reconcile_snapshot');
     if(ctx.status==='superseded')add('evidence_superseded','evidence',ref,'synthetic_session','use_active_version');else if(ctx.status==='unresolved'||ctx.effective_at===null)add('evidence_context_unresolved','evidence',ref,'synthetic_session','reconcile_snapshot');
     if(stamp(ctx.effective_at)&&stamp(ctx.effective_at).cmp(stamp(ec.cutoff_at))>0)add('evidence_after_cutoff','evidence',ref,'synthetic_session','use_cutoff_snapshot');
   }
 }
 if(out.reasons.length){out.run_status='context_review_required';out.score_status='needs_review';out.recommendation='needs_review';out.trace=[{preflight_status:'context_review_required'}];return out;}
 out.run_status='computed';out.trace.push({preflight_status:'ready',stage_id:ec.stage_id,cutoff_at:ec.cutoff_at,note:'구조화 맥락의 일치 확인. 자료 진위·의미·인간 승인의 검증이 아님'});
 const u=new Map(),unres=out.unresolved,trace=out.trace,failed=new Set();let wo=R(0),numerator=R(0),method=r.aggregation.method,places=Number(r.aggregation.display_decimals);
 for(let c of r.criteria){
   let o=i.criteria[c.id],st=o.status,excluded=st==='not_applicable'&&c.missing_policy.not_applicable==='exclude',v=null;
   if(st==='observed'){v=R(c.scale.levels.find(l=>l.id===o.level_id).utility);u.set(c.id,v);if(method==='weighted_sum'){wo=wo.add(c.weight);numerator=numerator.add(R(c.weight).mul(v));}}
   else if(!excluded){unres.push('criteria.'+c.id);let pair=st==='unknown'?(o.assessment_basis.reason_code==='unresolved_interpretation'?['interpretation_unresolved','review_interpretation']:['evidence_unknown','collect_evidence']):st==='conflicting'?['evidence_conflicting','resolve_conflict']:['evidence_not_applicable','review_applicability'];add(pair[0],'criterion',c.id,'synthetic_case',pair[1]);}
   out.criterion_results[c.id]={status:st,level_id:o.level_id,utility:v?.number(places)??null,excluded,assessment_basis:clone(o.assessment_basis)};
   trace.push({criterion:c.id,status:st,level_id:o.level_id,utility:v?.number(places)??null,weight:c.weight??null,excluded,assessment_basis:clone(o.assessment_basis)});
 }
 for(let g of r.constraints){let o=i.gates[g.id],st=o.status,result;
   if(st==='observed'){result=o.value===g.expected?'satisfied':'not_satisfied';if(result==='not_satisfied'){failed.add(g.scope);let session=g.scope==='synthetic_session';add(session?'session_gate_failed':'case_gate_failed','gate',g.id,g.scope,session?'repeat_observation':'review_case');}}
   else{result=st;unres.push('gates.'+g.id);add('gate_'+st,'gate',g.id,g.scope,{unknown:'collect_evidence',conflicting:'resolve_conflict',not_applicable:'review_applicability'}[st]);}
   out.gate_results[g.id]=result;trace.push({gate:g.id,scope:g.scope,input_status:st,expected:g.expected,observed:o.value,result});
 }
 let score=null;
 if(method==='weighted_sum'){let coverage=wo.div(100);out.coverage=coverage.number(places);
   if(wo.cmp(0)===0){unres.push('aggregation.empty');add('no_observed_criteria','aggregation',method,'synthetic_case','collect_evidence');}
   if(coverage.cmp(r.aggregation.min_coverage)<0){unres.push('aggregation.coverage');add('coverage_below_minimum','aggregation',method,'synthetic_case','review_coverage');}
   if(!unres.some(p=>p.startsWith('criteria.')||p.startsWith('aggregation.')))score=numerator.div(wo);
   out.score=score?.number(places)??null;out.score_status=score?'available':'needs_review';
   trace.push({aggregation:method,numerator:numerator.fraction(),denominator:wo.fraction(),coverage:coverage.fraction(),score_exact:score?.fraction()??null});
 }else out.score_status='not_applicable';
 let meets=[];
 for(let t of r.decision.thresholds){let v=t.target==='total'?score:u.get(t.target),met=v!=null&&v.cmp(t.value)>=0;meets.push(met);if(v==null){unres.push('thresholds.'+t.id);add('threshold_target_unresolved','threshold',t.id,'synthetic_case','collect_evidence');}else if(!met)add('threshold_not_met','threshold',t.id,'synthetic_case','review_design');trace.push({threshold_id:t.id,target:t.target,exact_value:v?.fraction()??null,operator:'gte',threshold:t.value,met:v==null?null:met});}
 let priority;
 if(failed.size){out.recommendation='blocked';priority='gate_failure';out.blocked_scopes=['synthetic_case','synthetic_session'].filter(v=>failed.has(v));}
 else if(unres.length){out.recommendation='needs_review';priority='unresolved';}
 else{out.recommendation=meets.every(Boolean)?'recommend':'not_recommended';priority='thresholds';}
 if(out.recommendation==='recommend')add('all_requirements_met','execution','decision','synthetic_case','human_review');
 trace.push({priority,recommendation:out.recommendation,blocked_scopes:out.blocked_scopes});return out;
}
const DIMENSIONS=['validity','completeness','clarity','verifiability','reliability','discrimination','fairness','robustness'];
function createWorkspace(rubric,suite=null,analysis=null){
 const r=clone(rubric);return {workspace_format_version:'1.0.0',workspace_id:'ws_'+(r.metadata?.id||'draft'),baseline:{rubric:clone(r),suite:suite?clone(suite):null},current:{rubric:r,suite:suite?clone(suite):null},revision:0,change_log:[],analysis:analysis?clone(analysis):{rubric_fingerprint:fingerprint(r),status:'not_reviewed',dimensions:DIMENSIONS.map(id=>({id,status:'not_reviewed',note:'AI 재검토를 요청하면 근거와 함께 표시합니다.'})),issues:[]},runs:[],provenance:{generator_version:VERSION,core_version:VERSION,model:null},presentation:{language:'ko',active_tab:'overview'}};
}
function validateWorkspace(w){
 const errors=[];if(!w||w.workspace_format_version!=='1.0.0'||typeof w.workspace_id!=='string'||!w.current?.rubric||!w.baseline?.rubric||!Array.isArray(w.runs)||!Array.isArray(w.change_log)||!w.analysis||!w.presentation)errors.push('지원하는 Rubric Studio 작업 파일이 아닙니다.');
 if(w?.current?.suite&&(!Array.isArray(w.current.suite.fixtures)||!Array.isArray(w.current.suite.cases)||!Array.isArray(w.current.suite.runs)))errors.push('작업 파일의 가상 시험 구조를 확인하세요.');
 return errors;
}
function bump(v){let a=String(v).split('.');if(a.length!==3||!VER.test(String(v)))return '0.1.0';return a[0]+'.'+a[1]+'.'+(BigInt(a[2])+1n);}
function startDraft(w){
 let r=w.current.rubric;if(!r.metadata||!VER.test(String(r.metadata.version)))return;if(r.metadata.version===w.baseline.rubric.metadata?.version){
   r.metadata.version=bump(w.baseline.rubric.metadata.version);r.metadata.status='draft';if(!r.governance)r.governance={approval_required:true,freeze_before_evaluation:true,change_log:[]};if(typeof r.governance!=='object')return;if(!Array.isArray(r.governance.change_log))r.governance.change_log=[];r.governance.approval={status:'pending',by:null,at:null,scope:r.metadata.id+'@'+r.metadata.version};
   if(w.current.suite){let s=w.current.suite;s.rubric_version=r.metadata.version;s.suite_version=bump(s.suite_version);s.runs=[];s.cases.forEach(c=>{c.oracle={...c.oracle,status:'pending',approved_by:null,approved_at:null};});s.fixtures.forEach(f=>{f.rubric_version=r.metadata.version;});if(r.tests)r.tests.suite_version=s.suite_version;}
   r.governance.change_log.push({version:r.metadata.version,summary:'HTML 작업 화면에서 시작한 수정 초안. 재검토 필요.',author:'local_editor'});
 }
}
function recordChange(w,path,before,after,rubricEdit=true){
 if(!rubricEdit&&w.current.suite){let suite=w.current.suite;if(suite.suite_version===w.baseline.suite?.suite_version)suite.suite_version=bump(suite.suite_version);suite.runs=[];for(let c of suite.cases)c.oracle={...c.oracle,status:'pending',approved_by:null,approved_at:null};if(w.current.rubric.tests)w.current.rubric.tests.suite_version=suite.suite_version;}
 w.revision=Number(w.revision)+1;w.change_log.push({revision:w.revision,path,before:clone(before),after:clone(after),actor:'local_editor',at:new Date().toISOString(),scope:rubricEdit?'rubric':'synthetic_input'});
 if(rubricEdit)w.analysis.status='stale';
}
function pointerGet(o,path){if(path==='')return o;for(let p of path.split('/').slice(1).map(s=>s.replace(/~1/g,'/').replace(/~0/g,'~'))){if(!o||!Object.hasOwn(o,p))throw Error('없는 경로: '+path);o=o[p];}return o;}
function pointerSet(o,path,value){let parts=path.split('/').slice(1).map(s=>s.replace(/~1/g,'/').replace(/~0/g,'~'));if(!parts.length)throw Error('빈 경로 변경은 지원하지 않습니다.');let last=parts.pop(),cur=o;for(let p of parts){if(!cur||!Object.hasOwn(cur,p))throw Error('없는 경로');cur=cur[p];}if(!Object.hasOwn(cur,last))throw Error('없는 경로');cur[last]=clone(value);}
function edit(w,path,value,rubricEdit=true){
 const root=rubricEdit?w.current.rubric:w.current.suite;let before=clone(pointerGet(root,path));if(equal(before,value))return;
 if(rubricEdit)startDraft(w);pointerSet(root,path,value);recordChange(w,path,before,value,rubricEdit);
}
function mutate(w,path,fn,rubricEdit=true){
 let root=rubricEdit?w.current.rubric:w.current.suite,before=clone(pointerGet(root,path));if(rubricEdit)startDraft(w);fn(pointerGet(root,path));recordChange(w,path,before,pointerGet(root,path),rubricEdit);
}
function unknownObservation(){return {status:'unknown',level_id:null,evidence_refs:[],rationale:'새 항목에 대해 아직 가상 입력을 작성하지 않음',assessment_basis:{reason_code:'insufficient_observation',opportunity_status:'unknown',probe_status:'unknown',record_status:'missing',anchor_refs:[],observation_kind:'unavailable'}};}
function uniqueId(prefix,used){let n=1;while(used.includes(prefix+'_'+n))n++;return prefix+'_'+n;}
function recheckRequest(w){return '# Rubric Studio 재검토 요청\n\n첨부한 workspace.json의 원본과 수정본을 비교하여 기준의 의미·중복·명확성·증거 요건·보상 정책을 재검토해 주세요.\n\n기준: '+w.current.rubric.metadata.title+'\n버전: '+w.current.rubric.metadata.version+'\n수정 기록: '+w.change_log.length+'건\n\n수정한 데이터에 맞는 8개 품질 차원의 보고서를 작성하고, 사람이 결정할 사항과 미확인을 남겨 주세요. 이전 실행·승인을 새 버전에 소급 적용하지 마세요. 실제 사람·기업 평가나 선정 결정은 하지 마세요.\n\n변경 경로:\n'+[...new Set(w.change_log.map(c=>c.path))].map(p=>'- '+p).join('\n')+'\n';}
function diff(a,b,path=''){
 if(equal(a,b))return [];if(a&&b&&typeof a==='object'&&typeof b==='object'&&!isNumber(a)&&!isNumber(b)&&Array.isArray(a)===Array.isArray(b)){let keys=[...new Set([...Object.keys(a),...Object.keys(b)])];return keys.flatMap(k=>diff(Object.hasOwn(a,k)?a[k]:null,Object.hasOwn(b,k)?b[k]:null,path+'/'+k));}
 return [{path,before:a??null,after:b??null}];
}
return {VERSION,Decimal,Rational,R,parse,stringify,clone,equal,fingerprint,stamp,validateRubric,validateInput,compute,createWorkspace,validateWorkspace,startDraft,recordChange,edit,mutate,unknownObservation,uniqueId,recheckRequest,diff,pointerGet,pointerSet,DIMENSIONS,schemas:{Rubric,Input,Criterion,Gate,Evidence,Basis,AppBasis}};
});
