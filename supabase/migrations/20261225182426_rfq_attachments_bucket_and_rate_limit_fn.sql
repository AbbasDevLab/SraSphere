/*
# Add private RFQ attachments bucket and atomic rate-limit claim function

1. Storage
- Create private Storage bucket `rfq-attachments` for files uploaded with a
  Request a Quote submission. The bucket stays private: files are only ever
  accessed by the site owner through the Supabase dashboard / service role.
  Object paths are namespaced per submission reference.

2. New Functions
- `claim_rfq_slot(p_ip_hash text, p_max_submissions int, p_window_minutes int)`
  - SECURITY DEFINER, used by the server-side API route only.
  - Atomically creates or updates the caller's row in `rfq_rate_limits`:
    if the current window has expired it resets it; otherwise it increments
    the counter. Returns true when the submission is within the limit.
  - The read-check-increment happens in a single statement so concurrent
    requests cannot slip past the limit.

3. Security
- The bucket is private (no public URL access, no storage policies for anon).
- `claim_rfq_slot` is revoked from PUBLIC/anon and granted to service_role
  only; the browser can never call it.
- No changes to existing tables or policies.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('rfq-attachments', 'rfq-attachments', false)
ON CONFLICT (id) DO NOTHING;

CREATE OR REPLACE FUNCTION claim_rfq_slot(
  p_ip_hash text,
  p_max_submissions integer,
  p_window_minutes integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_window_started timestamptz;
  v_count integer;
BEGIN
  INSERT INTO rfq_rate_limits (ip_hash, window_started_at, submission_count, updated_at)
  VALUES (p_ip_hash, now(), 1, now())
  ON CONFLICT (ip_hash) DO UPDATE
  SET
    window_started_at = CASE
      WHEN rfq_rate_limits.window_started_at + (p_window_minutes * interval '1 minute') < now()
        THEN now()
      ELSE rfq_rate_limits.window_started_at
    END,
    submission_count = CASE
      WHEN rfq_rate_limits.window_started_at + (p_window_minutes * interval '1 minute') < now()
        THEN 1
      ELSE rfq_rate_limits.submission_count + 1
    END,
    updated_at = now()
  WHERE rfq_rate_limits.ip_hash = p_ip_hash
  RETURNING window_started_at, submission_count INTO v_window_started, v_count;

  RETURN v_count <= p_max_submissions;
END;
$$;

REVOKE EXECUTE ON FUNCTION claim_rfq_slot(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION claim_rfq_slot(text, integer, integer) TO service_role;