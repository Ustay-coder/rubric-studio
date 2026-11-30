# 신규사업8주파일럿 평가기준 — spec0.3 적용 초안

rubric `new_business_pilot@0.2.0` · draft/pending · final authority human

신규사업의 제한된 유상 파일럿 추진 검토 기준을 설계하고 예외 동작을 시험

실제 지원자 채점·사업투자·집행 결정에 사용하지 않는 합성 설계 사례다. [이번 이관 시나리오](scenario-brief.md)와 [보존한 원래 시나리오](baseline/scenario-brief.md)를 함께 본다.

## 단계·해석·계산 범위

stage=pilot_8_week, cutoff=2026-11-01T00:00:00+09:00, N/A동결=2026-10-01T00:00:00+09:00.

허용 사용: 합성8주파일럿 기준의 동작 검토

자동 이관 금지: 전면출시·후속투자·실제예산집행 승인으로 확대

aggregation=weighted_sum, compensation_policy=guarded_total, 원배점합100, min_coverage=0.9, display_decimals=2.

선택 근거: 수요utility75, 경제성50, 실행50 이상을 총점75와 함께 요구. 기존 자산10%는 사전 범위 제외만 허용하는 미승인 설계 가정

| threshold ID | target | 비교 | value |
|---|---|---|---:|
|total_min|total|gte|75|
|demand_support_min|demand_support|gte|75|
|economic_support_min|economic_support|gte|50|
|delivery_readiness_min|delivery_readiness|gte|50|

맥락 preflight가 ready일 때만 기존 가중합 `Σ(weight×utility)/observed 원배점합`을 계산한다. 미확인 criterion이 있으면 제외해 재정규화하지 않는다. 원배점 기준coverage를 쓰며, 적법한N/A만 정책에 따라 제외한다. threshold target인 제외 항목은 guard를 면제하지 않는다. 표시 반올림을 비교에 쓰지 않는다.

## 항목·측정 대상·증거·앵커

### 고객 수요 지지 근거 (demand_support, weight30)

**정의:** 목표 고객·가격·시점을 명시한 문제 확인과 지불/구매 행동이 사업 가설을 지지하는 정도

**construct / measurement_target:** market / evidence_support

**interpretation_limit:** 현재 자료의 지지 근거/준비도이며 미래 수요·수익·성공 확률의 측정이 아님

**목적 연결:** 다른 항목의 같은 근거를 중복 보상하지 않고 이 관점에서만 판단

**요청·관찰:** 목표 고객·문제·가격 조건과 실제 행동, 반대 사례를 포함한 검증 기록을 요청한다.

**중립 후속 확인:** 관심·LOI·유상 구매를 구분하고 가격·대상·기간·표본의 한계 및 미구매 이유를 확인한다.

**최소 기록:** 자료 요청/수령·문서 버전·기준일·대상/기간/단위·확인 질문과 응답·판단 구절·미확인 항목을 연결

**수준 선택:** 직접 근거는 level_supported. 문서 후속 확인으로 낮은 anchor의 부분 준비가 관찰되면 partial_performance. 미수령은 unknown, 동일 범위 상충은 conflicting, 해석 미확정은 unresolved_interpretation. 서로 다른 시점을 자동 충돌로 처리하지 않음

**기대 증거 맥락:** {'coverage_id': 'demand_support_scope', 'period_id': 'pilot_8_weeks', 'unit_id': 'documented_evidence'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|같은 목표 고객·가격·기간의 완료된 검증에서 유상 수요 가설을 반박하는 행동 결과가 확인되고 현재 가설을 유지할 지지 근거가 확인되지 않음|
|l1/1|50|문제·초기 관심은 확인됐으나 후속 확인 기록에서 지불 의사 또는 구매 행동의 검증이 아직 초기 단계임이 확인됨|
|l2/2|75|대상·가격·기간을 고정한 유상 행동 근거가 존재하고 이탈·미구매 이유와 표본 한계를 함께 기록함|
|l3/3|100|앞 수준을 충족하고 별도 고객군/회차에서 반복 확인하며 반대 결과에 따른 가설 수정 조건을 정함|

**증거:** 목표 고객·문제·가격 조건과 실제 행동, 반대 사례를 포함한 검증 기록을 요청한다.

**충분성:** 기준일·버전·대상·기간·단위와 원문 위치가 식별되고 선택 anchor의 긍정/부정/부분 근거를 확인할 수 있음. 자료가 없으면 unknown

**확인:** 관심·LOI·유상 구매를 구분하고 가격·대상·기간·표본의 한계 및 미구매 이유를 확인한다.

**적용성:** 모든 신규사업 파일럿 검토에 적용

**누락 정책:** unknown/conflicting→needs_review, N/A→needs_review

### 경제성·하방 손실 근거 (economic_support, weight25)

**정의:** 동일한 기간·단위의 수입/비용 가정과 하방 손실 통제 근거가 파일럿 실행을 지지하는 정도

**construct / measurement_target:** economics / evidence_support

**interpretation_limit:** 현재 자료의 지지 근거/준비도이며 미래 수요·수익·성공 확률의 측정이 아님

**목적 연결:** 다른 항목의 같은 근거를 중복 보상하지 않고 이 관점에서만 판단

**요청·관찰:** 같은 8주 단위의 가격·수량·변동/고정 비용·하방 시나리오·손실 한도 산출표를 요청한다.

**중립 후속 확인:** 산출표 버전·기준일·포함 비용·대안 가정과 한도 초과 여부를 확인한다. 모르는 비용을 0으로 채우지 않는다.

**최소 기록:** 자료 요청/수령·문서 버전·기준일·대상/기간/단위·확인 질문과 응답·판단 구절·미확인 항목을 연결

**수준 선택:** 직접 근거는 level_supported. 문서 후속 확인으로 낮은 anchor의 부분 준비가 관찰되면 partial_performance. 미수령은 unknown, 동일 범위 상충은 conflicting, 해석 미확정은 unresolved_interpretation. 서로 다른 시점을 자동 충돌로 처리하지 않음

**기대 증거 맥락:** {'coverage_id': 'economic_support_scope', 'period_id': 'pilot_8_weeks', 'unit_id': 'krw_10000_per_8_weeks'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|동일 범위의 산출표에서 기준 시나리오 손실이 사전 손실 한도를 넘으며 현재 범위에서 통제할 근거가 없다고 확인됨|
|l1/1|50|비용·기간·단위는 확인되나 기준 시나리오가 손실이고 제한된 실험비로 수용 가능한 범위라는 근거만 존재함|
|l2/2|75|기준 시나리오의 수입/비용 근거가 정리되고 하방 손실이 사전 파일럿 한도 안에 있다는 계산과 가정이 제시됨|
|l3/3|100|앞 수준을 충족하고 핵심 가격/비용 가정의 교차 확인 및 민감도·중단 조건·재계산 책임을 명시함|

**증거:** 같은 8주 단위의 가격·수량·변동/고정 비용·하방 시나리오·손실 한도 산출표를 요청한다.

**충분성:** 기준일·버전·대상·기간·단위와 원문 위치가 식별되고 선택 anchor의 긍정/부정/부분 근거를 확인할 수 있음. 자료가 없으면 unknown

**확인:** 산출표 버전·기준일·포함 비용·대안 가정과 한도 초과 여부를 확인한다. 모르는 비용을 0으로 채우지 않는다.

**적용성:** 모든 신규사업 파일럿 검토에 적용

**누락 정책:** unknown/conflicting→needs_review, N/A→needs_review

### 파일럿 실행 준비 (delivery_readiness, weight20)

**정의:** 담당·일정·핵심 의존성과 학습/중단 절차를 실제로 준비한 정도

**construct / measurement_target:** delivery / readiness

**interpretation_limit:** 현재 자료의 지지 근거/준비도이며 미래 수요·수익·성공 확률의 측정이 아님

**목적 연결:** 다른 항목의 같은 근거를 중복 보상하지 않고 이 관점에서만 판단

**요청·관찰:** 8주 계획의 담당·일정·외부 의존성·관찰 지표·중단/수정 기준을 요청한다.

**중립 후속 확인:** 책임자 확인 기록과 미확정 의존성, 지연 대안, 다음 점검일을 확인한다.

**최소 기록:** 자료 요청/수령·문서 버전·기준일·대상/기간/단위·확인 질문과 응답·판단 구절·미확인 항목을 연결

**수준 선택:** 직접 근거는 level_supported. 문서 후속 확인으로 낮은 anchor의 부분 준비가 관찰되면 partial_performance. 미수령은 unknown, 동일 범위 상충은 conflicting, 해석 미확정은 unresolved_interpretation. 서로 다른 시점을 자동 충돌로 처리하지 않음

**기대 증거 맥락:** {'coverage_id': 'delivery_readiness_scope', 'period_id': 'pilot_8_weeks', 'unit_id': 'documented_evidence'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|계획 검토에서 핵심 수행 담당과 일정이 배정되지 않았고 현재 기간 내 수행할 수 없다는 기록이 확인됨|
|l1/1|50|담당과 주요 활동은 식별됐으나 문서 후속 확인에서 일부 핵심 의존성 또는 점검/중단 절차가 미확정임이 관찰됨|
|l2/2|75|담당·일정·핵심 의존성과 관찰 지표·점검/중단 절차가 연결된 실행 계획이 존재함|
|l3/3|100|앞 수준을 충족하고 병목 대안·전환 조건·학습 결과별 다음 단계와 책임을 명시함|

**증거:** 8주 계획의 담당·일정·외부 의존성·관찰 지표·중단/수정 기준을 요청한다.

**충분성:** 기준일·버전·대상·기간·단위와 원문 위치가 식별되고 선택 anchor의 긍정/부정/부분 근거를 확인할 수 있음. 자료가 없으면 unknown

**확인:** 책임자 확인 기록과 미확정 의존성, 지연 대안, 다음 점검일을 확인한다.

**적용성:** 모든 신규사업 파일럿 검토에 적용

**누락 정책:** unknown/conflicting→needs_review, N/A→needs_review

### 전략·기회비용 적합성 (strategic_fit, weight15)

**정의:** 이번 실험의 목표와 하지 않을 대안을 비교한 선택 근거의 적합성

**construct / measurement_target:** strategy / evidence_support

**interpretation_limit:** 현재 자료의 지지 근거/준비도이며 미래 수요·수익·성공 확률의 측정이 아님

**목적 연결:** 다른 항목의 같은 근거를 중복 보상하지 않고 이 관점에서만 판단

**요청·관찰:** 실험 목표, 대안 두 개, 사용 자원과 포기할 일의 비교표를 요청한다.

**중립 후속 확인:** 기관 명성·경영진 선호를 근거로 대신하지 말고 목표 연결과 기회비용·전환 조건을 확인한다.

**최소 기록:** 자료 요청/수령·문서 버전·기준일·대상/기간/단위·확인 질문과 응답·판단 구절·미확인 항목을 연결

**수준 선택:** 직접 근거는 level_supported. 문서 후속 확인으로 낮은 anchor의 부분 준비가 관찰되면 partial_performance. 미수령은 unknown, 동일 범위 상충은 conflicting, 해석 미확정은 unresolved_interpretation. 서로 다른 시점을 자동 충돌로 처리하지 않음

**기대 증거 맥락:** {'coverage_id': 'strategic_fit_scope', 'period_id': 'pilot_8_weeks', 'unit_id': 'documented_evidence'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|검토 기록에서 합의된 목표와 모순되고 더 적합한 대안을 포기할 근거가 없다고 확인됨|
|l1/1|50|목표와의 연결은 있으나 후속 확인에서도 비교 대안 또는 기회비용의 구체화가 일부 미완료임이 확인됨|
|l2/2|75|목표·대안·자원 기회비용을 비교하고 선택/보류 이유를 연결함|
|l3/3|100|앞 수준을 충족하고 가정 변화에 따른 전환 조건과 다음 단계의 목표를 구별함|

**증거:** 실험 목표, 대안 두 개, 사용 자원과 포기할 일의 비교표를 요청한다.

**충분성:** 기준일·버전·대상·기간·단위와 원문 위치가 식별되고 선택 anchor의 긍정/부정/부분 근거를 확인할 수 있음. 자료가 없으면 unknown

**확인:** 기관 명성·경영진 선호를 근거로 대신하지 말고 목표 연결과 기회비용·전환 조건을 확인한다.

**적용성:** 모든 신규사업 파일럿 검토에 적용

**누락 정책:** unknown/conflicting→needs_review, N/A→needs_review

### 기존 자산 활용 가능성 (asset_leverage, weight10)

**정의:** 기존 고객 접점·콘텐츠·업무 자산을 이번 파일럿에서 활용할 수 있다는 확인 수준

**construct / measurement_target:** assets / readiness

**interpretation_limit:** 현재 자료의 지지 근거/준비도이며 미래 수요·수익·성공 확률의 측정이 아님

**목적 연결:** 다른 항목의 같은 근거를 중복 보상하지 않고 이 관점에서만 판단

**요청·관찰:** 기존 자산을 활용하는 파일럿이면 사용 대상·접근 권한·비용·담당 확인 자료를 요청한다.

**중립 후속 확인:** 이미 확보한 자산과 희망 자산을 구별한다. 독립 실험으로 사전 범위에 자산 활용 목표가 없으면 그 범위 기록을 확인한다.

**최소 기록:** 자료 요청/수령·문서 버전·기준일·대상/기간/단위·확인 질문과 응답·판단 구절·미확인 항목을 연결

**수준 선택:** 직접 근거는 level_supported. 문서 후속 확인으로 낮은 anchor의 부분 준비가 관찰되면 partial_performance. 미수령은 unknown, 동일 범위 상충은 conflicting, 해석 미확정은 unresolved_interpretation. 서로 다른 시점을 자동 충돌로 처리하지 않음

**기대 증거 맥락:** {'coverage_id': 'asset_leverage_scope', 'period_id': 'pilot_8_weeks', 'unit_id': 'documented_evidence'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|활용을 전제로 한 자산이 현 범위에서 사용 불가능하다고 확인되고 대체 근거가 없음|
|l1/1|50|활용 자산은 식별됐으나 후속 확인에서 접근 또는 담당/비용 조건의 일부 미확정이 확인됨|
|l2/2|75|사용 대상·접근·담당·비용을 확인하고 파일럿 활용 계획을 연결함|
|l3/3|100|앞 수준을 충족하고 별도 사용 검증과 제한·대체 경로까지 기록함|

**증거:** 기존 자산을 활용하는 파일럿이면 사용 대상·접근 권한·비용·담당 확인 자료를 요청한다.

**충분성:** 기준일·버전·대상·기간·단위와 원문 위치가 식별되고 선택 anchor의 긍정/부정/부분 근거를 확인할 수 있음. 자료가 없으면 unknown

**확인:** 이미 확보한 자산과 희망 자산을 구별한다. 독립 실험으로 사전 범위에 자산 활용 목표가 없으면 그 범위 기록을 확인한다.

**적용성:** 사전에 정한 파일럿 범위에 기존 자산 활용 목표가 없다는 별도 검토 가능한 범위 기록이 있는 독립 실험만 제외 가능. 유리한 점수를 위한 사후 자기 선언은 불가

**누락 정책:** unknown/conflicting→needs_review, N/A→exclude

## 상태·관찰 종류·적용성

observed는 anchor 근거가 있는 관측이다. capability에는 demonstrated_performance, 근거지지에는 verified_support, 준비도에는 verified_readiness, 이미 발생한 결과에는 verified_outcome을 사용한다. 기록된 미실행 verified_nonexecution은 이를 정의한 근거지지/준비도 anchor에만 쓸 수 있다. 미래성과·잠재능력의 실패로 확대하지 않는다. verified라는 이름이 실제 검증·승인을 입증하지 않는다.

unknown은 자료 부재 unavailable 또는 해석 미확정 unresolved, conflicting은 같은 범위 상충, N/A는 not_applicable이다. partial_performance는 중립적 후속 확인·완전기록·낮은anchor를 요구한다. 자료 부재를0점으로 바꾸지 않는다. 문서형 사례의부분 준비와 면접의부분 수행은 같은 코드라도 해석을 구별한다.

N/A는 허용된 항목에서만 가능하다. applicability_basis의 stage·주체·시점·decision_ref·증거를 명시한다. 근거 없는 과거N/A는unconfirmed로 보류하며, 사후결정을 소급하지 않는다. 합성 fixture의 사전범위 확인은 인간승인·oracle승인과 다르다.

## 증거 preflight와 필수조건

각 record의 기대 범위·기간·단위가 맞고 cutoff에서active인 자료만 명시적으로 참조한다. 다른시점·버전이 자동충돌이거나 자동최신선택의 이유는 아니다. supersedes는 같은맥락의 명시적대체관계이며 자기참조/cycle을 금지한다. 자료진위·내용의충분성·환산은 자동검증하지 않는다.

| gate | scope | expected | 기대 맥락 | 근거 |
|---|---|---|---|---|
|pilot_budget_authorized|synthetic_case|True|{'coverage_id': 'pilot_budget_authorized_scope', 'period_id': 'pilot_8_weeks', 'unit_id': 'documented_evidence'}|가상 파일럿 한도 내 집행 권한 승인|
|review_packet_ready|synthetic_session|True|{'coverage_id': 'review_packet_ready_scope', 'period_id': 'pilot_8_weeks', 'unit_id': 'documented_evidence'}|검토 패킷의 기준일·범위·버전 정합|

예산/절차 등의 observed boolean을expected와 비교한다. unknown/conflicting/N/A gate는 미확인이다. ready인 입력에서는 gate실패→blocked, 미확인/coverage/null target→needs_review, 그 외 threshold AND→recommend/not_recommended다. 중단된scope와 source/reason/next_action을 모두 표시한다. 계산 가능한 점수는 진단용이다.

그 앞단에서 stage가 다르면out_of_scope이고 점수/판정은null이다. 맥락·사전적용성이 준비되지 않으면context_review_required, score null/needs_review다. 이때gate도판정하지 않아blocked_scopes=[]다. 서로다른snapshot을 섞어결격·추천을 계산하지 않으려는 v0.3의명시적추가정책이다.

모든 결과는decision_context에 현재stage·cutoff·허용사용·이관금지·요청stage를 담는다. next_action은검토설계용 안내이며 실패결과에 맞춰 기준을 자동변경하라는뜻이아니다.

## 승인·가정·미결 사항

출처는scenario_brief로 참조한 합성자료다. 실제 직무·사업을 검증한 표준이 아니다. approval_required=true, freeze_before_evaluation=true, 현재approval pending/by null/at null이다. 의미변경은새rubric버전draft와재승인이필요하다. tests참조는 new_business_pilot_v03_tests@0.3.0다.

기존 배점·효용·guard의인간적합성, 새measurement_target/맥락필드의사실성, stage사용범위와N/A권한, 각테스트기대값은인간검토가남았다. 실제타당성·공정성·성과예측력·인간평가자신뢰도는입증하지않았다.
