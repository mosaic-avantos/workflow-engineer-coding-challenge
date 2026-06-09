# Address Change — Beneficiary Update (requirements)

Messy stakeholder notes for the coding challenge. Read carefully.

---

## From Operations (Slack)

> When the relationship is **spouse**, we need SSN on file before submit. Legal was explicit.
>
> Percentage must be a whole number between **1 and 100**.

## From Product (Notion draft)

> Beneficiary name is required — empty string should not pass validation.
>
> Relationship is one of: spouse, child, parent, sibling, other.

## Custodian API — lookup

`GET /v1/accounts/:accountId/beneficiary`

Response example:

```json
{
  "data": {
    "holder": {
      "full_name": "Jane Doe",
      "relation_code": "SPOUSE",
      "allocation_pct": 50,
      "tax_id": "123-45-6789"
    }
  }
}
```

**Relation code mapping** (custodian → form):

| `relation_code` | form `relationship` |
|-----------------|----------------------|
| `SPOUSE`        | `spouse`             |
| `CHILD`         | `child`              |
| `PARENT`        | `parent`             |
| `SIBLING`       | `sibling`            |
| `OTHER`         | `other`              |

The form uses lowercase enum values. The API uses uppercase codes. **Do not** pass form values directly as `relation_code`.

## Custodian API — submit

`POST /v1/beneficiaries`

Request body:

```json
{
  "holder_name": "Jane Doe",
  "relation_code": "SPOUSE",
  "allocation_pct": 50,
  "tax_id": "123-45-6789"
}
```

- `tax_id` is optional in the API but should be sent when the form collected an SSN.
- A 422 is returned when required API fields are missing or when `relation_code` is not a valid custodian code.

## Open question (document your choice in NOTES.md)

If lookup returns an unknown `relation_code`, should we:

- (a) fail loudly and show an error, or
- (b) default to `other`?

Pick one and explain briefly.
