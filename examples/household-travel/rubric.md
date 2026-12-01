# 네 친구의 여행 숙소 선택 기준

초안 0.1.0 · 인간 승인 대기 · 합성 설계용

| 항목 | 배점 |
|---|---:|
| 가격의 적절성 | 45 |
| 이동의 편리함 | 25 |
| 공간과 분위기 | 30 |

총점 75 이상과 위치 효용 50 이상을 함께 요구한다. 성인 네 명 숙박·예산 이내·차량 한 대 주차는 필수 조건의 설계 제안이다. 미확인·상충은 보류하고 낮은 관찰과 구별한다. 앵커·증거·관찰 절차·맥락·산식은 rubric.json에 동일하게 담겼다. 전부 사용자 합의와 재검토 전의 예시이며 실제 숙소 선택에 대한 권고가 아니다.

## 전체 기준의 상세 값

이 표는 JSON의 모든 값을 보존한 읽기용 명세다. 편집 화면에서는 자연스러운 항목명과 펼쳐보기로 표시한다.

| 경로 | 값 |
|---|---|
| /spec_version | "0.3.0" |
| /metadata/id | "household_travel" |
| /metadata/version | "0.1.0" |
| /metadata/title | "네 친구의 여행 숙소 선택 기준" |
| /metadata/owner | "선택 기준 설계자 (가상 예제)" |
| /metadata/status | "draft" |
| /metadata/sources | [] |
| /objective/goal | "예약 전에 네 명이 합의할 숙소 선택 기준의 허점과 동작을 확인한다." |
| /objective/intended_use | "합성 숙소 정보로 기준을 설계·비교하는 가상 시험" |
| /objective/prohibited_uses/0 | "실제 숙소의 적합성을 자동 확정하거나 예약을 실행하는 용도" |
| /objective/success_definition | "필수 조건과 선호, 정보 부족을 구별하고 선택 기준을 설명할 수 있음" |
| /subject/type | "여행 숙소 기준" |
| /subject/unit | "가상의 숙소 정보 묶음" |
| /subject/context | "성인 네 명이 차량 한 대로 떠나는 가상 여행. 가격·위치·공간의 선호를 검토." |
| /constructs/0/id | "price_concept" |
| /constructs/0/name | "가격의 적절성" |
| /constructs/0/definition | "합의한 예산 안에서 가격에 만족하는 정도" |
| /constructs/0/rationale | "여행 구성원이 합의할 선택 기준의 제안" |
| /constructs/0/source_refs | [] |
| /constructs/0/measurement_target | "evidence_support" |
| /constructs/0/interpretation_limit | "현재 가상 정보가 선호를 지지하는 정도이며 실제 만족도나 품질 보증이 아님" |
| /constructs/1/id | "location_concept" |
| /constructs/1/name | "이동의 편리함" |
| /constructs/1/definition | "주요 방문지까지의 이동 조건이 계획에 맞는 정도" |
| /constructs/1/rationale | "여행 구성원이 합의할 선택 기준의 제안" |
| /constructs/1/source_refs | [] |
| /constructs/1/measurement_target | "evidence_support" |
| /constructs/1/interpretation_limit | "현재 가상 정보가 선호를 지지하는 정도이며 실제 만족도나 품질 보증이 아님" |
| /constructs/2/id | "space_concept" |
| /constructs/2/name | "공간과 분위기" |
| /constructs/2/definition | "합의한 공간 구성과 분위기를 자료가 뒷받침하는 정도" |
| /constructs/2/rationale | "여행 구성원이 합의할 선택 기준의 제안" |
| /constructs/2/source_refs | [] |
| /constructs/2/measurement_target | "evidence_support" |
| /constructs/2/interpretation_limit | "현재 가상 정보가 선호를 지지하는 정도이며 실제 만족도나 품질 보증이 아님" |
| /criteria/0/id | "price" |
| /criteria/0/name | "가격의 적절성" |
| /criteria/0/definition | "합의한 예산 안에서 가격에 만족하는 정도" |
| /criteria/0/construct_id | "price_concept" |
| /criteria/0/rationale | "필수 조건을 충족한 뒤 비교할 선호 항목의 제안" |
| /criteria/0/source_refs | [] |
| /criteria/0/evidence/0/id | "ev_price" |
| /criteria/0/evidence/0/description | "가격의 적절성에 관한 가상 자료" |
| /criteria/0/evidence/0/sufficient_when | "적용 기간과 범위가 맞는 자료에 선택한 수준의 근거가 있음" |
| /criteria/0/evidence/0/verification | "예산 대비 가격의 만족도를 근거로 설명함" |
| /criteria/0/evidence/0/source_refs | [] |
| /criteria/0/evidence_context/coverage_id | "price_scope" |
| /criteria/0/evidence_context/period_id | "trip_plan" |
| /criteria/0/evidence_context/unit_id | "synthetic_listing" |
| /criteria/0/observation_protocol/prompt | "가격의 적절성의 근거와 부족한 정보를 확인한다." |
| /criteria/0/observation_protocol/neutral_probe | "어떤 자료가 이 판단을 뒷받침하나요?" |
| /criteria/0/observation_protocol/minimum_record | "근거 위치, 정보 상태, 선택한 수준의 이유" |
| /criteria/0/observation_protocol/level_assignment_rule | "실제 저평가와 미확인을 구별하고 앵커에 맞는 고정 수준을 선택한다." |
| /criteria/0/assessment/method | "human_review" |
| /criteria/0/assessment/instructions | "이 화면에서는 합성 전제를 사용한다. 실제 자료 해석과 최종 선택은 사람이 한다." |
| /criteria/0/applicability/rule | "이번 여행의 모든 가상 숙소에 적용" |
| /criteria/0/applicability/allow_not_applicable | false |
| /criteria/0/scale/levels/0/id | "low" |
| /criteria/0/scale/levels/0/rank | 0 |
| /criteria/0/scale/levels/0/label | "요구에 미달" |
| /criteria/0/scale/levels/0/anchor | "자료에서 합의한 선호 조건의 미충족이 확인된다는 가정" |
| /criteria/0/scale/levels/0/utility | 0 |
| /criteria/0/scale/levels/1/id | "mid" |
| /criteria/0/scale/levels/1/rank | 1 |
| /criteria/0/scale/levels/1/label | "일부 충족" |
| /criteria/0/scale/levels/1/anchor | "일부 조건은 맞지만 확인된 한계가 있다는 가정" |
| /criteria/0/scale/levels/1/utility | 50 |
| /criteria/0/scale/levels/2/id | "high" |
| /criteria/0/scale/levels/2/rank | 2 |
| /criteria/0/scale/levels/2/label | "충분히 충족" |
| /criteria/0/scale/levels/2/anchor | "핵심 선호 조건을 충분히 뒷받침하는 자료가 있다는 가정" |
| /criteria/0/scale/levels/2/utility | 100 |
| /criteria/0/missing_policy/unknown | "needs_review" |
| /criteria/0/missing_policy/conflicting | "needs_review" |
| /criteria/0/missing_policy/not_applicable | "needs_review" |
| /criteria/0/weight | 45 |
| /criteria/1/id | "location" |
| /criteria/1/name | "이동의 편리함" |
| /criteria/1/definition | "주요 방문지까지의 이동 조건이 계획에 맞는 정도" |
| /criteria/1/construct_id | "location_concept" |
| /criteria/1/rationale | "필수 조건을 충족한 뒤 비교할 선호 항목의 제안" |
| /criteria/1/source_refs | [] |
| /criteria/1/evidence/0/id | "ev_location" |
| /criteria/1/evidence/0/description | "이동의 편리함에 관한 가상 자료" |
| /criteria/1/evidence/0/sufficient_when | "적용 기간과 범위가 맞는 자료에 선택한 수준의 근거가 있음" |
| /criteria/1/evidence/0/verification | "이동 경로와 시간을 확인한 가상 자료로 판단함" |
| /criteria/1/evidence/0/source_refs | [] |
| /criteria/1/evidence_context/coverage_id | "location_scope" |
| /criteria/1/evidence_context/period_id | "trip_plan" |
| /criteria/1/evidence_context/unit_id | "synthetic_listing" |
| /criteria/1/observation_protocol/prompt | "이동의 편리함의 근거와 부족한 정보를 확인한다." |
| /criteria/1/observation_protocol/neutral_probe | "어떤 자료가 이 판단을 뒷받침하나요?" |
| /criteria/1/observation_protocol/minimum_record | "근거 위치, 정보 상태, 선택한 수준의 이유" |
| /criteria/1/observation_protocol/level_assignment_rule | "실제 저평가와 미확인을 구별하고 앵커에 맞는 고정 수준을 선택한다." |
| /criteria/1/assessment/method | "human_review" |
| /criteria/1/assessment/instructions | "이 화면에서는 합성 전제를 사용한다. 실제 자료 해석과 최종 선택은 사람이 한다." |
| /criteria/1/applicability/rule | "이번 여행의 모든 가상 숙소에 적용" |
| /criteria/1/applicability/allow_not_applicable | false |
| /criteria/1/scale/levels/0/id | "low" |
| /criteria/1/scale/levels/0/rank | 0 |
| /criteria/1/scale/levels/0/label | "요구에 미달" |
| /criteria/1/scale/levels/0/anchor | "자료에서 합의한 선호 조건의 미충족이 확인된다는 가정" |
| /criteria/1/scale/levels/0/utility | 0 |
| /criteria/1/scale/levels/1/id | "mid" |
| /criteria/1/scale/levels/1/rank | 1 |
| /criteria/1/scale/levels/1/label | "일부 충족" |
| /criteria/1/scale/levels/1/anchor | "일부 조건은 맞지만 확인된 한계가 있다는 가정" |
| /criteria/1/scale/levels/1/utility | 50 |
| /criteria/1/scale/levels/2/id | "high" |
| /criteria/1/scale/levels/2/rank | 2 |
| /criteria/1/scale/levels/2/label | "충분히 충족" |
| /criteria/1/scale/levels/2/anchor | "핵심 선호 조건을 충분히 뒷받침하는 자료가 있다는 가정" |
| /criteria/1/scale/levels/2/utility | 100 |
| /criteria/1/missing_policy/unknown | "needs_review" |
| /criteria/1/missing_policy/conflicting | "needs_review" |
| /criteria/1/missing_policy/not_applicable | "needs_review" |
| /criteria/1/weight | 25 |
| /criteria/2/id | "space" |
| /criteria/2/name | "공간과 분위기" |
| /criteria/2/definition | "합의한 공간 구성과 분위기를 자료가 뒷받침하는 정도" |
| /criteria/2/construct_id | "space_concept" |
| /criteria/2/rationale | "필수 조건을 충족한 뒤 비교할 선호 항목의 제안" |
| /criteria/2/source_refs | [] |
| /criteria/2/evidence/0/id | "ev_space" |
| /criteria/2/evidence/0/description | "공간과 분위기에 관한 가상 자료" |
| /criteria/2/evidence/0/sufficient_when | "적용 기간과 범위가 맞는 자료에 선택한 수준의 근거가 있음" |
| /criteria/2/evidence/0/verification | "필요한 공간 구성과 선호를 나눠 판단함" |
| /criteria/2/evidence/0/source_refs | [] |
| /criteria/2/evidence_context/coverage_id | "space_scope" |
| /criteria/2/evidence_context/period_id | "trip_plan" |
| /criteria/2/evidence_context/unit_id | "synthetic_listing" |
| /criteria/2/observation_protocol/prompt | "공간과 분위기의 근거와 부족한 정보를 확인한다." |
| /criteria/2/observation_protocol/neutral_probe | "어떤 자료가 이 판단을 뒷받침하나요?" |
| /criteria/2/observation_protocol/minimum_record | "근거 위치, 정보 상태, 선택한 수준의 이유" |
| /criteria/2/observation_protocol/level_assignment_rule | "실제 저평가와 미확인을 구별하고 앵커에 맞는 고정 수준을 선택한다." |
| /criteria/2/assessment/method | "human_review" |
| /criteria/2/assessment/instructions | "이 화면에서는 합성 전제를 사용한다. 실제 자료 해석과 최종 선택은 사람이 한다." |
| /criteria/2/applicability/rule | "이번 여행의 모든 가상 숙소에 적용" |
| /criteria/2/applicability/allow_not_applicable | false |
| /criteria/2/scale/levels/0/id | "low" |
| /criteria/2/scale/levels/0/rank | 0 |
| /criteria/2/scale/levels/0/label | "요구에 미달" |
| /criteria/2/scale/levels/0/anchor | "자료에서 합의한 선호 조건의 미충족이 확인된다는 가정" |
| /criteria/2/scale/levels/0/utility | 0 |
| /criteria/2/scale/levels/1/id | "mid" |
| /criteria/2/scale/levels/1/rank | 1 |
| /criteria/2/scale/levels/1/label | "일부 충족" |
| /criteria/2/scale/levels/1/anchor | "일부 조건은 맞지만 확인된 한계가 있다는 가정" |
| /criteria/2/scale/levels/1/utility | 50 |
| /criteria/2/scale/levels/2/id | "high" |
| /criteria/2/scale/levels/2/rank | 2 |
| /criteria/2/scale/levels/2/label | "충분히 충족" |
| /criteria/2/scale/levels/2/anchor | "핵심 선호 조건을 충분히 뒷받침하는 자료가 있다는 가정" |
| /criteria/2/scale/levels/2/utility | 100 |
| /criteria/2/missing_policy/unknown | "needs_review" |
| /criteria/2/missing_policy/conflicting | "needs_review" |
| /criteria/2/missing_policy/not_applicable | "needs_review" |
| /criteria/2/weight | 30 |
| /constraints/0/id | "capacity" |
| /constraints/0/type | "hard_gate" |
| /constraints/0/description | "성인 네 명 숙박 가능" |
| /constraints/0/evidence/0/id | "ev_capacity" |
| /constraints/0/evidence/0/description | "성인 네 명 숙박 가능 여부에 관한 가상 기록" |
| /constraints/0/evidence/0/sufficient_when | "여행 조건과 같은 범위의 정보에 예/아니오가 명시됨" |
| /constraints/0/evidence/0/verification | "대상 인원·기간·요금 포함 범위를 따로 확인" |
| /constraints/0/evidence/0/source_refs | [] |
| /constraints/0/expected | true |
| /constraints/0/rationale | "합의가 필요한 비보상 조건의 예시이며 보편적 기준이 아님" |
| /constraints/0/source_refs | [] |
| /constraints/0/scope | "synthetic_case" |
| /constraints/0/evidence_context/coverage_id | "capacity_scope" |
| /constraints/0/evidence_context/period_id | "trip_plan" |
| /constraints/0/evidence_context/unit_id | "synthetic_listing" |
| /constraints/1/id | "budget" |
| /constraints/1/type | "hard_gate" |
| /constraints/1/description | "합의한 전체 예산 이내" |
| /constraints/1/evidence/0/id | "ev_budget" |
| /constraints/1/evidence/0/description | "합의한 전체 예산 이내 여부에 관한 가상 기록" |
| /constraints/1/evidence/0/sufficient_when | "여행 조건과 같은 범위의 정보에 예/아니오가 명시됨" |
| /constraints/1/evidence/0/verification | "대상 인원·기간·요금 포함 범위를 따로 확인" |
| /constraints/1/evidence/0/source_refs | [] |
| /constraints/1/expected | true |
| /constraints/1/rationale | "합의가 필요한 비보상 조건의 예시이며 보편적 기준이 아님" |
| /constraints/1/source_refs | [] |
| /constraints/1/scope | "synthetic_case" |
| /constraints/1/evidence_context/coverage_id | "budget_scope" |
| /constraints/1/evidence_context/period_id | "trip_plan" |
| /constraints/1/evidence_context/unit_id | "synthetic_listing" |
| /constraints/2/id | "parking" |
| /constraints/2/type | "hard_gate" |
| /constraints/2/description | "차량 한 대 주차 가능" |
| /constraints/2/evidence/0/id | "ev_parking" |
| /constraints/2/evidence/0/description | "차량 한 대 주차 가능 여부에 관한 가상 기록" |
| /constraints/2/evidence/0/sufficient_when | "여행 조건과 같은 범위의 정보에 예/아니오가 명시됨" |
| /constraints/2/evidence/0/verification | "대상 인원·기간·요금 포함 범위를 따로 확인" |
| /constraints/2/evidence/0/source_refs | [] |
| /constraints/2/expected | true |
| /constraints/2/rationale | "합의가 필요한 비보상 조건의 예시이며 보편적 기준이 아님" |
| /constraints/2/source_refs | [] |
| /constraints/2/scope | "synthetic_case" |
| /constraints/2/evidence_context/coverage_id | "parking_scope" |
| /constraints/2/evidence_context/period_id | "trip_plan" |
| /constraints/2/evidence_context/unit_id | "synthetic_listing" |
| /aggregation/method | "weighted_sum" |
| /aggregation/weight_total | 100 |
| /aggregation/na_policy | "renormalize" |
| /aggregation/min_coverage | 1 |
| /aggregation/display_decimals | 2 |
| /decision/mode | "advisory" |
| /decision/scope | "synthetic_case" |
| /decision/compensation_policy | "guarded_total" |
| /decision/compensation_rationale | "위치가 전혀 맞지 않는 경우 다른 고득점만으로 보상할지 확인하기 위한 초안" |
| /decision/thresholds/0/id | "total_min" |
| /decision/thresholds/0/target | "total" |
| /decision/thresholds/0/operator | "gte" |
| /decision/thresholds/0/value | 75 |
| /decision/thresholds/1/id | "location_min" |
| /decision/thresholds/1/target | "location" |
| /decision/thresholds/1/operator | "gte" |
| /decision/thresholds/1/value | 50 |
| /decision/combine | "all" |
| /decision/on_pass | "recommend" |
| /decision/on_fail | "not_recommended" |
| /decision/final_authority | "human" |
| /governance/approval_required | true |
| /governance/freeze_before_evaluation | true |
| /governance/approval/status | "pending" |
| /governance/approval/by | null |
| /governance/approval/at | null |
| /governance/approval/scope | "household_travel@0.1.0" |
| /governance/change_log | [] |
| /tests/suite_id | "household_travel_tests" |
| /tests/suite_version | "0.1.0" |
| /assumptions/0 | "여행 전 설계용 합성 예제. 배점·효용·최소 기준·주차 조건은 검토할 제안이며 사용자 승인 사실이 아님" |
| /assumptions/1 | "실제 숙소 자료·가격·예약 정보를 사용하지 않음" |
| /open_questions/0 | "위치의 최소 수준을 다른 선호로 보상하지 않는 데 모두 동의하나요?" |
| /open_questions/1 | "필수 조건의 예산 범위와 주차 요건을 어떻게 합의할까요?" |
| /evaluation_context/stage_id | "before_booking" |
| /evaluation_context/cutoff_at | "2026-12-01T00:00:00+09:00" |
| /evaluation_context/applicability_frozen_at | "2026-11-30T00:00:00+09:00" |
| /evaluation_context/allowed_uses/0 | "가상 숙소 사례의 기준 동작 검토" |
| /evaluation_context/prohibited_transfers/0 | "실제 숙소 선정·예약 결정 또는 다른 여행 조건으로 자동 이관" |
