-- SQL script to fix RLS permissions for GamingPlusMember table
-- Run this in your Supabase SQL Editor

-- 1. Grant basic schema access to anonymous users
GRANT USAGE ON SCHEMA public TO anon;

-- 2. Grant SELECT permission on the GamingPlusMember table to anonymous users
GRANT SELECT ON TABLE public."GamingPlusMember" TO anon;

-- 3. Grant SELECT permission on the Committee table to anonymous users (NEW)
GRANT SELECT ON TABLE public."Committee" TO anon;

-- 4. Enable Row Level Security on the tables (if not already enabled)
ALTER TABLE public."GamingPlusMember" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Committee" ENABLE ROW LEVEL SECURITY;

-- 5. Create a policy that allows anonymous users to read all records
CREATE POLICY "Allow anonymous read access" 
ON public."GamingPlusMember"
FOR SELECT 
TO anon
USING (true);

-- 6. Create a policy for Committee table (NEW)
CREATE POLICY "Allow anonymous read Committee" 
ON public."Committee"
FOR SELECT 
TO anon
USING (true);

-- 7. Optional: Also grant to authenticated users if needed
GRANT SELECT ON TABLE public."GamingPlusMember" TO authenticated;
GRANT SELECT ON TABLE public."Committee" TO authenticated;

-- 8. Create policy for authenticated users as well
CREATE POLICY "Allow authenticated read access" 
ON public."GamingPlusMember"
FOR SELECT 
TO authenticated
USING (true);

CREATE POLICY "Allow authenticated read Committee" 
ON public."Committee"
FOR SELECT 
TO authenticated
USING (true);

-- 9. Verify the policies were created
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename IN ('GamingPlusMember', 'Committee');