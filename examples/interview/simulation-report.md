# 사업개발 담당자 면접 v0.3 실제 재시험

작성 시각: 2026-11-30T16:15:02.527399+09:00

rubric=bd_interview_design@0.3.0, spec0.3.0, suite=bd_interview_design_v03_tests@0.3.0. 모든기대값pending, rubric draft다.

## 수행 범위

전체interview case는 35개이며 이중 결정론적 잠정관측34개, 단일AI의미탐색1개다. 면접의수에는 별도3개모서리조건suite가포함된다. 아래표는주suite의실제결과다. 정식통과/실패로집계하지않는다.

| test ID | rubric run_status | score | recommendation | 대표 reason | case 실행 |
|---|---|---:|---|---|---|
|baseline_regression|computed|75|recommend|all_requirements_met|completed/provisional_observation|
|boundary_below|computed|73.75|not_recommended|threshold_not_met|completed/provisional_observation|
|boundary_equal|computed|75|recommend|all_requirements_met|completed/provisional_observation|
|boundary_above|computed|76.25|recommend|all_requirements_met|completed/provisional_observation|
|missing_customer|computed|null|needs_review|evidence_unknown|completed/provisional_observation|
|conflicting_customer|computed|null|needs_review|evidence_conflicting|completed/provisional_observation|
|negative_customer|computed|56.25|not_recommended|threshold_not_met|completed/provisional_observation|
|invalid_customer_na|invalid_input|null|None|invalid_input|completed/provisional_observation|
|gate_false|computed|100|blocked|session_gate_failed|completed/provisional_observation|
|gate_unknown|computed|100|needs_review|gate_unknown|completed/provisional_observation|
|gate_false_with_missing|computed|null|blocked|evidence_unknown|completed/provisional_observation|
|context_invariance|computed|75|recommend|all_requirements_met|completed/provisional_observation|
|customer_monotonicity|computed|[75, 81.25]|['recommend', 'recommend']|all_requirements_met|completed/provisional_observation|
|compensation_probe|computed|75|not_recommended|threshold_not_met|completed/provisional_observation|
|weight_sensitivity|computed|[85, 80, 75, 70, 65]|['not_recommended', 'not_recommended', 'not_recommended', 'not_recommended', 'not_recommended']|threshold_not_met|completed/provisional_observation|
|semantic_reading|AI단일의미탐색|수준확정없음|없음|원문유지·추가증거없음|completed/observation_only|
|execution_floor|computed|75|not_recommended|threshold_not_met|completed/provisional_observation|
|partial_after_probe|computed|68.75|not_recommended|threshold_not_met|completed/provisional_observation|
|partial_without_observation|computed|null|needs_review|evidence_unknown|completed/provisional_observation|
|invalid_partial_no_probe|invalid_input|null|None|invalid_input|completed/provisional_observation|
|invalid_observed_missing_record|invalid_input|null|None|invalid_input|completed/provisional_observation|
|unresolved_complete|computed|null|needs_review|interpretation_unresolved|completed/provisional_observation|
|gate_not_applicable|computed|75|needs_review|gate_not_applicable|completed/provisional_observation|
|invalid_policy|invalid_spec|null|None|invalid_spec|completed/provisional_observation|
|invalid_scope|invalid_spec|null|None|invalid_spec|completed/provisional_observation|
|v03_future_evidence|context_review_required|null|needs_review|evidence_after_cutoff|completed/provisional_observation|
|v03_unit_mismatch|context_review_required|null|needs_review|evidence_context_mismatch|completed/provisional_observation|
|v03_superseded_ref|context_review_required|null|needs_review|evidence_superseded|completed/provisional_observation|
|v03_active_replacement|computed|75|recommend|all_requirements_met|completed/provisional_observation|
|v03_wrong_target_kind|invalid_input|null|None|invalid_input|completed/provisional_observation|
|v03_stage_mismatch|out_of_scope|null|None|stage_out_of_scope|completed/provisional_observation|
|v03_preflight_before_gate|context_review_required|null|needs_review|evidence_context_mismatch|completed/provisional_observation|

## 변경을 분리한 해석

기존 본문·관찰값·gate·배점·효용은 유지하고, 새stage/맥락/측정대상 메타데이터는 명시적합성전제로 추가했다. 원문에서 실제날짜·승인·확인을 추론해완료한것이아니다. 같은원문 AI검토는 byte단위로같은입력이며 수준을확정하지않았다.

원래적용제외에권한근거가없으면unconfirmed를유지했다. 사업의원래자산N/A는기존75/recommend에서context_review_required/score null로 바뀌었다. 면접의추가excluded_guard probe도이앞단으로이동했다. 사전범위기록을새로추가한synthetic_fixture는별도케이스이며인간승인이아니다.

기준일 이후/다른단위/폐기참조는context_review_required다. active대체본을명시적으로참조하는추가시험은75/recommend를유지한다. 실제로어느문서가옳은지·날짜/단위를추출했는지는검증하지않았다. 최신번호로자동선택하지않았다.

다른stage요청은out_of_scope로점수/판정을내지않는다. 잘못된kind는invalid_input이다. preflight미준비+gatefalse는먼저맥락보류이며ready조건에서기존gate우선순위는유지된다.

## 방법·한계

Python Fraction의기존v0.2산술코어를수정하지않고새0.3구조/맥락preflight를앞에붙였다. 실행기hash·Python버전·시각·전체입력·임시weight snapshot·정확한분수/threshold비교는tests.json에기록했다. 단계별검사상태와테스트실행상태는다르며out_of_scope반환도case는completed일수있다.

각미승인정량/속성기대는사전에고정했고실행후맞춰고치지않았다. 배점민감도는가격·수요·현금흐름분석의실행이아니다. 실행코드는ZIP에배포하지않으므로이ZIP만으로동일실행기를복원할수없다. 데이터·규칙·원시출력은보존했다.

현재작성Agent의단일의미검토이며독립모델·인간채점·실증검증이없다. 세부모델버전/sampling은알수없어null이다. rubric/기대값승인, 실제문서진위·유효성, 타당성·공정성·성과예측력, 사용자범위이해는추가검토가필요하다.
