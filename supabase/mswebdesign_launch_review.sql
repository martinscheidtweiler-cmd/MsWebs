-- REVIEW ONLY: execute against the confirmed MS Webdesign database, NOT an unrelated or shared application schema.
BEGIN;
DO $$ BEGIN
 IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='profiles' AND column_name='subscription_price')
 OR NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='appointments' AND column_name='appointment_time')
 THEN RAISE EXCEPTION 'MS Webdesign schema not confirmed'; END IF;
END $$;
CREATE TABLE IF NOT EXISTS public.ms_intakes(
 client_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 plan_key text NOT NULL,business_name text NOT NULL,contact_person text NOT NULL,brief text NOT NULL,
 terms_accepted_at timestamptz NOT NULL,checkout_approved boolean NOT NULL DEFAULT false,checkout_key uuid NOT NULL DEFAULT gen_random_uuid(),contract_accepted_at timestamptz
);
ALTER TABLE public.ms_intakes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ms_intakes FROM anon,authenticated;
GRANT ALL ON public.ms_intakes TO service_role;
DROP POLICY IF EXISTS own_profile_update ON public.profiles;
REVOKE UPDATE ON public.profiles FROM anon,authenticated;
DROP POLICY IF EXISTS own_timelogs_insert ON public.time_logs;
REVOKE INSERT,UPDATE,DELETE ON public.time_logs FROM anon,authenticated;
REVOKE INSERT,UPDATE,DELETE ON public.invoices FROM anon,authenticated;
CREATE UNIQUE INDEX IF NOT EXISTS ms_appointment_slot_unique ON public.appointments(appointment_date,appointment_time);
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.appointments FROM anon,authenticated;
INSERT INTO storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 VALUES('ms-client-files','ms-client-files',false,20971520,ARRAY['image/jpeg','image/png','image/webp','application/pdf','text/plain','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
 ON CONFLICT(id) DO NOTHING;
DROP POLICY IF EXISTS ms_files_insert ON storage.objects;
CREATE POLICY ms_files_insert ON storage.objects FOR INSERT TO authenticated WITH CHECK(bucket_id='ms-client-files' AND (storage.foldername(name))[1]=auth.uid()::text);
DROP POLICY IF EXISTS ms_files_select ON storage.objects;
CREATE POLICY ms_files_select ON storage.objects FOR SELECT TO authenticated USING(bucket_id='ms-client-files' AND (storage.foldername(name))[1]=auth.uid()::text);
DROP POLICY IF EXISTS ms_files_delete ON storage.objects;
CREATE POLICY ms_files_delete ON storage.objects FOR DELETE TO authenticated USING(bucket_id='ms-client-files' AND (storage.foldername(name))[1]=auth.uid()::text);
COMMIT;
