# 사업개발 담당자 면접 v0.3 재시험 시나리오

[기존 시나리오 원문](baseline/scenario-brief.md)을 보존했다. 이 파일은 새 맥락 전제를 설명하며 실제 날짜·승인·문서 진위를 원문에서 추론한 기록이 아니다. 원문 의미 탐색 입력은 이전 파일과 byte 단위로 같다.

현재 rubric은 bd_interview_design@0.3.0, spec0.3.0이다. stage=structured_interview, cutoff=2026-11-30T00:00:00+09:00, 적용성 동결시점=2026-11-29T00:00:00+09:00를 합성 시험 전제로 명시했다. 기존 배점·효용·guard는 유지했다. 새 데이터 필드는 관찰값 계산의 전제이며 실제 사람의 수행·실제 사업성과나 인간 승인 기록이 아니다.

기존 fixture의 status/level/본문/refs/gates/context를 보존하고 request_stage_id·증거 context·측정 대상에 맞는 observation_kind를 추가했다. 과거 N/A에 권한·시점·확인자료가 없으면 unconfirmed로 두었다. 별도로 추가한 synthetic_fixture N/A는 인간 승인이 아니며 원래 입력과 다른 근거 보완 실험이다.

이 시험에서만 현재 단계의 기준 동작을 검토한다. 다른 직무·다음 채용단계·전면 상용화·실제 집행 승인으로 확대하지 않는다. 모든 rubric과oracle은 draft/pending이며 현재 작성Agent의 시험이다. 독립모델·인간일치도·실증자료 검증은 수행하지 않았다.
