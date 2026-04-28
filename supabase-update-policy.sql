DROP POLICY IF EXISTS "Allow update for anon" ON public.users;
DROP POLICY IF EXISTS "Allow update" ON public.users;

CREATE POLICY "Allow update via aadhaar"
ON public.users
FOR UPDATE
TO anon
USING (true)
WITH CHECK (true);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
