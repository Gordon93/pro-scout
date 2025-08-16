-- Add video_url column to Players table
ALTER TABLE public."Players" 
ADD COLUMN IF NOT EXISTS video_url TEXT;

-- Add comment to describe the column
COMMENT ON COLUMN public."Players".video_url IS 'URL to player highlight video (YouTube, Vimeo, etc.)';
