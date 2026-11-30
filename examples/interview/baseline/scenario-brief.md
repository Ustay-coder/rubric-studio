# v0.2 동일 면접 사례 재시험

[이전 합성 직무·공통 과제](baseline/scenario-brief.md)를 유지한다. 평가 대상은 실제 지원자가 아닌 합성 응답 묶음이다. 직무·질문 시간·고객 A/B의 정보와 배점·utility는 기존 가정이다.

이번 변경은 총점75와 고객 이해·실행 utility75를 모두 요구하는 정책, 관찰 절차·assessment_basis, gate scope·이유·후속 행동이다. 인간 승인 요청 없이 되돌릴 수 있는 개정·가상 실행을 진행하며 모든 승인 상태는 pending이다. 이 변경 요청 자체를 개별 최소 기준·기대값의 승인으로 해석하지 않는다.

원래12개 fixed-level fixture의 level/status/evidence/gates/context는 그대로 복사했다. 변경은 rubric_version과 새 assessment_basis다. provided/complete는 고정된 합성 관측값의 계산 전제를 명시한 것이며 실제 면접의 관찰 사실을 발명한 것이 아니다. 같은 원문 의미검토3개는 semantic-cases.md를 byte 단위로 동일하게 유지했다.

후속 질문·기록을 추가한 부분 수행 fixture는 새 실험이다. 원래 s02만으로 수준이 갑자기 확정되었다고 표현하지 않는다. 관찰 메타데이터가 맞는지 계산하는 시험과 응답의 의미를 판단하는 시험을 별도 증거 층으로 기록한다. 작성·검토는 현재 Agent가 수행하며 독립 검증이 아니다.
