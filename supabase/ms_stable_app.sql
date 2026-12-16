-- Isolated mobile application schema. Apply ONLY to a confirmed MS Webdesign app database.
-- Do not apply to Optimus, Horsebidder or another application by assumption.
BEGIN;
CREATE TABLE IF NOT EXISTS public.ms_app_companies(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL CHECK(char_length(name) BETWEEN 1 AND 160),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.ms_app_members(
 company_id uuid NOT NULL REFERENCES public.ms_app_companies(id) ON DELETE CASCADE,
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 role text NOT NULL CHECK(role IN ('owner','manager','staff','viewer')),
 PRIMARY KEY(company_id,user_id)
);
CREATE TABLE IF NOT EXISTS public.ms_app_modules(
 company_id uuid NOT NULL REFERENCES public.ms_app_companies(id) ON DELETE CASCADE,
 module_key text NOT NULL CHECK(module_key IN ('riders','staff','tasks','walker','medical','vaccines','farrier','feed')),
 PRIMARY KEY(company_id,module_key)
);
CREATE TABLE IF NOT EXISTS public.ms_app_horses(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),company_id uuid NOT NULL REFERENCES public.ms_app_companies(id) ON DELETE CASCADE,
 name text NOT NULL CHECK(char_length(name) BETWEEN 1 AND 120), stable text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '',
 created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(company_id,id)
);
CREATE TABLE IF NOT EXISTS public.ms_app_records(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),company_id uuid NOT NULL REFERENCES public.ms_app_companies(id) ON DELETE CASCADE,
 module_key text NOT NULL, horse_id uuid, title text NOT NULL CHECK(char_length(title) BETWEEN 1 AND 200),
 scheduled_on date NOT NULL DEFAULT CURRENT_DATE, done boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now(),
 FOREIGN KEY(company_id,horse_id) REFERENCES public.ms_app_horses(company_id,id),
 CHECK(module_key IN ('riders','staff','tasks','walker','medical','vaccines','farrier','feed'))
);
CREATE INDEX IF NOT EXISTS ms_app_members_user_idx ON public.ms_app_members(user_id,company_id);
CREATE INDEX IF NOT EXISTS ms_app_horses_company_idx ON public.ms_app_horses(company_id);
CREATE INDEX IF NOT EXISTS ms_app_records_company_module_idx ON public.ms_app_records(company_id,module_key,scheduled_on);
ALTER TABLE public.ms_app_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ms_app_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ms_app_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ms_app_horses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ms_app_records ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ms_app_companies,public.ms_app_members,public.ms_app_modules,public.ms_app_horses,public.ms_app_records FROM anon,authenticated;
GRANT SELECT ON public.ms_app_companies,public.ms_app_members,public.ms_app_modules,public.ms_app_horses,public.ms_app_records TO authenticated;
GRANT INSERT(company_id,name,stable,notes),UPDATE(name,stable,notes) ON public.ms_app_horses TO authenticated;
GRANT INSERT(company_id,module_key,horse_id,title,scheduled_on,done),UPDATE(title,scheduled_on,done,horse_id) ON public.ms_app_records TO authenticated;
GRANT ALL ON public.ms_app_companies,public.ms_app_members,public.ms_app_modules,public.ms_app_horses,public.ms_app_records TO service_role;
DROP POLICY IF EXISTS ms_member_self ON public.ms_app_members;
CREATE POLICY ms_member_self ON public.ms_app_members FOR SELECT TO authenticated USING(user_id=(SELECT auth.uid()));
DROP POLICY IF EXISTS ms_company_read ON public.ms_app_companies;
CREATE POLICY ms_company_read ON public.ms_app_companies FOR SELECT TO authenticated USING(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=id AND m.user_id=(SELECT auth.uid())));
DROP POLICY IF EXISTS ms_module_read ON public.ms_app_modules;
CREATE POLICY ms_module_read ON public.ms_app_modules FOR SELECT TO authenticated USING(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=ms_app_modules.company_id AND m.user_id=(SELECT auth.uid())));
DROP POLICY IF EXISTS ms_horse_read ON public.ms_app_horses;
CREATE POLICY ms_horse_read ON public.ms_app_horses FOR SELECT TO authenticated USING(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=ms_app_horses.company_id AND m.user_id=(SELECT auth.uid())));
DROP POLICY IF EXISTS ms_horse_create ON public.ms_app_horses;
CREATE POLICY ms_horse_create ON public.ms_app_horses FOR INSERT TO authenticated WITH CHECK(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=ms_app_horses.company_id AND m.user_id=(SELECT auth.uid()) AND m.role IN ('owner','manager','staff')));
DROP POLICY IF EXISTS ms_horse_update ON public.ms_app_horses;
CREATE POLICY ms_horse_update ON public.ms_app_horses FOR UPDATE TO authenticated USING(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=ms_app_horses.company_id AND m.user_id=(SELECT auth.uid()) AND m.role IN ('owner','manager','staff'))) WITH CHECK(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=ms_app_horses.company_id AND m.user_id=(SELECT auth.uid()) AND m.role IN ('owner','manager','staff')));
DROP POLICY IF EXISTS ms_record_read ON public.ms_app_records;
CREATE POLICY ms_record_read ON public.ms_app_records FOR SELECT TO authenticated USING(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=ms_app_records.company_id AND m.user_id=(SELECT auth.uid())) AND EXISTS(SELECT 1 FROM public.ms_app_modules e WHERE e.company_id=ms_app_records.company_id AND e.module_key=ms_app_records.module_key));
DROP POLICY IF EXISTS ms_record_create ON public.ms_app_records;
CREATE POLICY ms_record_create ON public.ms_app_records FOR INSERT TO authenticated WITH CHECK(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=ms_app_records.company_id AND m.user_id=(SELECT auth.uid()) AND m.role IN ('owner','manager','staff')) AND EXISTS(SELECT 1 FROM public.ms_app_modules e WHERE e.company_id=ms_app_records.company_id AND e.module_key=ms_app_records.module_key));
DROP POLICY IF EXISTS ms_record_update ON public.ms_app_records;
CREATE POLICY ms_record_update ON public.ms_app_records FOR UPDATE TO authenticated USING(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=ms_app_records.company_id AND m.user_id=(SELECT auth.uid()) AND m.role IN ('owner','manager','staff')) AND EXISTS(SELECT 1 FROM public.ms_app_modules e WHERE e.company_id=ms_app_records.company_id AND e.module_key=ms_app_records.module_key)) WITH CHECK(EXISTS(SELECT 1 FROM public.ms_app_members m WHERE m.company_id=ms_app_records.company_id AND m.user_id=(SELECT auth.uid()) AND m.role IN ('owner','manager','staff')) AND EXISTS(SELECT 1 FROM public.ms_app_modules e WHERE e.company_id=ms_app_records.company_id AND e.module_key=ms_app_records.module_key));
COMMIT;
