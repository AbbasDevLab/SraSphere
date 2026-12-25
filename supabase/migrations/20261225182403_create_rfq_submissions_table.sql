/*
# Create quote_requests table and submission rate limiting

1. New Tables
- `quote_requests`: one row per Request a Quote submission.
  - `id` (uuid, primary key, auto-generated)
  - `reference` (text, unique, not null) - human-readable RFQ reference (RFQ-YYYYMMDD-XXXX)
  - `full_name` (text, not null) - submitter name
  - `company_name` (text, nullable) - business/company name
  - `email` (text, not null) - reply email
  - `phone` (text, nullable) - phone or WhatsApp number
  - `country` (text, nullable) - country
  - `service` (text, not null) - selected service (validated enum)
  - `project_title` (text, nullable) - short project title
  - `project_details` (text, not null) - detailed project description
  - `problem_statement` (text, nullable) - what problem the customer is trying to solve
  - `timeline` (text, nullable) - preferred timeline (validated enum)
  - `budget` (text, nullable) - budget range (validated enum)
  - `referral_source` (text, nullable) - how they heard about us
  - `attachments` (jsonb, not null, default '[]') - metadata of uploaded files
  - `status` (text, not null, default 'new') - internal workflow status: new | reviewing | quoted | won | lost
  - `internal_notes` (text, nullable) - internal notes, never shown publicly
  - `notification_email_sent` (boolean, default false) - whether notification email was sent
  - `acknowledgement_email_sent` (boolean, default false) - whether customer acknowledgement was sent
  - `created_at` (timestamptz, default now())
- `rfq_rate_limits`: persistent rate limiting for RFQ submissions, keyed by hashed IP.
  - `ip_hash` (text, primary key) - SHA-256 of client IP + server secret
  - `window_started_at` (timestamptz, not null) - when the current rate-limit window began
  - `submission_count` (integer, not null) - submissions within the current window
  - `updated_at` (timestamptz, not null) - last update time

2. Security
- Enable RLS on both tables.
- `quote_requests` is write-only from the browser: INSERT for anon + authenticated with
  strict WITH CHECK validation (lengths, email format, enum membership, btrim).
  No SELECT/UPDATE/DELETE policies for anon or authenticated: leads must never be
  readable or modifiable through the browser. The owner reads/manages via service role.
- `rfq_rate_limits` has no client policies and no client grants: only the service role
  (server-side API route) may read or write it.
- Grants: INSERT-only on quote_requests for anon + authenticated; service_role gets full
  grants for the API/management side.

3. Notes
- Single-tenant, no-auth schema: no user_id column, no auth.uid() usage.
- Reference uniqueness enforced by UNIQUE constraint; the API retries on collision.
- Service/timeline/budget enums match the Request a Quote form options exactly; the API
  validates first and the policy is defense in depth.
- Attachments are stored as JSONB metadata (path, name, size, type) only; actual files
  live in a private Storage bucket and are never publicly readable.
- The existing enquiries table keeps its simpler status CHECK ('new','in_review','closed').
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  full_name text NOT NULL,
  company_name text,
  email text NOT NULL,
  phone text,
  country text,
  service text NOT NULL,
  project_title text,
  project_details text NOT NULL,
  problem_statement text,
  timeline text,
  budget text,
  referral_source text,
  attachments jsonb NOT NULL DEFAULT '[]'::jsonb,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'quoted', 'won', 'lost')),
  internal_notes text,
  notification_email_sent boolean NOT NULL DEFAULT false,
  acknowledgement_email_sent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rfq_rate_limits (
  ip_hash text PRIMARY KEY,
  window_started_at timestamptz NOT NULL DEFAULT now(),
  submission_count integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE rfq_rate_limits ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON quote_requests TO anon, authenticated;
GRANT ALL ON quote_requests TO service_role;
GRANT ALL ON rfq_rate_limits TO service_role;

DROP POLICY IF EXISTS "anon_insert_quote_requests" ON quote_requests;
CREATE POLICY "anon_insert_quote_requests"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(full_name)) BETWEEN 2 AND 120
  AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND char_length(btrim(project_details)) BETWEEN 20 AND 5000
  AND (company_name IS NULL OR char_length(company_name) BETWEEN 2 AND 200)
  AND (phone IS NULL OR char_length(phone) BETWEEN 5 AND 30)
  AND (country IS NULL OR char_length(country) BETWEEN 2 AND 100)
  AND (project_title IS NULL OR char_length(project_title) BETWEEN 3 AND 150)
  AND (problem_statement IS NULL OR char_length(problem_statement) BETWEEN 5 AND 2000)
  AND (referral_source IS NULL OR char_length(referral_source) BETWEEN 2 AND 200)
  AND service IN (
    'Custom Software Development',
    'Website Development',
    'Web Application',
    'Mobile Application',
    'Business Automation',
    'UI/UX Design',
    'Cloud & Deployment',
    'Other'
  )
  AND (
    timeline IS NULL
    OR timeline IN ('ASAP', 'Within 1 Month', '1-3 Months', '3-6 Months', 'Flexible / Not Decided')
  )
  AND (
    budget IS NULL
    OR budget IN (
      'Under $500',
      '$500-$1,000',
      '$1,000-$3,000',
      '$3,000-$5,000',
      '$5,000-$10,000',
      '$10,000+',
      'Not Sure Yet'
    )
  )
);