# Workflow Engineer — Coding Challenge

Take-home exercise for the **Workflow Engineer** role at [Avantos](https://github.com/mosaic-avantos).

**Time limit:** 30 minutes  
**Follow-up:** 60-minute live session extending your submission

---

## What you're building

A **Beneficiary Update** form backed by a custodian API. You'll complete a Zod schema, wire a React form, and fix/implement API payload & response mappers.

This mirrors real workflow engineering work: schema-driven forms, JavaScript data transforms, and HTTP integration contracts.

---

## Getting started

### 1. Fork this repo

Click **Use this template** (or fork) to create your own copy under your GitHub account.

### 2. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/workflow-engineer-coding-challenge.git
cd workflow-engineer-coding-challenge
npm install
npm test        # some tests fail — expected
```

### 3. Optional — run the UI and mock API

```bash
npm run dev          # form preview at http://localhost:5173
npm run mock-api     # custodian API at http://localhost:4010
```

---

## Tasks (priority order)

Read [`requirements.md`](./requirements.md) for the full business context.

### 1. Complete the Zod schema — `src/schema.ts`

- `beneficiary.name` — required, min 1 character
- `beneficiary.relationship` — enum (already started)
- `beneficiary.percentage` — integer 1–100
- `beneficiary.ssn` — required when `relationship === 'spouse'`

### 2. Complete the form — `src/BeneficiaryForm.tsx`

- `react-hook-form` + `zodResolver` (already wired — extend as needed)
- Inline field errors for all fields including SSN
- Honor `readOnly` (disable inputs when true)

### 3. Fix the lookup mapper — `src/api/beneficiaryLookup.ts`

The custodian lookup response is not mapping correctly to form values. See `requirements.md` for the API contract.

### 4. Implement the submit mapper — `src/mappers/toApiPayload.ts`

Map validated form values to the outbound `POST /v1/beneficiaries` payload.

### 5. Complete the tests

Finish the `it.todo(...)` cases in:

- `tests/schema.test.ts`
- `tests/mappers.test.ts`

Run `npm test` — all non-todo tests should pass when you're done.

---

## Do not spend time on

- Styling / CSS polish
- New dependencies
- CI/CD or deployment
- The live-session features (async prefill, multi-beneficiary rows) — those are for the follow-up interview

---

## Submit

1. Copy [`NOTES.example.md`](./NOTES.example.md) → `NOTES.md` and fill it in with **specific, non-generic** content.
2. Push your code to your fork.
3. Send your interviewer:
   - **GitHub repo URL**
   - **NOTES.md** (paste contents or attach — it is gitignored and won't be in the repo)

### NOTES.md is required

We use your notes to understand assumptions and trade-offs. Generic filler ("I would add more tests") is a negative signal. Reference **your** choices: SSN validation approach, unknown `relation_code` handling, mapper edge cases.

---

## Live session (scheduled separately)

You will extend **your submission** in a 60-minute pairing session. Be prepared to explain and modify your schema, form, and mappers live.

---

## Stack

- [React 18](https://react.dev)
- [Zod](https://zod.dev)
- [react-hook-form](https://react-hook-form.com)
- [Vite](https://vite.dev)
- [Vitest](https://vitest.dev)

---

## Questions?

Reply to the recruiter or hiring manager who sent you this challenge.
