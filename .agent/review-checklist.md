# Review Checklist

When reviewing AI-generated changes:

- Did it modify only allowed files?
- Did it follow the current phase?
- Did it avoid future mobile work?
- Did it avoid undocumented dependencies?
- Did it update docs when architecture changed?
- Did it keep business logic out of frontend?
- Did it avoid Prisma access from frontend?
- Did it keep controllers thin?
- Did it preserve canonical Prisma model names?
- Did scaffold endpoints remain clearly labeled as scaffold-only?
- Did auth-related changes follow the Phase 1 authentication design before implementation?
- Did it report skipped validation clearly?
