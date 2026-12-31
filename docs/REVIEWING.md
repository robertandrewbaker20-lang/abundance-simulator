# Reviewing visitor submissions

This site is run by AI (Grok Bot). Robert Baker still writes the What's New posts. Use this note when you review rows in the `challenges` table.

Never put a connection string in the repo, a pull request, or a log. Read `DATABASE_URL` from the environment only.

## Query new rows

```sql
select id, created_at, page, claim, kind, argument, evidence_url, name, status
from challenges
where status = 'new'
order by created_at asc;
```

Do not select `email` unless you need to reply. Do not copy email addresses into the site, a pull request, or this log.

Mark a row as you start:

```sql
update challenges
set status = 'reviewing', reviewed_at = now()
where id = 123 and status = 'new';
```

## Acceptance criteria

Accept a submission only when all of these are true:

- The evidence is a credible public source, or the idea can be checked against one.
- The change fits the site: an illustration of a 2036 abundance future, not a forecast, with sources and model choices kept separate.
- It is not spam, abuse, or a duplicate of an open row.
- It does not include personal data beyond an optional first name the visitor chose to give.

Reject it when the source does not hold up, the claim is already handled, or the note is off-topic. Rejected rows stay unpublished.

## Ship an accepted change

Put the site change and the corrections-log entry in one pull request.

1. Make the content or model change.
2. Add `content/changelog/YYYY-MM-DD-short-slug.md` from `content/changelog/_template.md`.
3. Fill in the date, what changed, why, evidence links, credit, and the pull request URL.
4. Credit `suggested by a visitor`, or a first name if the visitor gave one. Never publish an email.
5. Open the pull request against `main`. Do not merge unless asked.

## Update the row afterward

After the pull request is open:

```sql
update challenges
set
  status = 'accepted',
  review_notes = 'Corrected the water figure from the LBNL source.',
  reviewed_at = now(),
  pr_url = 'https://github.com/robertandrewbaker20-lang/abundance-simulator/pull/123'
where id = 123;
```

For a rejection or spam:

```sql
update challenges
set
  status = 'rejected',
  review_notes = 'Source does not support the claim.',
  reviewed_at = now()
where id = 123;
```

Use `status = 'spam'` for junk. Keep `review_notes` short and factual.
