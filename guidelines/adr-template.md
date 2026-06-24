# ADR Template — Konyu

> Architecture Decision Records (ADR) capture significant design and architectural choices.
> Use this template for every new decision. File as `ADR-NNN-short-title.md` or append to `decisions.md`.

---

## ADR-NNN Title

**日期**: YYYY-MM-DD
**状态**: `Proposed` | `Accepted` | `Deprecated` | `Superseded by ADR-NNN`
**决策者**: (role or session ID)

### Context（背景）

*Why does this decision need to be made? What forces, constraints, or requirements demand it?
Describe the current situation without solution bias.*

### Decision（决策）

*The specific choice made. Be concrete — what exactly will be done or built.*

### Consequences（结果）

**正面 (Positive):**
- 

**负面 (Negative):**
- 

**风险 (Risks):**
- 

**AI 约束 (AI constraints added):**
- *(If this decision adds rules AI must follow, list them here)*

### Rejected Alternatives（已拒绝的方案）

| 方案 | 拒绝原因 |
|------|---------|
|      |         |

### Related（相关决策）

- Depends on: ADR-NNN
- Supersedes: ADR-NNN
- Superseded by: —

---

## Checklist before filing

- [ ] Decision is framed as a choice between alternatives, not a statement of facts
- [ ] Consequences include at least one negative or risk (no decision is costless)
- [ ] If this affects EAWS tokens or semantic naming — corresponding check added to `validate.js`
- [ ] If this changes AI behavior rules — `ai-rules/` files updated
- [ ] Entry added to `logs/ai/decisions.jsonl` with `consequences` field
