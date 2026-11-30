# 사업개발 담당자 면접 품질 보고 — v0.3

검토 시각: 2026-11-30T16:15:02.527399+09:00

rubric bd_interview_design@0.3.0, draft/pending, review_state=limited_review.

범위는기존fixture이관·새형식/맥락규칙·같은원문의단일탐색이다. 실제원자료나인간평가자자료를수집하지않았다. 모든차원의empirical_status는not_provided다. 종합품질점수를만들지않는다.

| dimension | review_status | empirical_status | 근거·남은 확인 |
|---|---|---|---|
|validity|partial|not_provided|measurement_target과kind의타입일치. 실제측정목적·anchor의적합성은미검증|
|completeness|partial|not_provided|stage·허용사용·적용성통제추가. 전체직무/사업요소를포괄한것은아님|
|clarity|partial|not_provided|부분수행/준비·미실행·자료부재구분. 사용자이해·인간해석일치미검증|
|verifiability|partial|not_provided|맥락ID·명시적대체관계·cutoff구조확인. 실제사실성/진위확인아님|
|reliability|partial|not_provided|기존동작재현·동일산술코어. 독립구현/인간일치도/반복AI미검증|
|discrimination|partial|not_provided|수준/guard의정해진계산유지. 실제성과변별·예측미검증|
|fairness|partial|not_provided|사전적용성/단계통제. 실제권한·기회·집단영향미검증|
|robustness|partial|not_provided|기준일경계·단위불일치·버전/기존배점grid. 현실오차·경제전망미분석|

## 발견·보완 확인

### q001

- dimensions: verifiability, robustness
- location: evidence_context; v03_future_evidence/v03_unit_mismatch/v03_active_replacement
- finding: 맥락·버전통제는구조화됐지만active·범위·단위의실제근거는아직확인하지않음
- evidence_layer: deterministic
- evidence: 앞단보류와active명시참조의75/recommend를실행. 문서자동해석아님
- severity: major
- status: proposed
- impact: 잘못표기한메타데이터는그대로계산될수있음
- recommendation: 원자료의유효버전·범위·단위를인간이확인
- verification: 실제문서와독립검토를대조
- owner: 기준설계자 역할, 실제담당자미지정

### q002

- dimensions: validity, clarity
- location: construct.measurement_target; observation_kind
- finding: typed일치는확인했으나anchor가측정대상을올바르게나누는지실증되지않음
- evidence_layer: ai_exploratory
- evidence: 같은원문에서수준확정을보류하고기록된미실행과미래성과를구별. 단일Agent검토
- severity: major
- status: proposed
- impact: 준비도/지지근거를실제능력·성과로오해할수있음
- recommendation: 분야전문가의target/anchor검토
- verification: 동일자료에대한인간독립분류
- owner: 기준설계자 역할, 실제담당자미지정

### q003

- dimensions: completeness, fairness
- location: evaluation_context; applicability_basis
- finding: 단계불일치·미확인/사후N/A통제는실행했으나실제권한과사용자이해는미검증
- evidence_layer: deterministic
- evidence: stage차단·unconfirmed보류; 사업사전synthetic범위증거는별도실험
- severity: major
- status: proposed
- impact: 입력표식을실제승인으로오해할수있음
- recommendation: 원자료와사전범위결정의실제주체·시각을확인
- verification: 사용자가단계사용과N/A근거를올바르게구분하는지검토
- owner: 기준설계자 역할, 실제담당자미지정

### q004

- dimensions: validity, reliability
- location: governance/각oracle
- finding: 인간승인·실증자료없음
- evidence_layer: ai_exploratory
- evidence: 승인필드는pending/by null/at null. 실제자료는받지않음
- severity: note
- status: confirmed
- impact: 정식테스트통과·실제품질인증을주장할수없음
- recommendation: 구체적인설계와기대값의인간독립검토
- verification: 승인사실이확인된경우에만필드갱신
- owner: 기준설계자 역할, 실제담당자미지정

고유ID기준proposed major3, confirmed note1이다. 보완을구현하고제한된실행으로관찰했지만인간검토전에는기존후보를resolved로승격하지않는다. 실행완료와승인대기를구분한다. 원래v0.2문서·입력·결과는보존했다.
