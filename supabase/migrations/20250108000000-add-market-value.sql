-- Add market_value column to Players table
ALTER TABLE "Players" ADD COLUMN market_value text;

-- Add comment to describe the column
COMMENT ON COLUMN "Players".market_value IS 'Transfer market value of the player (e.g., €85M, £50M)'; 