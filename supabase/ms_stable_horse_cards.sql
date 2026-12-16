-- Apply only after ms_stable_app.sql in the confirmed MS Stable database.
BEGIN;
ALTER TABLE public.ms_app_horses
 ADD COLUMN IF NOT EXISTS sex text NOT NULL DEFAULT '' CHECK(sex IN ('','mare','stallion','gelding')),
 ADD COLUMN IF NOT EXISTS birth_date date,
 ADD COLUMN IF NOT EXISTS breed text NOT NULL DEFAULT '',
 ADD COLUMN IF NOT EXISTS chip_number text NOT NULL DEFAULT '',
 ADD COLUMN IF NOT EXISTS ueln text NOT NULL DEFAULT '',
 ADD COLUMN IF NOT EXISTS sire text NOT NULL DEFAULT '',
 ADD COLUMN IF NOT EXISTS dam text NOT NULL DEFAULT '',
 ADD COLUMN IF NOT EXISTS damsire text NOT NULL DEFAULT '',
 ADD COLUMN IF NOT EXISTS owner_name text NOT NULL DEFAULT '',
 ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active' CHECK(status IN ('active','sold','archived'));
GRANT INSERT(sex,birth_date,breed,chip_number,ueln,sire,dam,damsire,owner_name,status), UPDATE(sex,birth_date,breed,chip_number,ueln,sire,dam,damsire,owner_name,status) ON public.ms_app_horses TO authenticated;
CREATE INDEX IF NOT EXISTS ms_app_horses_status_idx ON public.ms_app_horses(company_id,status);
COMMIT;
