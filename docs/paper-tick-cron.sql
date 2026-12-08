-- Scheduled paper ticks for PerpsAI.
-- Run this in the Supabase SQL editor after src/lib/db/schema.sql.
--
-- Vercel Hobby only allows a daily cron, so Supabase pg_cron calls the
-- app every minute instead. The app endpoint is GET /api/paper/tick and
-- accepts an Authorization bearer token matching CRON_SECRET.
--
-- Replace __APP_URL__ and __CRON_SECRET__ before running. Keep the
-- secret out of git: store it in Vercel and in this one-off SQL editor
-- command only.

create extension if not exists pg_cron;
create extension if not exists pg_net;

select cron.schedule(
  'perpsai-paper-tick',
  '* * * * *',
  $$
  select net.http_get(
    url := '__APP_URL__/api/paper/tick',
    headers := jsonb_build_object(
      'Authorization', 'Bearer __CRON_SECRET__'
    ),
    timeout_milliseconds := 10000
  );
  $$
);

-- Inspect runs:
--   select * from cron.job;
--   select * from cron.job_run_details order by start_time desc limit 10;
--   select * from net._http_response order by created desc limit 10;
--
-- Remove the schedule:
--   select cron.unschedule('perpsai-paper-tick');
