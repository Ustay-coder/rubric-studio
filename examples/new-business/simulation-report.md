# 신규사업8주파일럿 v0.3 실제 재시험

작성 시각: 2026-11-30T16:15:02.527399+09:00

rubric=new_business_pilot@0.2.0, spec0.3.0, suite=new_business_pilot_v03_tests@0.3.0. 모든기대값pending, rubric draft다.

## 수행 범위

전체business case는 37개이며 이중 결정론적 잠정관측36개, 단일AI의미탐색1개다. 면접의수에는 별도3개모서리조건suite가포함된다. 아래표는주suite의실제결과다. 정식통과/실패로집계하지않는다.

| test ID | rubric run_status | score | recommendation | 대표 reason | case 실행 |
|---|---|---:|---|---|---|
|baseline|computed|75|recommend|all_requirements_met|completed/provisional_observation|
|boundary_below|computed|73.75|not_recommended|threshold_not_met|completed/provisional_observation|
|boundary_above|computed|76.25|recommend|all_requirements_met|completed/provisional_observation|
|demand_guard|computed|85|not_recommended|threshold_not_met|completed/provisional_observation|
|economics_guard|computed|75|not_recommended|threshold_not_met|completed/provisional_observation|
|delivery_guard|computed|80|not_recommended|threshold_not_met|completed/provisional_observation|
|missing_demand|computed|null|needs_review|evidence_unknown|completed/provisional_observation|
|conflicting_economics|computed|null|needs_review|evidence_conflicting|completed/provisional_observation|
|negative_demand|computed|52.5|not_recommended|threshold_not_met|completed/provisional_observation|
|asset_not_applicable|context_review_required|null|needs_review|applicability_unconfirmed|completed/provisional_observation|
|asset_unknown|computed|null|needs_review|evidence_unknown|completed/provisional_observation|
|demand_invalid_na|invalid_input|null|None|invalid_input|completed/provisional_observation|
|budget_false|computed|100|blocked|case_gate_failed|completed/provisional_observation|
|budget_unknown|computed|100|needs_review|gate_unknown|completed/provisional_observation|
|packet_false|computed|100|blocked|session_gate_failed|completed/provisional_observation|
|both_gates_false|computed|100|blocked|case_gate_failed|completed/provisional_observation|
|failure_and_missing|computed|null|blocked|evidence_unknown|completed/provisional_observation|
|partial_delivery|computed|70|not_recommended|threshold_not_met|completed/provisional_observation|
|invalid_partial_no_probe|invalid_input|null|None|invalid_input|completed/provisional_observation|
|unresolved_version_scope|computed|null|needs_review|interpretation_unresolved|completed/provisional_observation|
|context_invariance|computed|75|recommend|all_requirements_met|completed/provisional_observation|
|demand_monotonicity|computed|[75, 82.5]|['recommend', 'recommend']|all_requirements_met|completed/provisional_observation|
|weight_sensitivity|computed|[78.75, 76.25, 73.75, 71.25, 68.75]|['recommend', 'recommend', 'not_recommended', 'not_recommended', 'not_recommended']|all_requirements_met|completed/provisional_observation|
|baseline_replay|computed|[75, 75]|['recommend', 'recommend']|all_requirements_met|completed/provisional_observation|
|semantic_reading|AI단일의미탐색|수준확정없음|없음|원문유지·추가증거없음|completed/observation_only|
|v03_future_evidence|context_review_required|null|needs_review|evidence_after_cutoff|completed/provisional_observation|
|v03_unit_mismatch|context_review_required|null|needs_review|evidence_context_mismatch|completed/provisional_observation|
|v03_superseded_ref|context_review_required|null|needs_review|evidence_superseded|completed/provisional_observation|
|v03_active_replacement|computed|75|recommend|all_requirements_met|completed/provisional_observation|
|v03_wrong_target_kind|invalid_input|null|None|invalid_input|completed/provisional_observation|
|v03_stage_mismatch|out_of_scope|null|None|stage_out_of_scope|completed/provisional_observation|
|v03_preflight_before_gate|context_review_required|null|needs_review|evidence_context_mismatch|completed/provisional_observation|
|v03_na_prior_fixture|computed|75|recommend|all_requirements_met|completed/provisional_observation|
|v03_na_late|context_review_required|null|needs_review|applicability_late|completed/provisional_observation|
|v03_na_wrong_stage|context_review_required|null|needs_review|applicability_stage_mismatch|completed/provisional_observation|
|v03_verified_nonexecution|computed|67.5|not_recommended|threshold_not_met|completed/provisional_observation|
|v03_supersedes_cycle|invalid_input|null|None|invalid_input|completed/provisional_observation|

## 변경을 분리한 해석

기존 본문·관찰값·gate·배점·효용은 유지하고, 새stage/맥락/측정대상 메타데이터는 명시적합성전제로 추가했다. 원문에서 실제날짜·승인·확인을 추론해완료한것이아니다. 같은원문 AI검토는 byte단위로같은입력이며 수준을확정하지않았다.

원래적용제외에권한근거가없으면unconfirmed를유지했다. 사업의원래자산N/A는기존75/recommend에서context_review_required/score null로 바뀌었다. 면접의추가excluded_guard probe도이앞단으로이동했다. 사전범위기록을새로추가한synthetic_fixture는별도케이스이며인간승인이아니다.

기준일 이후/다른단위/폐기참조는context_review_required다. active대체본을명시적으로참조하는추가시험은75/recommend를유지한다. 실제로어느문서가옳은지·날짜/단위를추출했는지는검증하지않았다. 최신번호로자동선택하지않았다.

다른stage요청은out_of_scope로점수/판정을내지않는다. 잘못된kind는invalid_input이다. preflight미준비+gatefalse는먼저맥락보류이며ready조건에서기존gate우선순위는유지된다.

## 방법·한계

Python Fraction의기존v0.2산술코어를수정하지않고새0.3구조/맥락preflight를앞에붙였다. 실행기hash·Python버전·시각·전체입력·임시weight snapshot·정확한분수/threshold비교는tests.json에기록했다. 단계별검사상태와테스트실행상태는다르며out_of_scope반환도case는completed일수있다.

각미승인정량/속성기대는사전에고정했고실행후맞춰고치지않았다. 배점민감도는가격·수요·현금흐름분석의실행이아니다. 실행코드는ZIP에배포하지않으므로이ZIP만으로동일실행기를복원할수없다. 데이터·규칙·원시출력은보존했다.

현재작성Agent의단일의미검토이며독립모델·인간채점·실증검증이없다. 세부모델버전/sampling은알수없어null이다. rubric/기대값승인, 실제문서진위·유효성, 타당성·공정성·성과예측력, 사용자범위이해는추가검토가필요하다.
