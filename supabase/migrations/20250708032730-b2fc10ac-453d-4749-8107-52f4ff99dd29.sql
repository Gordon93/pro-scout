
-- Add missing columns to match the mock data structure
ALTER TABLE public.Players 
ADD COLUMN club character varying,
ADD COLUMN league character varying,
ADD COLUMN overall_rating numeric,
ADD COLUMN market_value character varying,
ADD COLUMN goals numeric DEFAULT 0,
ADD COLUMN assists numeric DEFAULT 0,
ADD COLUMN image character varying,
ADD COLUMN strengths text[];

-- Rename team to match mock data (optional, or you can keep both)
-- If you want to keep the existing 'team' column, you can map it in the code instead
