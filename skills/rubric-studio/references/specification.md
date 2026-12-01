# Rubric Specification v0.3.0

Rubric Studio의 자체 초안 명세다. 평가 시행 전 설계자를 위한 제한된 표현·시험 계약이며 외부 평가 표준의 인증이 아니다.

목차: §1 규범 · §2 명세 필드 · §3 관찰 상태 · §4 계산·이유·행동 · §5 완전 예제 · §6 입력·기대 결과 · §7 이관

## 1. 규범과 범위

`MUST`는 필수, `MUST NOT`은 금지, `SHOULD`는 이유를 남기고 예외를 둘 수 있는 권장, `MAY`는 선택이다. 이 규범어는 패키지 내부 계약이다. 데이터·계산은 이 문서, 품질 주장은 references/quality-framework.md, 실행 상태는 references/testing-methodology.md가 기준이다(경로는 skill root 기준).

실행 범위는 weighted_sum, criterion별 dimensions, boolean hard_gate, gte threshold다. **가중합의 total threshold와 criterion utility threshold를 동시에 AND로 적용**할 수 있다. 확률·상대 순위·가감점·상한·다수 평가자 합산·임의 수식·코드 실행은 지원하지 않는다. 입력 문장을 실행식으로 해석하지 않는다. 지원 밖 규칙은 unsupported_feature로 표시하고 계산 가능한 것으로 꾸미지 않는다. criterion ID `total`은 전체 점수 target과 충돌하므로 사용할 수 없다.

정식 교환 형식은 JSON이다. YAML·표는 같은 의미의 보조 표현이다. 별도 JSON Schema는 제공하지 않는다. Skill v0.4는 이 명세를 구현한 공통 JavaScript 계산부를 추가하며, 문서의 규범과 구현의 실제 지원·시험 범위를 구분한다. v0.1과 필수 필드가 달라 명시적인 이관이 필요하다.

## 2. 명세 데이터 계약

### 2.1 공통 규칙

- 아래 표에서 “선택”으로 표시하지 않은 필드는 MUST다. 문자열은 비어 있지 않아야 한다. 명시적 nullable 필드만 `null`을 허용한다. 빈 배열은 허용한다고 쓴 경우에만 허용한다.
- 모든 ID는 `^[a-z][a-z0-9_]{0,63}$`이며 해당 객체 배열 안에서 유일하다. 참조는 정확한 ID를 가리켜야 한다. rubric 버전은 `major.minor.patch` 문자열이다.
- 객체에 정의되지 않은 필드는 MUST NOT이다. 탐색 메모는 `extensions` 안에만 둘 수 있다. `extensions`는 선택적 JSON 객체이며 계산 의미를 추가하지 않는다. 알려지지 않은 필드를 삭제해 유효한 것으로 꾸미지 않는다.
- 예외적으로 아래에서 “ID-keyed map”이라고 쓴 맵은 그 ID를 키로 쓴다. JSON의 `NaN`, `Infinity`, 중복 key, boolean을 숫자로 취급하는 관행은 금지한다.
- utility·weight·threshold·coverage는 유한 JSON number다. 10진수 리터럴을 정확한 값으로 해석한다. 부동소수점 오차가 판정을 바꿔서는 안 된다. 표시 반올림을 판정에 사용하지 않는다.
- `metadata.status: draft`도 완전한 구조라면 시험 가능하다. 정보 부족 초안은 내보낼 수 있으나 누락 필드를 채웠다고 가장하지 않으며 구조 검증은 `invalid_spec`이다.

### 2.2 최상위 필드

| 필드 | 타입·규칙 |
|---|---|
| `spec_version` | 정확히 `"0.3.0"` |
| `evaluation_context` | §8의 단계·기준일·적용성 동결 시점·허용 사용·이관 금지 |
| `metadata` | 아래 정의 |
| `objective` | 아래 정의 |
| `subject` | 아래 정의 |
| `constructs` | 한 개 이상의 construct |
| `criteria` | 한 개 이상의 criterion |
| `constraints` | hard gate 배열. 없으면 `[]` |
| `aggregation` | 아래 두 방식 중 하나 |
| `decision` | 아래 정의 |
| `governance` | 아래 정의 |
| `tests` | `{ "suite_id": ID, "suite_version": version }` 또는 `null`. null이면 테스트 미정의이며 준비 상태는 제한됨 |
| `assumptions` | 문자열 배열. 없으면 `[]` |
| `open_questions` | 문자열 배열. 없으면 `[]` |
| `extensions` | 선택적 비규범 객체 |

`metadata`: `id`, `version`, `title`, `owner`(역할 또는 담당자 문자열), `status`(`draft|approved|frozen`), `sources` 배열. 출처가 없으면 `sources: []`다. source는 `{id, locator, note}`이며 `locator`는 사용자가 제공한 문서·절 또는 확인한 URL 등 재식별 가능한 문자열이다. 출처의 진위·최신성은 별도 확인 대상이다. 상태 문자열만으로 승인 증거를 대신할 수 없다.

`objective`: `goal`, `intended_use`, `prohibited_uses`(한 개 이상), `success_definition`. 구체적인 사용·해석을 적는다. `subject`: `type`(분야별 문자열), `unit`(평가·비교 단위 문자열), `context`. 개인·프로젝트 유형을 표현할 수 있지만 이 Skill의 실행 대상은 합성 설계 사례다.

construct: `{id, name, definition, rationale, source_refs, measurement_target, interpretation_limit}`. `source_refs`는 metadata.sources의 ID 배열이며 출처가 없으면 `[]`. 구성개념과 관찰 항목을 분리한다. 모든 construct는 적어도 한 criterion에 연결되어야 한다. 모든 criterion은 정확히 한 construct에 연결한다. 교차 연결이 필요하면 분리·중복 위험을 검토하고 이 부분집합의 한계를 기록한다.

### 2.3 Criterion, evidence, scale

criterion의 필수 필드:

| 필드 | 의미·제약 |
|---|---|
| `id`, `name`, `definition` | ID와 관찰하려는 구체적 내용 |
| `construct_id` | construct ID |
| `rationale`, `source_refs` | 목적과의 연결 이유, source ID 배열(빈 배열 가능) |
| `evidence` | evidence requirement 배열. 한 개 이상 |
| `evidence_context` | §8의 coverage_id / period_id / unit_id, 모두 필수 |
| `observation_protocol` | `{prompt, neutral_probe, minimum_record, level_assignment_rule}`. 모두 비어 있지 않은 문자열. 실제 관찰/자료 요청과 후속 확인·기록·수준 선택 절차 |
| `assessment` | `{method: "human_review", instructions: string}`. AI는 가상 탐색에만 보조 역할 |
| `applicability` | `{rule: string, allow_not_applicable: boolean}`. 적용 규칙은 인간이 해석하는 문장이고 자동 실행식이 아님 |
| `scale` | `{levels: [...]}`. 둘 이상의 level |
| `missing_policy` | `{unknown: "needs_review", conflicting: "needs_review", not_applicable: "needs_review" 또는 "exclude"}` |
| `weight` | `weighted_sum`에서만 MUST인 양수. `dimensions`에서는 MUST NOT |

evidence requirement는 `{id, description, sufficient_when, verification, source_refs}`다. `verification`은 자료의 범위·날짜·출처·충돌 확인 방법을 적은 문장이다. requirement ID는 rubric 전체 criteria와 gates를 통틀어 유일하다. 각 requirement는 모두 필요하다. 선택 가능한 증빙 형식은 하나의 description 안에 명시할 수 있다. 이 충분성 규칙의 의미 해석은 인간 판단이며 계산기가 증빙 내용으로 자동 확정하지 않는다.

level은 `{id, rank, label, anchor, utility}`다. `rank`는 0부터 시작하는 연속 정수로 오름차순이며 높은 rank가 유리하다. `utility`는 0~100 범위이며 rank 증가에 따라 감소해서는 안 된다. 동일 utility는 허용하되 변별 손실을 검토해야 한다. anchor는 해당 수준을 관찰할 조건을 적는다. 인접 수준이 겹치거나 불명확하면 품질 이슈이며 낮은 수준으로 자동 타결하지 않는다.

rank는 서열, utility는 설계자의 가치 매핑이다. `rank × 상수`를 암묵 적용하는 것은 MUST NOT이다. 최하위도 관찰된 수행 또는 부정적 상태의 앵커를 가져야 한다. 낮은 anchor가 반드시 “수행하지 않았다”는 자기 진술을 요구하는 것은 아니다. 사전에 정한 과제·중립적 후속 확인과 충분한 기록에서 드러난 수행의 부족도 근거가 될 수 있다. “증빙 없음”을 부정적 수준으로 사용하지 않는다. “검증 활동이 이루어지지 않았음이 명시적 기록으로 확인됨”과 “기록을 받지 못함”은 다르다.


### 2.4 Constraints와 적용 대상

gate는 `{id, type, description, evidence, expected, rationale, source_refs, scope, evidence_context}`다. evidence 계약은 criterion과 같고 한 개 이상이다. type은 hard_gate, expected는 boolean이다. **scope는 `synthetic_case|synthetic_session` 중 하나**다. case는 가상 사례 자체의 요건, session은 관찰·진행 절차를 뜻한다. 실제 사람의 결격을 추론하는 scope가 아니다.

관찰 boolean이 expected와 같으면 satisfied, 다르면 not_satisfied다. gates는 AND이며 하나라도 실패하면 blocked가 우선한다. expected=false도 허용한다. gate의 점수형 비교는 지원하지 않으며 criterion 최소 수준은 threshold로 표현한다. gate는 적용 제외·보상하지 않는다. constraints는 []일 수 있다.

### 2.5 Aggregation과 decision

weighted_sum 객체는 `{method:"weighted_sum", weight_total:100, na_policy:"renormalize", min_coverage:number, display_decimals:integer}`다. 양수 weight 합은 정확히 100, 0 < min_coverage <= 1, display_decimals는 0~6이다. renormalize는 허용된 N/A 제외에만 적용하며 unknown/conflicting을 제외하지 않는다.

dimensions는 `{method:"dimensions", display_decimals:integer}`다. weight를 두지 않고 criterion utility 벡터를 유지한다. 총점·평균·순위를 만들지 않는다. 두 방식의 필드를 섞으면 invalid_spec이다.

decision은 `{mode, scope, compensation_policy, compensation_rationale, thresholds, combine, on_pass, on_fail, final_authority}`다. 고정값은 mode=advisory, scope=synthetic_case, combine=all, on_pass=recommend, on_fail=not_recommended, final_authority=human이다. scope는 이 가상 판정의 기본 적용 대상이며 실제 blocked 대상은 결과의 blocked_scopes로 구별한다.

threshold는 `{id, target, operator:"gte", value}`다. ID는 배열 안에서 유일하고 target도 중복되지 않는다. value는 0~100의 유한 수다. target은 total 또는 criterion ID다. criterion threshold는 원래 utility에 적용하고 가중 기여점수에는 적용하지 않는다. 정확히 같은 값은 충족이다.

| compensation_policy | 허용 구조 |
|---|---|
| total_only | weighted_sum, total threshold 정확히 1개, criterion threshold 없음 |
| guarded_total | weighted_sum, total threshold 정확히 1개 + criterion threshold 한 개 이상 |
| dimensions | dimensions, total 금지, criterion threshold 한 개 이상 |

compensation_rationale은 이 정책·최소 수준의 선택 근거를 적는 필수 문자열이다. 정책과 구조가 맞지 않으면 invalid_spec이다. 지원 범위의 모든 threshold를 만족해야 recommend다. “핵심 항목이므로 자동으로 최소75” 같은 기본값은 없다. 인간 미승인 선택은 draft 가정으로 표시한다.

criterion이 적법하게 N/A 제외되어 합계는 계산 가능하더라도 **그 criterion이 threshold target이면** 해당 threshold를 면제하지 않고 needs_review로 둔다. threshold target이 아닌 적법한 제외는 coverage 조건 아래 합계에서 제외할 수 있다.

### 2.6 Governance

governance는 `{approval_required:true, freeze_before_evaluation:true, approval, change_log}`다. approval은 `{status:"pending"|"approved", by:string|null, at:string|null, scope:string}`다. pending이면 by/at은null, approved이면 실제 승인자와 timezone 포함 ISO8601 시각이 필요하다. scope는 현재 rubric ID@version을 명시한다. metadata.status가 approved/frozen이면 해당 버전 approval도 approved여야 한다. Agent가 승인 정보를 발명하지 않는다.

change_log는 `{version, summary, author}` 배열(빈 배열 가능)이다. 의미 변경은 새 버전 draft로 만들고 승인·기대 동작을 재검토한다. frozen 원본은 덮어쓰지 않는다. 실제 평가 사용의 승인 절차는 이 Skill 밖 인간에게 있다.

## 3. 가상 입력과 관찰 상태

### 3.1 입력 envelope와 증거

필수 입력은 `{case_id, synthetic:true, rubric_id, rubric_version, request_stage_id, evidence_records, criteria, gates}`다. 선택 context는 비계산 메모 객체다. criteria/gates는 명세의 모든 ID를 정확히 포함하는 ID-keyed map이며 gate가 없으면 {}다. key 누락을 unknown으로 자동 보완하지 않는다.

evidence record는 `{id, synthetic:true, locator, summary, requirement_refs, context}`다. requirement_refs는 명세 evidence requirement ID를 한 개 이상 가리킨다. record 배열은 []일 수 있다. 추적 참조가 유효하다는 것은 증거 내용의 진위·충분성을 검증했다는 뜻이 아니다.

criterion observation은 `{status, level_id, evidence_refs, rationale, assessment_basis}`다. gate observation은 `{status, value, evidence_refs, rationale}`이며 assessment_basis를 사용하지 않는다. evidence_refs는 record ID 배열이다.

| status | criterion level_id / gate value | 의미·구조 조건 |
|---|---|---|
| observed | 유효 level ID / boolean | refs 한 개 이상. refs의 requirement_refs 합집합이 해당 항목의 모든 requirement를 포함 |
| unknown | null / null | 정보 부족 또는 하나의 수준으로 해석 불가. refs는 [] 가능 |
| conflicting | null / null | 서로 다른 record2개 이상, rationale에 상충 지점 |
| not_applicable | null / null | criterion은 allow_not_applicable=true일 때만 허용, 적용 규칙과 이유 필요. gate는 항상 unresolved |

negative는 별도 status가 아니다. observed의 낮은 level 또는 gate의 expected와 다른 boolean이 부정적 관찰이다. satisfied/not_satisfied는 gate의 계산 결과이지 입력 status가 아니다.

### 3.2 assessment_basis — 부분 수행과 관찰 부족

assessment_basis는 다음 다섯 필드와 §8의 observation_kind를 MUST로 가진다.

| 필드 | 값 |
|---|---|
| reason_code | level_supported / partial_performance / insufficient_observation / unresolved_interpretation / conflicting_evidence / not_applicable |
| opportunity_status | provided / not_provided / unknown |
| probe_status | provided / not_provided / not_needed / unknown |
| record_status | complete / incomplete / missing |
| anchor_refs | 해당 criterion의 level ID 배열. 아래 규칙에 따름 |

opportunity는 질문·과제 또는 검토할 자료가 제공되어 관찰할 기회가 있었다는 뜻이다. probe는 중립적 후속 질문 또는 문서 확인이다. complete는 minimum_record를 갖췄다는 주장이지 역량이 높다는 뜻이 아니다. 계산기는 이 주장의 **타입·일치만** 확인한다. 실제 제공·충분성·anchor 해석은 인간/탐색 검토 대상이다.

- observed: reason_code는 level_supported 또는 partial_performance, opportunity=provided, record=complete, probe=provided 또는 not_needed, anchor_refs는 정확히 [선택 level_id]여야 한다.
- partial_performance: 위 조건에 더해 probe=provided, 선택 rank는 최고 rank보다 낮아야 한다. 실제 행동과 부족한 부분이 낮은 anchor를 뒷받침해야 한다. “상위 anchor를 못 찾았음”만으로 낮은 수준을 선택하지 않는다.
- unknown: reason_code는 insufficient_observation 또는 unresolved_interpretation, anchor_refs=[]다. complete 기록과 후속 확인이 있어도 의미가 갈리면 unresolved_interpretation으로 보류할 수 있다. 무응답·자료 부재는 낮은 observed level로 바꾸지 않는다.
- conflicting: reason_code=conflicting_evidence, anchor_refs=[], record_status=complete 또는 incomplete, refs2개 이상이다. 상충 record가 있는데 record=missing은 모순이다.
- not_applicable: reason_code=not_applicable, anchor_refs=[]다. 적용 제외 허용 여부를 별도로 검증한다.

이 조건의 위반은 invalid_input이다. 기회가 없거나 기록이 missing인 상태로 observed를 입력하면 구조 검증에서 거부한다. 반대로 필드를 채웠다고 인간 판단이 검증된 것은 아니다.

### 3.3 사람이 적용하는 관찰 절차

1. 같은 관련 과제·자료 요청과 허용된 응답 기회를 제공한다.
2. 명확한 행동 근거가 없으면 사전 정의한 중립적 probe를 제공하고 원문을 기록한다. 명확한 직접 근거는 probe=not_needed로 둘 수 있다.
3. 실제 행동과 부분 수행을 낮은 anchor에 연결할 수 있고 기록이 충분하면 observed/partial_performance로 기록한다. 침묵·무기록 또는 의도 추정만으로 0점을 주지 않는다.
4. 불충분은 unknown/insufficient_observation, 여러 해석은 unknown/unresolved_interpretation, 양립 불가능한 기록은 conflicting으로 둔다.
5. 인간이 확정하지 않은 AI 해석은 ai_exploratory 후보로 남긴다. 고정 level의 합성 계산과 혼합하지 않는다.

예: “구매자는 아직 확인하지 않았습니다”라는 원문만 있는 경우에는 전체 고객 이해 수준이 미확정일 수 있다. 공통 과제와 probe 기록에서 사용자는 식별하되 구매자·문제 영향을 구체화하지 못한 행동이 확인되고 낮은 anchor가 이를 정의했다면 부분 수행 수준을 제안할 수 있다. **후속 기록을 추가한 사례를 같은 원문만으로 좋아진 해석이라고 보고하지 않는다.**

## 4. 실행·판정·설명 계약

### 4.1 검증과 utility

명세 오류는 invalid_spec, 입력 오류는 invalid_input이다. 오류를 조용히 보정하거나 유효 입력처럼 계산하지 않는다. 먼저 명세·참조·상태·assessment_basis를 검증한다. 구조가 유효하면 §8의 stage 및 증거/적용성 preflight를 먼저 수행한다. preflight가 ready인 경우에만 아래 계산을 진행한다. observed criterion utility만 scale에서 조회하고 다른 상태는 null이다. unknown/conflicting 및 N/A+needs_review는 unresolved다. N/A+exclude만 적법하게 제외한다. unresolved gate는 unknown/conflicting/not_applicable이며 제외하지 않는다.

### 4.2 합계와 threshold

W=원배점합100, Wo=observed criterion weight 합, We=적법한 제외 weight 합이다. coverage=Wo/W이며 원배점을 분모로 사용한다. unresolved criterion이 있거나 Wo=0이거나 coverage<min_coverage이면 score=null, score_status=needs_review다. 그 외 score=Σ(weight×utility)/Wo, score_status=available이다. 정상 제외 때만 Wo=W-We다.

dimensions의 score는 항상null, score_status=not_applicable, coverage=null이다. 각 criterion utility를 그대로 유지한다. 어떤 방식이든 unresolved criterion/gate 또는 null threshold target은 review 대상이다. score와 각 target의 threshold를 반올림 전 정확한10진 값으로 비교한다. 출력에 유한소수로 표현할 수 없는 수는 표시 정밀도로 저장하되 trace에 정확한 분수·비교를 남긴다. 표시값을 판정에 재사용하지 않는다.

### 4.3 판정 우선순위

1. gate가 하나라도 not_satisfied이면 blocked.
2. 그 외 unresolved criterion/gate/coverage/빈 분모/threshold target이 있으면 needs_review.
3. 그 외 모든 total·criterion threshold가 충족되면 recommend, 하나라도 미달이면 not_recommended.

criterion threshold 미달은 not_recommended의 이유이며 **gate 실패로 재분류하지 않는다**. threshold 미달과 다른 정보 부족이 함께 있으면 needs_review가 우선이다. gate 실패와 정보 부족이 함께 있으면 blocked가 우선이며 모든 미확인 사유도 반환한다. blocked에서도 계산 가능한 점수는 진단용으로 유지한다.

### 4.4 결과 envelope

computed 결과의 필수 필드는 `{run_status, rubric_id, rubric_version, case_id, score, score_status, coverage, criterion_results, gate_results, recommendation, unresolved, trace, final_authority, decision_scope, blocked_scopes, reasons, decision_context}`다. run_status=computed, final_authority=human, decision_scope=synthetic_case다.

criterion_results는 ID-keyed map이며 각 값은 `{status, level_id, utility, excluded, assessment_basis}`다. gate_results는 ID-keyed map이며 satisfied/not_satisfied/unknown/conflicting/not_applicable 중 하나다. unresolved는 criteria.ID, gates.ID, aggregation.coverage, aggregation.empty, thresholds.ID 경로의 배열(빈 배열 가능)이다. trace는 각 level·utility·원배점·포함/제외·분자/분모·coverage·모든 threshold 비교·gate scope·판정 우선순위를 추적할 수 있어야 한다.

blocked_scopes는 **실패한 gates의 scope만** 중복 제거해 synthetic_case, synthetic_session 순서로 반환한다. 다른 판정에서는 []다. 두 scope가 함께 실패하면 둘 다 표시하고 우선 하나만 선택하지 않는다. session만 중단된 것을 case 자체의 결격으로 표현하지 않는다.

reasons는 한 개 이상 `{code, source_type, source_id, scope, next_action}`의 배열이다. 계산 과정의 모든 문제를 원본 순서(criteria→gates→aggregation→thresholds)로 반환한다. scope·action은 아래 매핑을 MUST 따른다. 같은 source/code는 중복하지 않는다.

| code | source_type / source_id | scope | next_action |
|---|---|---|---|
| evidence_unknown | criterion / criterion ID | synthetic_case | collect_evidence |
| interpretation_unresolved | criterion / criterion ID | synthetic_case | review_interpretation |
| evidence_conflicting | criterion / criterion ID | synthetic_case | resolve_conflict |
| evidence_not_applicable | criterion / criterion ID | synthetic_case | review_applicability |
| case_gate_failed | gate / gate ID | synthetic_case | review_case |
| session_gate_failed | gate / gate ID | synthetic_session | repeat_observation |
| gate_unknown | gate / gate ID | 해당 gate scope | collect_evidence |
| gate_conflicting | gate / gate ID | 해당 gate scope | resolve_conflict |
| gate_not_applicable | gate / gate ID | 해당 gate scope | review_applicability |
| no_observed_criteria | aggregation / method | synthetic_case | collect_evidence |
| coverage_below_minimum | aggregation / method | synthetic_case | review_coverage |
| threshold_target_unresolved | threshold / threshold ID | synthetic_case | collect_evidence |
| threshold_not_met | threshold / threshold ID | synthetic_case | review_design |
| all_requirements_met | execution / decision | synthetic_case | human_review |
| invalid_spec | execution / spec | rubric | correct_spec |
| invalid_input | execution / input | synthetic_case | correct_input |

unknown criterion의 reason_code가 unresolved_interpretation이면 interpretation_unresolved를 사용한다. 적법하게 제외했지만 threshold target인 criterion은 threshold_target_unresolved를 추가한다. total score가 null인 경우에도 해당 threshold_target_unresolved를 반환한다. not_recommended가 아니라 다른 우선 판정이어도 이미 계산 가능한 threshold 미달 사유는 숨기지 않는다. recommend일 때만 all_requirements_met를 사용한다.

invalid 실행은 score/score_status/coverage/recommendation=null, result maps와 unresolved/blocked_scopes는 빈 값이며 trace는 preflight 기록 하나, decision_scope=synthetic_case, reasons는 해당 invalid code 하나, errors는 `{path, code, message}` 배열이다. invalid_spec의 reason scope만 rubric이다. computed의 errors는 선택적 빈 배열이다. errors도 reasons도 임의 후보자 결격 사유를 만들어내지 않는다.

## 5. 완전한 합성 명세

배점60:40, total75, 각 criterion utility50의 최소 기준을 가정한 미승인 예제다. utility는 선택한 가치 매핑이며 등간성의 증거가 아니다.

```json
{
  "spec_version": "0.3.0",
  "metadata": {
    "id": "business_design_demo",
    "version": "0.3.0",
    "title": "신규사업 기준 설계용 가상 예제",
    "owner": "평가기준 설계자",
    "status": "draft",
    "sources": []
  },
  "objective": {
    "goal": "고객 검증과 실행 준비를 구별해 기준의 동작을 시험",
    "intended_use": "평가 전 기준 설계·가상 시뮬레이션",
    "prohibited_uses": [
      "실제 기업 선정",
      "자동 투자 확정"
    ],
    "success_definition": "미확인 증거와 확인된 낮은 수준을 구분하고 필수조건 우선 적용"
  },
  "subject": {
    "type": "business_project",
    "unit": "가상 신규사업안",
    "context": "동일한 자료 양식과 검토 기회"
  },
  "constructs": [
    {
      "id": "market",
      "name": "수요 검증",
      "definition": "고객 문제와 수요 가설을 관찰로 확인한 수준",
      "rationale": "희망적 주장과 검증 결과를 구분",
      "source_refs": [],
      "measurement_target": "evidence_support",
      "interpretation_limit": "현재 자료의 지지 근거/준비도이며 미래 수요·수익·성공 확률의 측정이 아님"
    },
    {
      "id": "execution",
      "name": "실행 준비",
      "definition": "필요 자원과 일정을 구체화한 수준",
      "rationale": "수요와 실행 준비를 별도 관찰",
      "source_refs": [],
      "measurement_target": "readiness",
      "interpretation_limit": "현재 자료의 지지 근거/준비도이며 미래 수요·수익·성공 확률의 측정이 아님"
    }
  ],
  "criteria": [
    {
      "id": "market_validation",
      "construct_id": "market",
      "name": "고객 수요 검증",
      "definition": "검증 활동의 수행 여부와 목표 고객 수요 확인",
      "rationale": "시장 construct를 관찰",
      "source_refs": [],
      "evidence": [
        {
          "id": "ev_market",
          "description": "가상 고객 검증 활동 기록",
          "sufficient_when": "활동 수행 여부·관찰 대상·결과가 명시됨",
          "verification": "가상 기록의 범위와 결론을 확인",
          "source_refs": []
        }
      ],
      "assessment": {
        "method": "human_review",
        "instructions": "충분한 기록이 없으면 unknown. 수행하지 않았다는 명시적 기록과 구분"
      },
      "applicability": {
        "rule": "모든 신규사업안에 적용",
        "allow_not_applicable": false
      },
      "scale": {
        "levels": [
          {
            "id": "m0",
            "rank": 0,
            "label": "미수행 확인",
            "anchor": "기록상 고객 검증 활동을 수행하지 않았음이 명시적으로 확인됨",
            "utility": 0
          },
          {
            "id": "m1",
            "rank": 1,
            "label": "문제 확인",
            "anchor": "목표 고객의 문제는 확인했으나 수요 가설의 반복 검증은 미완료",
            "utility": 50
          },
          {
            "id": "m2",
            "rank": 2,
            "label": "반복 수요 확인",
            "anchor": "목표 고객의 문제와 수요 가설이 반복 관찰로 확인되며 반대 사례도 검토됨",
            "utility": 100
          }
        ]
      },
      "missing_policy": {
        "unknown": "needs_review",
        "conflicting": "needs_review",
        "not_applicable": "needs_review"
      },
      "weight": 60,
      "observation_protocol": {
        "prompt": "가상 고객 검증 활동 기록을 제시하고 해당 수준의 근거를 확인",
        "neutral_probe": "미확정 항목과 그 근거를 더 구체적으로 확인",
        "minimum_record": "원문 위치·질문/자료 요청·관찰 결과·후속 확인 여부·수준 근거를 연결",
        "level_assignment_rule": "하나의 anchor를 뒷받침하는 근거가 있을 때 선택. 부분 수행은 후속 확인 기록과 낮은 anchor의 행동 근거가 필요하며 자료 부재는 unknown"
      },
      "evidence_context": {
        "coverage_id": "market_validation_scope",
        "period_id": "pilot_8_weeks",
        "unit_id": "documented_evidence"
      }
    },
    {
      "id": "execution_feasibility",
      "construct_id": "execution",
      "name": "자원·일정 준비",
      "definition": "인력·자원 배정과 실행 일정의 구체성",
      "rationale": "실행 construct를 관찰하며 예산 필수조건과 구분",
      "source_refs": [],
      "evidence": [
        {
          "id": "ev_execution",
          "description": "가상 자원·일정 계획",
          "sufficient_when": "담당 자원·일정·미확정 항목을 식별할 수 있음",
          "verification": "계획 안의 상충하는 일정과 자원 배정을 확인",
          "source_refs": []
        }
      ],
      "assessment": {
        "method": "human_review",
        "instructions": "누락은 unknown, 상충 기록은 conflicting"
      },
      "applicability": {
        "rule": "모든 신규사업안에 적용",
        "allow_not_applicable": false
      },
      "scale": {
        "levels": [
          {
            "id": "e0",
            "rank": 0,
            "label": "준비 부족 확인",
            "anchor": "계획상 핵심 자원 미배정과 실행 일정 부재가 명시적으로 확인됨",
            "utility": 0
          },
          {
            "id": "e1",
            "rank": 1,
            "label": "일부 준비",
            "anchor": "필요 자원과 일정이 식별되나 일부 담당 배정 또는 일정 확정이 남음",
            "utility": 50
          },
          {
            "id": "e2",
            "rank": 2,
            "label": "준비 완료",
            "anchor": "필요 자원의 담당 배정과 실행 일정이 모두 확정된 것으로 기록됨",
            "utility": 100
          }
        ]
      },
      "missing_policy": {
        "unknown": "needs_review",
        "conflicting": "needs_review",
        "not_applicable": "needs_review"
      },
      "weight": 40,
      "observation_protocol": {
        "prompt": "가상 자원·일정 계획을 제시하고 해당 수준의 근거를 확인",
        "neutral_probe": "미확정 항목과 그 근거를 더 구체적으로 확인",
        "minimum_record": "원문 위치·질문/자료 요청·관찰 결과·후속 확인 여부·수준 근거를 연결",
        "level_assignment_rule": "하나의 anchor를 뒷받침하는 근거가 있을 때 선택. 부분 수행은 후속 확인 기록과 낮은 anchor의 행동 근거가 필요하며 자료 부재는 unknown"
      },
      "evidence_context": {
        "coverage_id": "execution_feasibility_scope",
        "period_id": "pilot_8_weeks",
        "unit_id": "documented_evidence"
      }
    }
  ],
  "constraints": [
    {
      "id": "budget_gate",
      "type": "hard_gate",
      "description": "필수 예산 승인",
      "evidence": [
        {
          "id": "ev_budget",
          "description": "가상 예산 승인·반려 기록",
          "sufficient_when": "승인은 true, 반려는 false로 명시됨. 기록을 받지 못한 것은 unknown",
          "verification": "동일 기준시점에 관한 상충 여부 확인",
          "source_refs": []
        }
      ],
      "expected": true,
      "rationale": "예산 반려를 점수로 보상하지 않으며 기록 부재는 별도 보류",
      "source_refs": [],
      "scope": "synthetic_case",
      "evidence_context": {
        "coverage_id": "budget_gate_scope",
        "period_id": "pilot_8_weeks",
        "unit_id": "documented_evidence"
      }
    }
  ],
  "aggregation": {
    "method": "weighted_sum",
    "weight_total": 100,
    "na_policy": "renormalize",
    "min_coverage": 1,
    "display_decimals": 2
  },
  "decision": {
    "mode": "advisory",
    "thresholds": [
      {
        "id": "total_min",
        "target": "total",
        "operator": "gte",
        "value": 75
      },
      {
        "id": "market_min",
        "target": "market_validation",
        "operator": "gte",
        "value": 50
      },
      {
        "id": "execution_min",
        "target": "execution_feasibility",
        "operator": "gte",
        "value": 50
      }
    ],
    "combine": "all",
    "on_pass": "recommend",
    "on_fail": "not_recommended",
    "final_authority": "human",
    "scope": "synthetic_case",
    "compensation_policy": "guarded_total",
    "compensation_rationale": "총점75와 각 항목 최소utility50을 모두 요구하는 합성 설계 가정"
  },
  "governance": {
    "approval_required": true,
    "freeze_before_evaluation": true,
    "approval": {
      "status": "pending",
      "by": null,
      "at": null,
      "scope": "business_design_demo@0.3.0"
    },
    "change_log": [
      {
        "version": "0.2.0",
        "summary": "총점·항목 최소 수준, 관찰 절차, gate scope를 명시한 새 초안",
        "author": "Agent draft"
      },
      {
        "version": "0.2.0",
        "summary": "spec0.3의 증거 맥락·측정 대상·단계·사전 적용성 확인. 배점·효용·guard는 유지",
        "author": "Agent draft"
      }
    ]
  },
  "tests": {
    "suite_id": "business_design_demo_v03_tests",
    "suite_version": "0.3.0"
  },
  "assumptions": [
    "60:40 배점과 75점 임계값은 검토 전 가정",
    "utility는 설계자가 선택한 매핑이며 등간성 입증이 아님",
    "이관한 맥락 필드는 고정 합성 시험의 명시적 전제. 원문에서 실제 날짜·관찰·승인을 추론한 것이 아님"
  ],
  "open_questions": [
    "가중치와 임계값 및 테스트 기대 동작의 인간 승인 필요"
  ],
  "evaluation_context": {
    "stage_id": "pilot_8_week",
    "cutoff_at": "2026-11-01T00:00:00+09:00",
    "applicability_frozen_at": "2026-10-01T00:00:00+09:00",
    "allowed_uses": [
      "합성8주파일럿 기준의 동작 검토"
    ],
    "prohibited_transfers": [
      "전면출시·후속투자·실제예산집행 승인으로 확대"
    ]
  }
}
```

## 6. 완전한 가상 입력과 기대 결과

아래 assessment_basis는 이미 고정한 합성 level의 입력 전제다. 실제 인간 관찰·승인의 기록이 아니다.

```json
{
  "case_id": "case_base",
  "synthetic": true,
  "rubric_id": "business_design_demo",
  "rubric_version": "0.3.0",
  "evidence_records": [
    {
      "id": "r_market",
      "synthetic": true,
      "locator": "가상 기록 A §1",
      "summary": "목표 고객의 문제·수요를 반복 관찰하고 반대 사례 검토",
      "requirement_refs": [
        "ev_market"
      ],
      "context": {
        "coverage_id": "market_validation_scope",
        "period_id": "pilot_8_weeks",
        "unit_id": "documented_evidence",
        "version_id": "fixture_v1",
        "effective_at": "2026-11-01T00:00:00+09:00",
        "status": "active",
        "supersedes": []
      }
    },
    {
      "id": "r_execution",
      "synthetic": true,
      "locator": "가상 기록 A §2",
      "summary": "필요 자원·일정을 식별했으나 담당 배정 일부 미확정",
      "requirement_refs": [
        "ev_execution"
      ],
      "context": {
        "coverage_id": "execution_feasibility_scope",
        "period_id": "pilot_8_weeks",
        "unit_id": "documented_evidence",
        "version_id": "fixture_v2",
        "effective_at": "2026-11-01T00:00:00+09:00",
        "status": "active",
        "supersedes": []
      }
    },
    {
      "id": "r_budget",
      "synthetic": true,
      "locator": "가상 기록 A §3",
      "summary": "동일 기준시점 예산 승인 true",
      "requirement_refs": [
        "ev_budget"
      ],
      "context": {
        "coverage_id": "budget_gate_scope",
        "period_id": "pilot_8_weeks",
        "unit_id": "documented_evidence",
        "version_id": "fixture_v3",
        "effective_at": "2026-11-01T00:00:00+09:00",
        "status": "active",
        "supersedes": []
      }
    }
  ],
  "criteria": {
    "market_validation": {
      "status": "observed",
      "level_id": "m2",
      "evidence_refs": [
        "r_market"
      ],
      "rationale": "가상 기록이 m2를 명시",
      "assessment_basis": {
        "reason_code": "level_supported",
        "opportunity_status": "provided",
        "probe_status": "not_needed",
        "record_status": "complete",
        "anchor_refs": [
          "m2"
        ],
        "observation_kind": "verified_support"
      }
    },
    "execution_feasibility": {
      "status": "observed",
      "level_id": "e1",
      "evidence_refs": [
        "r_execution"
      ],
      "rationale": "담당 배정 일부 미확정",
      "assessment_basis": {
        "reason_code": "level_supported",
        "opportunity_status": "provided",
        "probe_status": "not_needed",
        "record_status": "complete",
        "anchor_refs": [
          "e1"
        ],
        "observation_kind": "verified_readiness"
      }
    }
  },
  "gates": {
    "budget_gate": {
      "status": "observed",
      "value": true,
      "evidence_refs": [
        "r_budget"
      ],
      "rationale": "가상 예산 승인 기록"
    }
  },
  "request_stage_id": "pilot_8_week"
}
```

기대 설명: score80, coverage1, recommend, blocked_scopes=[], reasons=[all_requirements_met]. 80>=75, market100>=50, execution50>=50을 각각 비교한다. 이 설명은 번들 테스트의 실제 실행/승인 기록이 아니다.

gate budget=false이면 score 80은 진단용, recommendation=blocked, blocked_scopes=[synthetic_case], case_gate_failed/review_case가 반환된다. unknown market은 score null과 needs_review이며 evidence_unknown과 coverage/threshold 미확인 사유를 반환한다. level만 null로 바꾸고 observed/basis를 그대로 두는 입력은 invalid_input이다.

dimensions 변형은 새 버전에서 weight를 제거하고 aggregation을 dimensions, compensation_policy=dimensions, thresholds를 criterion target들로만 바꾼다. total threshold를 남겨두면 invalid_spec이다. 가중합+최소 기준과 다차원은 같은 모델이 아니다.

## 7. v0.1 이관과 변경 관리

원본을 보존하고 새 버전 draft를 만든다. (1) spec_version 0.2.0, (2) 각 criterion의 observation_protocol, (3) decision의 scope/compensation_policy/compensation_rationale와 threshold ID, (4) 각 gate scope, (5) criterion observation의 assessment_basis, (6) tests 계약·버전·기대 결과를 명시한다. 기존 자료로 확인되지 않은 관찰 기회·후속 질문·기록 완전성은 unknown으로 남긴다. 합성 fixed-level fixture에 provided를 추가할 때는 새로 명시한 시험 전제임을 밝힌다. 실제 자료의 불명확함을 자동으로 provided로 이관하지 않는다.

기존 판정·기대값·승인을 소급 변경하지 않는다. 규칙 변경에 의한 차이와 새 증거에 의한 차이를 분리한다. 새 정책의 인간 승인 전에도 가상 계산은 가능하지만 pending oracle은 통과가 아닌 잠정 관측이다.


## 8. v0.3 필수 계약 — 맥락·측정 대상·단계·적용성

이 절의 새 필드는 모두 규범이다. §2~§4의 기존 계산 의미를 유지하되 **구조 검증 → stage → 증거/적용성 preflight → 기존 계산** 순서를 따른다. 추가 필드가 없는 v0.2 JSON은 자동 호환되지 않는다. 기존 의미를 보존한 이관과 새 근거를 보완한 실험을 분리한다.

### 8.1 evaluation_context와 단계

rubric.evaluation_context는 `{stage_id, cutoff_at, applicability_frozen_at, allowed_uses, prohibited_transfers}`다. stage_id는 공통 ID 형식, 두 시각은 timezone을 포함한 ISO8601 문자열이고 applicability_frozen_at<=cutoff_at이다. 두 사용범위 배열은 한 개 이상의 비어 있지 않은 문자열이다. input.request_stage_id는 필수 ID다.

요청 단계가 stage_id와 다르면 out_of_scope이며 점수·판정을 반환하지 않는다. 같은 임계값을 다음 단계로 자동 이관하거나 단순히 stage_id만 바꿔 적용하지 않는다. 단계 전환 자체의 자동 규칙 엔진은 지원하지 않는다. 새로운 목적·기준·증거·권한의 인간 검토가 필요하다.

모든 결과의 decision_context는 evaluation_context 전체와 request_stage_id를 담는다. 구조 오류로 context가 해석되지 않을 때만 decision_context=null을 허용한다. 이 범위 표시는 허가·승인을 입증하지 않는다.

### 8.2 측정 대상과 observation_kind

construct.measurement_target은 다음 중 하나이고 interpretation_limit은 측정하지 않는 것·해석 한계를 적는 필수 문자열이다. criterion은 연결된 construct의 의미를 따른다. 서로 다른 측정 대상을 한 항목으로 숨겨 합치지 않으며, 복합 개념이면 분리 가능성과 배점 중복을 검토한다.

| measurement_target | 뜻 | observed에 허용하는 observation_kind |
|---|---|---|
| capability | 정해진 과제·조건에서 드러난 수행 능력 근거 | demonstrated_performance |
| evidence_support | 가설·선택을 지지/반박하는 현재 근거 | verified_support, verified_nonexecution |
| readiness | 준비·검증 활동의 현재 이행 수준 | verified_readiness, verified_nonexecution |
| outcome | 이미 발생한 결과의 관측 | verified_outcome |

assessment_basis.observation_kind를 필수로 추가한다. unknown은 기존 reason_code가 insufficient_observation이면 unavailable, unresolved_interpretation이면 unresolved다. conflicting은 conflicting, N/A는 not_applicable이다. status·측정 대상·kind가 맞지 않으면 invalid_input이다.

verified_nonexecution은 **검증 활동을 하지 않았다는 기록이 확인됨**을 뜻한다. 미수령/무기록이 아니다. evidence_support/readiness의 낮은 anchor가 이를 명시적으로 허용할 때만 해당 수준을 제안할 수 있다. 실제 시장 수요·사업 성과·개인의 잠재능력이 부정적이라는 뜻으로 확대하지 않는다. outcome에 nonexecution을 관측된 결과로 넣는 것은 금지한다. verified라는 이름은 입력 주장의 종류이지 자동 진위 검증이나 인간 승인 완료가 아니다.

partial_performance의 기존 코드와 구조 조건은 유지한다. capability에서는 부분 수행, readiness에서는 부분 준비, evidence_support에서는 부분 검증 근거라는 해석을 문서에 명시한다. 상위 근거 부재만으로 하위 수준을 확정하지 않는 원칙은 유지한다.

### 8.3 증거 맥락과 유효한 버전

각 criterion/gate의 evidence_context는 `{coverage_id, period_id, unit_id}`다. 대상 범위·관측 기간·정규화된 단위를 나타내는 비어 있지 않은 ID 문자열이다. 단위 환산이나 범위 해석은 실행하지 않는다.

evidence_record.context는 `{coverage_id, period_id, unit_id, version_id, effective_at, status, supersedes}`다. 앞의 ID는 문자열, effective_at은 timezone 포함 시각 또는 null, status는 active/superseded/unresolved, supersedes는 record ID 배열(없으면[])이다. effective_at=null이면 status=unresolved여야 한다. status는 해당 cutoff에서 확인한 사용 상태이며 사실 확인의 근거는 별도 검토 대상이다.

supersedes는 명시적인 대체 관계다. 대상은 같은 input에 있어야 하고 자기 참조·cycle을 금지한다. 대상 record.status는 superseded이며 coverage/period/unit이 같아야 한다. 양쪽 시각이 알려져 있으면 새 record가 더 과거일 수 없다. 위반은 invalid_input이다. 버전 번호나 날짜가 크다는 이유로 자동으로 최신 자료를 선택하지 않는다. 환산/범위 변환이 필요하면 별도 검토·정규화한 새 근거를 기록한다.

criterion/gate의 observation.evidence_refs 및 N/A의 applicability_basis.evidence_refs에 **실제로 참조한** record를 검사한다. 참조하지 않은 과거 record는 대체 관계를 설명하는 이력으로 보존할 수 있다. 같은 record가 여러 항목에 연결되면 각 기대 맥락과 모두 맞아야 한다.

아래 중 하나라도 있으면 context_review_required로 보류한다.

- 기대 coverage/period/unit과 불일치 → evidence_context_mismatch / reconcile_snapshot.
- status=superseded인 record를 사용 → evidence_superseded / use_active_version.
- status=unresolved 또는 날짜 미정 → evidence_context_unresolved / reconcile_snapshot.
- effective_at>cutoff_at → evidence_after_cutoff / use_cutoff_snapshot.

이 reason들의 source_type=evidence, source_id=record ID, scope=synthetic_session이다. 단위/범위가 같다는 표식만으로 실질적 비교 가능성이 입증되지는 않는다. 같은 시점·범위에서 내용이 충돌하는지는 기존 conflicting 및 인간/탐색 검토로 처리한다. 이 preflight는 자연어를 읽어 충돌을 자동 판별하지 않는다.

### 8.4 적용성의 사전 결정

status=not_applicable인 criterion observation에만 applicability_basis를 MUST로 추가하며, 다른 status에는 두지 않는다. 객체는 `{stage_id, determined_at, authority, decided_by, decision_ref, evidence_refs}`다. authority는 human_confirmed/synthetic_fixture/unconfirmed, 시각은 timezone 포함 ISO8601 또는 null, decided_by와 decision_ref는 문자열 또는 null, evidence_refs는 record ID 배열이다.

human_confirmed 또는 synthetic_fixture에는 시각·주체·decision_ref·한 개 이상의 실제 존재하는 record 참조가 필요하다. synthetic_fixture는 synthetic=true인 시험에만 쓸 수 있으며 **인간 승인이나 oracle 승인과 무관한 합성 전제**다. human_confirmed를 Agent가 발명해서는 안 된다. unconfirmed는 확인하지 못한 값을 null/[]로 남길 수 있다.

allow_not_applicable=false이면 기존대로 invalid_input이다. 허용된 항목이라도 아래는 context_review_required다.

| 조건 | code | next_action |
|---|---|---|
| authority=unconfirmed | applicability_unconfirmed | confirm_applicability |
| stage_id가 평가 단계와 다름 | applicability_stage_mismatch | define_new_stage |
| determined_at>applicability_frozen_at | applicability_late | establish_prior_scope |

source_type=criterion, source_id=criterion ID, scope=synthetic_case다. 통과하면 기존 exclude/needs_review·원배점 coverage·guard target 미확정 규칙을 적용한다. 사후 판단을 통과시키려고 시각을 소급 변경하지 않는다. rubric의 승인 상태가 실제 N/A 결정의 확인을 자동 대체하지 않는다.

### 8.5 preflight 결과와 우선순위

1. 구조 오류 → 기존 invalid_spec/invalid_input. decision_context를 추가하고 trace에 preflight_status를 남긴다.
2. stage 불일치 → run_status=out_of_scope, score/score_status/coverage/recommendation=null, 결과 maps·unresolved·blocked_scopes는 빈 값. reason은 stage_out_of_scope / execution / stage / synthetic_case / define_new_stage다.
3. 증거·적용성 미확인 → run_status=context_review_required, score=null, score_status=needs_review, coverage=null, recommendation=needs_review. 결과 maps·unresolved·blocked_scopes는 빈 값이고 모든 preflight reason을 반환한다. reason 순서는 criteria→gates, N/A 문제→각 refs 순서이며 같은 code/source는 중복하지 않는다.
4. ready → 기존 computed 계약과 gate 실패>미확인>threshold 우선순위를 적용하고 decision_context 및 preflight trace를 추가한다.

preflight가 준비되지 않으면 **gate 판정도 하지 않는다**. 이때 이미 낮은 level/false가 입력돼 있어도 서로 다른 snapshot을 섞어 blocked나추천으로 계산하지 않는다. 이는 단순 입력 검증 뒤 바로 계산하던 v0.2에 추가된 앞단 보류이며, ready인 입력의 기존 우선순위를 바꾸지 않는다. blocked_scopes는 실패를 실제 계산한 gate의 scope이므로 preflight 보류를 blocked로 표시하지 않는다.

### 8.6 이관과 주장 범위

원본을 보존하고 새 rubric 버전·spec0.3.0·test_suite_version0.3.0을 명시한다. 기존 evidence·level·status를 임의 재해석하지 않는다. 합성 고정 입력에 추가한 날짜/단위/target은 **새 시험 전제**로 분리해 기록한다. 실제 자료에 없는 날짜·효력·단위·N/A 권한은 unresolved/unconfirmed로 유지한다.

같은 원문에 맥락을 새로 보완한 결과는 새 정보가 추가된 비교다. 옛 자료만으로 AI 해석이 향상됐다는 근거가 아니다. 양적 근거의 기초 단위·가정과 utility 매핑, 재무 분석의 실제 실행 여부를 분리한다. 어떠한 통과도 실제 타당성·공정성·성과 예측력·사용 승인으로 확대하지 않는다.
