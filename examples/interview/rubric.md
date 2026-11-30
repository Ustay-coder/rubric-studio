# 사업개발 담당자 면접 평가기준 — spec0.3 적용 초안

rubric `bd_interview_design@0.3.0` · draft/pending · final authority human

고객 발굴부터 파일럿 실행까지 담당할 직무의 평가기준을 평가 전에 설계·시험

실제 지원자 채점·사업투자·집행 결정에 사용하지 않는 합성 설계 사례다. [이번 이관 시나리오](scenario-brief.md)와 [보존한 원래 시나리오](baseline/scenario-brief.md)를 함께 본다.

## 단계·해석·계산 범위

stage=structured_interview, cutoff=2026-11-30T00:00:00+09:00, N/A동결=2026-11-29T00:00:00+09:00.

허용 사용: 합성 면접 기준의 동작 검토

자동 이관 금지: 실제지원자 채용결정·다른직무/평가단계로 자동이관

aggregation=weighted_sum, compensation_policy=guarded_total, 원배점합100, min_coverage=1, display_decimals=2.

선택 근거: 고객 이해와 실행의 확인된 낮은 수행을 다른 항목으로 보상하지 않되 원래 총점75 기준을 유지하는 미승인 설계 제안

| threshold ID | target | 비교 | value |
|---|---|---|---:|
|total_min|total|gte|75|
|customer_min|customer_understanding|gte|75|
|execution_min|execution_planning|gte|75|

맥락 preflight가 ready일 때만 기존 가중합 `Σ(weight×utility)/observed 원배점합`을 계산한다. 미확인 criterion이 있으면 제외해 재정규화하지 않는다. 원배점 기준coverage를 쓰며, 적법한N/A만 정책에 따라 제외한다. threshold target인 제외 항목은 guard를 면제하지 않는다. 표시 반올림을 비교에 쓰지 않는다.

## 항목·측정 대상·증거·앵커

### 고객 문제 이해 (customer_understanding, weight25)

**정의:** 사용자·구매 의사결정자·현행 업무와 문제 영향을 구분하고 확인하는 능력

**construct / measurement_target:** customer / capability

**interpretation_limit:** 현재 합성 과제에서 관찰한 수행 근거이며 실제 직무성과 예측이 아님

**목적 연결:** 질문에 대한 근거를 이 항목 관점에서만 평가하며 같은 표현을 다른 항목에 중복 가점하지 않음

**요청·관찰:** 가상 고객의 사용자·구매자, 문제와 영향, 추가 확인 질문을 제시해 주세요.

**중립 후속 확인:** 그 판단의 근거와 아직 확인하지 못한 부분을 구체적으로 설명해 주세요.

**최소 기록:** 제공한 과제·질문, 응답 원문/행동, 후속 확인 제공 여부, 선택 anchor의 행동 근거와 남은 불확실성을 연결

**수준 선택:** 명확한 직접 근거는 level_supported. 후속 확인 후 충분한 기록에 낮은 anchor의 행동이 드러나면 partial_performance. 자료 부재는 unknown, 충분해도 해석 불확정은 unresolved_interpretation. 낮은 수준은 상위 근거 부재만으로 확정하지 않음

**기대 증거 맥락:** {'coverage_id': 'customer_understanding_scope', 'period_id': 'interview_session', 'unit_id': 'structured_response'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|제시된 고객의 문제를 확인하지 않았다고 명시하고, 사용자와 구매자가 다를 수 있음을 부정함|
|l1/1|50|공통 과제와 중립 후속 확인 기록에서 표면적 불편 또는 사용자 역할만 식별하고 구매자·문제 영향을 구체화하지 못한 수행이 관찰됨|
|l2/2|75|사용자·구매자의 역할과 문제 영향을 구분하며, 불확실한 점을 확인할 구체적 질문을 제시함|
|l3/3|100|앞 수준을 충족하고 대안 원인·반대 증거 및 실제 업무 관찰로 가정을 수정할 조건을 제시함|

**증거:** 동일 가상 과제에 대한 해당 질문·중립적 후속 질문과 응답 기록

**충분성:** 질문·응답·판단 근거가 연결되고 해당 anchor를 뒷받침하는 발언 또는 행동이 확인됨. 무응답·기록 부재만으로 낮은 수준을 확정하지 않음

**확인:** 가상 응답의 정확한 구절과 맥락을 기록. 상충 발언은 conflicting, 관찰 불충분은 unknown. 경험담 또는 동일 과제 풀이 모두 허용

**적용성:** 동일한 직무·과제의 모든 가상 세션에 적용

**누락 정책:** unknown/conflicting→needs_review, N/A→needs_review

### 사업기회 판단 (opportunity_judgment, weight20)

**정의:** 고객 문제 이해를 입력으로 삼아 제한된 자원에서 기회와 비용을 비교하는 능력

**construct / measurement_target:** opportunity / capability

**interpretation_limit:** 현재 합성 과제에서 관찰한 수행 근거이며 실제 직무성과 예측이 아님

**목적 연결:** 질문에 대한 근거를 이 항목 관점에서만 평가하며 같은 표현을 다른 항목에 중복 가점하지 않음

**요청·관찰:** 어느 가상 고객부터 접근할지, 보류할 대안과 전환 조건을 설명해 주세요.

**중립 후속 확인:** 그 판단의 근거와 아직 확인하지 못한 부분을 구체적으로 설명해 주세요.

**최소 기록:** 제공한 과제·질문, 응답 원문/행동, 후속 확인 제공 여부, 선택 anchor의 행동 근거와 남은 불확실성을 연결

**수준 선택:** 명확한 직접 근거는 level_supported. 후속 확인 후 충분한 기록에 낮은 anchor의 행동이 드러나면 partial_performance. 자료 부재는 unknown, 충분해도 해석 불확정은 unresolved_interpretation. 낮은 수준은 상위 근거 부재만으로 확정하지 않음

**기대 증거 맥락:** {'coverage_id': 'opportunity_judgment_scope', 'period_id': 'interview_session', 'unit_id': 'structured_response'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|주어진 문제·자원 제약을 고려하지 않겠다고 명시하고 유명 고객이라는 이유만으로 기회를 선택함|
|l1/1|50|공통 과제와 중립 후속 확인 기록에서 대안을 선택하나 비교 가정·기회비용을 구체화하지 못한 수행이 관찰됨|
|l2/2|75|두 대안을 고객 가치·접근 가능성·자원 부담으로 비교하고 핵심 가정과 보류 이유를 제시함|
|l3/3|100|앞 수준을 충족하고 가정 변화에 따른 선택 전환 조건과 하지 않을 일의 기회비용을 설명함|

**증거:** 동일 가상 과제에 대한 해당 질문·중립적 후속 질문과 응답 기록

**충분성:** 질문·응답·판단 근거가 연결되고 해당 anchor를 뒷받침하는 발언 또는 행동이 확인됨. 무응답·기록 부재만으로 낮은 수준을 확정하지 않음

**확인:** 가상 응답의 정확한 구절과 맥락을 기록. 상충 발언은 conflicting, 관찰 불충분은 unknown. 경험담 또는 동일 과제 풀이 모두 허용

**적용성:** 동일한 직무·과제의 모든 가상 세션에 적용

**누락 정책:** unknown/conflicting→needs_review, N/A→needs_review

### 사업가설 검증 (hypothesis_testing, weight20)

**정의:** 사업 가설에 대한 반증 가능한 검증과 학습 기준을 사전에 설계하는 능력

**construct / measurement_target:** experimentation / capability

**interpretation_limit:** 현재 합성 과제에서 관찰한 수행 근거이며 실제 직무성과 예측이 아님

**목적 연결:** 질문에 대한 근거를 이 항목 관점에서만 평가하며 같은 표현을 다른 항목에 중복 가점하지 않음

**요청·관찰:** 2주 안에 검증할 가설 하나, 관찰 지표, 중단·수정 기준을 정해 주세요.

**중립 후속 확인:** 그 판단의 근거와 아직 확인하지 못한 부분을 구체적으로 설명해 주세요.

**최소 기록:** 제공한 과제·질문, 응답 원문/행동, 후속 확인 제공 여부, 선택 anchor의 행동 근거와 남은 불확실성을 연결

**수준 선택:** 명확한 직접 근거는 level_supported. 후속 확인 후 충분한 기록에 낮은 anchor의 행동이 드러나면 partial_performance. 자료 부재는 unknown, 충분해도 해석 불확정은 unresolved_interpretation. 낮은 수준은 상위 근거 부재만으로 확정하지 않음

**기대 증거 맥락:** {'coverage_id': 'hypothesis_testing_scope', 'period_id': 'interview_session', 'unit_id': 'structured_response'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|반대 증거를 검토하지 않겠다고 명시하고 원하는 결론에 맞춰 성공 기준을 사후 변경하겠다고 설명함|
|l1/1|50|공통 과제와 중립 후속 확인 기록에서 활동·긍정 반응을 제시하나 반증 조건·사전 성공 기준을 구체화하지 못한 수행이 관찰됨|
|l2/2|75|검증할 가설·대상·방법·관찰 지표와 사전 중단 또는 수정 기준을 연결함|
|l3/3|100|앞 수준을 충족하고 대안 설명·표본 편중·측정 한계를 점검하며 학습 결과별 다음 행동을 구분함|

**증거:** 동일 가상 과제에 대한 해당 질문·중립적 후속 질문과 응답 기록

**충분성:** 질문·응답·판단 근거가 연결되고 해당 anchor를 뒷받침하는 발언 또는 행동이 확인됨. 무응답·기록 부재만으로 낮은 수준을 확정하지 않음

**확인:** 가상 응답의 정확한 구절과 맥락을 기록. 상충 발언은 conflicting, 관찰 불충분은 unknown. 경험담 또는 동일 과제 풀이 모두 허용

**적용성:** 동일한 직무·과제의 모든 가상 세션에 적용

**누락 정책:** unknown/conflicting→needs_review, N/A→needs_review

### 협업·실행 설계 (execution_planning, weight25)

**정의:** 의사결정된 검증안을 담당·일정·의존성과 후속 행동으로 구체화하는 능력

**construct / measurement_target:** execution / capability

**interpretation_limit:** 현재 합성 과제에서 관찰한 수행 근거이며 실제 직무성과 예측이 아님

**목적 연결:** 질문에 대한 근거를 이 항목 관점에서만 평가하며 같은 표현을 다른 항목에 중복 가점하지 않음

**요청·관찰:** 소규모 파일럿을 실행할 담당·일정·협업 의존성과 지연 대응을 설명해 주세요.

**중립 후속 확인:** 그 판단의 근거와 아직 확인하지 못한 부분을 구체적으로 설명해 주세요.

**최소 기록:** 제공한 과제·질문, 응답 원문/행동, 후속 확인 제공 여부, 선택 anchor의 행동 근거와 남은 불확실성을 연결

**수준 선택:** 명확한 직접 근거는 level_supported. 후속 확인 후 충분한 기록에 낮은 anchor의 행동이 드러나면 partial_performance. 자료 부재는 unknown, 충분해도 해석 불확정은 unresolved_interpretation. 낮은 수준은 상위 근거 부재만으로 확정하지 않음

**기대 증거 맥락:** {'coverage_id': 'execution_planning_scope', 'period_id': 'interview_session', 'unit_id': 'structured_response'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|실행 담당·일정·후속 확인을 정하지 않겠다고 명시하며 상대가 알아서 진행할 것으로 가정함|
|l1/1|50|공통 과제와 중립 후속 확인 기록에서 활동 목록을 제시하나 담당·의존성·후속 확인을 구체화하지 못한 수행이 관찰됨|
|l2/2|75|담당·일정·외부 의존성과 후속 확인을 연결한 실행 계획을 제시함|
|l3/3|100|앞 수준을 충족하고 병목·지연 시 대안·이관 조건 및 결과 공유 책임까지 구체화함|

**증거:** 동일 가상 과제에 대한 해당 질문·중립적 후속 질문과 응답 기록

**충분성:** 질문·응답·판단 근거가 연결되고 해당 anchor를 뒷받침하는 발언 또는 행동이 확인됨. 무응답·기록 부재만으로 낮은 수준을 확정하지 않음

**확인:** 가상 응답의 정확한 구절과 맥락을 기록. 상충 발언은 conflicting, 관찰 불충분은 unknown. 경험담 또는 동일 과제 풀이 모두 허용

**적용성:** 동일한 직무·과제의 모든 가상 세션에 적용

**누락 정책:** unknown/conflicting→needs_review, N/A→needs_review

### 직무 관련 의사소통 (business_communication, weight10)

**정의:** 사실·가정·요청을 구별하고 상대와 이해 및 다음 행동을 확인하는 능력

**construct / measurement_target:** communication / capability

**interpretation_limit:** 현재 합성 과제에서 관찰한 수행 근거이며 실제 직무성과 예측이 아님

**목적 연결:** 질문에 대한 근거를 이 항목 관점에서만 평가하며 같은 표현을 다른 항목에 중복 가점하지 않음

**요청·관찰:** 고객 담당자에게 보낼 1분 요약과 다음 확인 요청을 제시해 주세요.

**중립 후속 확인:** 그 판단의 근거와 아직 확인하지 못한 부분을 구체적으로 설명해 주세요.

**최소 기록:** 제공한 과제·질문, 응답 원문/행동, 후속 확인 제공 여부, 선택 anchor의 행동 근거와 남은 불확실성을 연결

**수준 선택:** 명확한 직접 근거는 level_supported. 후속 확인 후 충분한 기록에 낮은 anchor의 행동이 드러나면 partial_performance. 자료 부재는 unknown, 충분해도 해석 불확정은 unresolved_interpretation. 낮은 수준은 상위 근거 부재만으로 확정하지 않음

**기대 증거 맥락:** {'coverage_id': 'business_communication_scope', 'period_id': 'interview_session', 'unit_id': 'structured_response'}

| level/rank | utility | anchor |
|---|---:|---|
|l0/0|0|사실과 추정을 구별하지 않겠다고 명시하고 상대 이해 확인·요청 정리를 거부함|
|l1/1|50|공통 과제와 중립 후속 확인 기록에서 전달 내용은 있으나 사실·가정·요청의 구분이나 이해 확인을 구체화하지 못한 수행이 관찰됨|
|l2/2|75|핵심 사실·가정·요청을 구분하고 상대의 이해와 다음 행동을 확인함|
|l3/3|100|앞 수준을 충족하고 상대 역할에 맞춰 요약을 조정하며 오해 가능성과 답변에 따른 다음 확인을 명시함|

**증거:** 동일 가상 과제에 대한 해당 질문·중립적 후속 질문과 응답 기록

**충분성:** 질문·응답·판단 근거가 연결되고 해당 anchor를 뒷받침하는 발언 또는 행동이 확인됨. 무응답·기록 부재만으로 낮은 수준을 확정하지 않음

**확인:** 가상 응답의 정확한 구절과 맥락을 기록. 상충 발언은 conflicting, 관찰 불충분은 unknown. 경험담 또는 동일 과제 풀이 모두 허용

**적용성:** 동일한 직무·과제의 모든 가상 세션에 적용

**누락 정책:** unknown/conflicting→needs_review, N/A→needs_review

## 상태·관찰 종류·적용성

observed는 anchor 근거가 있는 관측이다. capability에는 demonstrated_performance, 근거지지에는 verified_support, 준비도에는 verified_readiness, 이미 발생한 결과에는 verified_outcome을 사용한다. 기록된 미실행 verified_nonexecution은 이를 정의한 근거지지/준비도 anchor에만 쓸 수 있다. 미래성과·잠재능력의 실패로 확대하지 않는다. verified라는 이름이 실제 검증·승인을 입증하지 않는다.

unknown은 자료 부재 unavailable 또는 해석 미확정 unresolved, conflicting은 같은 범위 상충, N/A는 not_applicable이다. partial_performance는 중립적 후속 확인·완전기록·낮은anchor를 요구한다. 자료 부재를0점으로 바꾸지 않는다. 문서형 사례의부분 준비와 면접의부분 수행은 같은 코드라도 해석을 구별한다.

N/A는 허용된 항목에서만 가능하다. applicability_basis의 stage·주체·시점·decision_ref·증거를 명시한다. 근거 없는 과거N/A는unconfirmed로 보류하며, 사후결정을 소급하지 않는다. 합성 fixture의 사전범위 확인은 인간승인·oracle승인과 다르다.

## 증거 preflight와 필수조건

각 record의 기대 범위·기간·단위가 맞고 cutoff에서active인 자료만 명시적으로 참조한다. 다른시점·버전이 자동충돌이거나 자동최신선택의 이유는 아니다. supersedes는 같은맥락의 명시적대체관계이며 자기참조/cycle을 금지한다. 자료진위·내용의충분성·환산은 자동검증하지 않는다.

| gate | scope | expected | 기대 맥락 | 근거 |
|---|---|---|---|---|
|session_protocol|synthetic_session|True|{'coverage_id': 'session_protocol_scope', 'period_id': 'interview_session', 'unit_id': 'structured_response'}|해당 가상 세션에서 공통 과제·핵심 정보·사전 합의한 응답 기회가 제공되었는가|

예산/절차 등의 observed boolean을expected와 비교한다. unknown/conflicting/N/A gate는 미확인이다. ready인 입력에서는 gate실패→blocked, 미확인/coverage/null target→needs_review, 그 외 threshold AND→recommend/not_recommended다. 중단된scope와 source/reason/next_action을 모두 표시한다. 계산 가능한 점수는 진단용이다.

그 앞단에서 stage가 다르면out_of_scope이고 점수/판정은null이다. 맥락·사전적용성이 준비되지 않으면context_review_required, score null/needs_review다. 이때gate도판정하지 않아blocked_scopes=[]다. 서로다른snapshot을 섞어결격·추천을 계산하지 않으려는 v0.3의명시적추가정책이다.

모든 결과는decision_context에 현재stage·cutoff·허용사용·이관금지·요청stage를 담는다. next_action은검토설계용 안내이며 실패결과에 맞춰 기준을 자동변경하라는뜻이아니다.

## 승인·가정·미결 사항

출처는scenario_brief로 참조한 합성자료다. 실제 직무·사업을 검증한 표준이 아니다. approval_required=true, freeze_before_evaluation=true, 현재approval pending/by null/at null이다. 의미변경은새rubric버전draft와재승인이필요하다. tests참조는 bd_interview_design_v03_tests@0.3.0다.

기존 배점·효용·guard의인간적합성, 새measurement_target/맥락필드의사실성, stage사용범위와N/A권한, 각테스트기대값은인간검토가남았다. 실제타당성·공정성·성과예측력·인간평가자신뢰도는입증하지않았다.
