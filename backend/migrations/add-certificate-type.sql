-- Add type column to certificates table
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS type TEXT NOT NULL DEFAULT 'certificate';

-- Update existing records to have 'certificate' type
UPDATE certificates SET type = 'certificate' WHERE type IS NULL;

-- Add check constraint to ensure type is either 'certificate' or 'achievement'
ALTER TABLE certificates ADD CONSTRAINT certificate_type_check CHECK (type IN ('certificate', 'achievement'));
