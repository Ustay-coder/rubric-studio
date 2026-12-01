# 여행 숙소 기준 — 가상 시험 기록

고정한 4개 합성 사례를 공통 JavaScript 계산부로 실행했다. 제안 기대값과 4개 모두 일치하지만 인간 승인 전 잠정 관측이다. 실제 숙소 평가·예약·타당성 입증이 아니다.

| 가상 사례 | 총점 | 관측 | 상태 |
|---|---:|---|---|
| balanced_plan | 87.5 | recommend | provisional_observation |
| three_guests_only | 100 | blocked | provisional_observation |
| parking_unknown | 87.5 | needs_review | provisional_observation |
| low_location_high_total | 75 | not_recommended | provisional_observation |

기대값은 실행 전에 제안했다. 원래 run_plan은 미실행 계획으로 남기고 실제 관측은 runs에 추가했다. 도구와 시각·입력·trace는 tests.json에서 확인한다.
