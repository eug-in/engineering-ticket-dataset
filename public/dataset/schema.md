# Engineering Ticket Dataset — Schema

The dataset uses 21 fields. Timestamps use ISO 8601 UTC.

| Field | Description |
ticket_id | Unique record identifier.
title | Short issue summary.
priority | P1–P4 priority.
severity | SEV-1 to SEV-4 severity.
status | Workflow state.
team | Responsible engineering team.
assignee | Synthetic owner.
reporter | Synthetic reporting role.
environment | Runtime environment.
affected_service | Affected service or component.
labels | Topic labels.
sla_hours | Resolution target in hours.
customer_impact | User or business impact.
created_at | Creation timestamp.
updated_at | Latest update timestamp.
resolved_at | Resolution timestamp or null.
reproduction_steps | Reproduction information.
bug_category | Engineering category.
root_cause | Identified cause.
resolution | Applied fix or mitigation.
resolution_time_minutes | Resolution time or null.
