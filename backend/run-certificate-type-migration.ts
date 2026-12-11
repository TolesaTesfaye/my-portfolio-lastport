import { readFileSync } from "fs";
import { neon } from "@neondatabase/serverless";

// Manually load .dev.vars
const vars = readFileSync(".dev.vars", "utf-8");
const envVars: Record<string, string> = {};
for (const line of vars.split("\n")) {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith("#")) {
    const [key, ...valueParts] = trimmed.split("=");
    if (key && valueParts.length > 0) {
      envVars[key.trim()] = valueParts.join("=").trim();
    }
  }
}

if (!envVars.DATABASE_URL) {
  console.error("❌ DATABASE_URL not found in .dev.vars");
  process.exit(1);
}

console.log("✓ Loaded DATABASE_URL from .dev.vars");
const sql = neon(envVars.DATABASE_URL);

console.log("Running migration: add-certificate-type.sql");

try {
  // Add type column
  await sql`ALTER TABLE certificates ADD COLUMN IF NOT EXISTS type TEXT NOT NULL DEFAULT 'certificate'`;
  console.log("✓ Added type column");
  
  // Update existing records
  await sql`UPDATE certificates SET type = 'certificate' WHERE type IS NULL OR type = ''`;
  console.log("✓ Updated existing records");
  
  // Drop constraint if exists (to recreate it)
  await sql`ALTER TABLE certificates DROP CONSTRAINT IF EXISTS certificate_type_check`;
  
  // Add check constraint
  await sql`ALTER TABLE certificates ADD CONSTRAINT certificate_type_check CHECK (type IN ('certificate', 'achievement'))`;
  console.log("✓ Added check constraint");
  
  console.log("✅ Migration completed successfully!");
} catch (error: any) {
  console.error("❌ Migration failed:", error.message);
  process.exit(1);
}
