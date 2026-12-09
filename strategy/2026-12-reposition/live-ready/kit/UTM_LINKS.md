# Tracking tags (UTM) and the final link for each profile

Tags tell Google Analytics where a visit came from. All lowercase, underscores, no spaces. Base URL is
`https://kortexconsulting.com/` until the root flips to the new site; then replace `/v1` with nothing in every profile
(the tags stay the same).

## The scheme

| Tag | Values | Notes |
|---|---|---|
| `utm_source` | `linkedin` · `x` · `instagram` · `facebook` · `whatsapp` · `google` (Business Profile) · `cal` (booking emails) · `email` (your signature) | Where the link sits |
| `utm_medium` | `social` (profiles and organic posts) · `organic` (Business Profile only) · `paid_social` (Meta ads) · `email` | `social` puts visits in GA4's "Organic Social"; `paid_social` + `facebook` in "Paid Social"; `google` + `organic` keeps Business Profile visits in "Organic Search" |
| `utm_campaign` | `profile` (bio and website fields) · `launch_2026_12` (the nine launch posts) · `gbp_listing` · `booking_confirmation` · `quick_reply` · `signature` | What the link is part of |
| `utm_content` | `company_page`, `founder_profile` (LinkedIn) · `p01_frame` … `p09_certified_payroll` (posts) | Which exact link |
| Google Ads | **no UTM tags**; auto-tagging (gclid) does it | Manual tags on Google ads can override Google's more accurate data |
| Meta ads | `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{site_source_name}}` | Meta fills the `{{…}}` itself; `utm_term` shows Facebook vs Instagram placement |

## Final link per profile

| Where | Paste this |
|---|---|
| LinkedIn company page > Website | https://kortexconsulting.com/?utm_source=linkedin&utm_medium=social&utm_campaign=profile&utm_content=company_page |
| LinkedIn company page > Custom button | Cal.com link (until live: https://kortexconsulting.com/contact) |
| LinkedIn personal > Featured | https://kortexconsulting.com/?utm_source=linkedin&utm_medium=social&utm_campaign=profile&utm_content=founder_profile |
| X > Website | https://kortexconsulting.com/?utm_source=x&utm_medium=social&utm_campaign=profile |
| Instagram > Link 1 | https://kortexconsulting.com/fit-check?utm_source=instagram&utm_medium=social&utm_campaign=profile |
| Instagram > Link 2 | Cal.com link |
| Instagram > Link 3 | https://kortexconsulting.com/?utm_source=instagram&utm_medium=social&utm_campaign=profile |
| Facebook page > Website | https://kortexconsulting.com/?utm_source=facebook&utm_medium=social&utm_campaign=profile |
| Facebook page > Action button | Cal.com link |
| WhatsApp Business > Website | https://kortexconsulting.com/?utm_source=whatsapp&utm_medium=social&utm_campaign=profile |
| Google Business Profile > Website | https://kortexconsulting.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing |
| Google Business Profile > Appointment link | Cal.com link |
| Your email signature (optional) | https://kortexconsulting.com/?utm_source=email&utm_medium=email&utm_campaign=signature |
| Cal.com booking page | https://cal.com/kortex/straight-talk (placeholder until you have the real one; no tags needed) |

Post links (P1 to P9) are written into each post in `SOCIAL_POSTS.md`.

**How to read it later:** GA4 > Reports > Acquisition > Traffic acquisition. Change the first column to
"Session campaign" or "Session source / medium"; add the key events column (`generate_lead`).
