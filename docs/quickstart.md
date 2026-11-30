# Quickstart / 첫 사용

Choose your [installation guide](install/README.md), then explicitly select Rubric Studio using that product's invocation mechanism. You do not need to write evaluation JSON yourself.

## Start with five facts

```text
Mode: design + audit
Purpose: what decision should this rubric help its designer prepare for?
Subject unit: a synthetic interview response or a fictional project proposal
Stage and evidence cutoff: which stage and which date?
Allowed use: what may this advisory result inform, and where must it not transfer?
```

Ask the agent to mark assumptions and unresolved questions. Weights, gates, thresholds, applicability decisions, and test expectations remain proposals until the appropriate human review occurs.

## Interview example

```text
Use Rubric Studio to design a structured interview rubric for a fictional business-development role.
Make customer understanding and execution non-compensable core criteria.
Connect questions, neutral follow-ups, minimum records, and behavior anchors.
Produce rubric.json, a human-readable rubric, and an eight-dimension quality report.
Design the criteria before evaluation; do not score real candidates.
Keep assumptions and approvals explicit. Report unexecuted calculations as not_run.
```

## New-business example

```text
Use Rubric Studio to design a rubric for a fictional eight-week paid pilot.
Measure evidence support for demand/economics and readiness for delivery.
Declare evidence cutoff, version, scope, period, unit, and prior N/A authority.
A pilot recommendation must not mean full-launch approval or prediction of success.
Produce rubric.json, a readable rubric, and an eight-dimension quality report.
Keep invented figures labeled synthetic and leave human approvals pending.
```

## Add simulation

```text
Create fixed synthetic inputs and proposed expected behavior before executing.
Include boundaries, unknown/conflicting evidence, unconfirmed N/A, hard gates,
superseded evidence, and a mismatched stage.
Use available tools only. Record actual inputs, tools, and observed results;
if calculation tools are unavailable, use not_run and label manual walkthroughs separately.
Add tests.json and simulation-report.md. Do not count pending expectations as approved passes.
```

## 한국어 시작 예시

```text
Rubric Studio로 가상의 신규사업 8주 유상 파일럿 평가기준을 설계해줘.
수요와 경제성은 근거의 뒷받침 수준, 실행은 준비도를 측정하도록 구분해줘.
자료의 기준일·버전·기간·단위를 연결하고 N/A 결정의 사전 근거를 요구해줘.
파일럿 추천은 전면 출시 승인이나 사업 성공 예측을 뜻하지 않아.
평가표, rubric.json, 8차원 품질 보고서를 만들고 가상 시험 계획을 제안해줘.
가정과 미승인 사항을 표시하고, 계산 도구가 없으면 not_run으로 남겨줘.
```

Save outputs only in a user-authorized location. If file creation is unavailable, provide clearly named inline outputs and disclose that files were not saved. Read the applicable references before claiming adherence to v0.3.

See complete synthetic outputs in [examples](../examples/README.md).
