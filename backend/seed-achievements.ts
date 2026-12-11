import { readFileSync } from "fs";
import { neon } from "@neondatabase/serverless";
import { randomUUID } from "crypto";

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

const achievements = [
  {
    id: `achievement-${randomUUID()}`,
    title: "SuccessBridge Platform Creator",
    issuer: "Personal Project",
    description: "Developed and launched SuccessBridge, a comprehensive student management platform connecting students, teachers, and parents.",
    issueDate: "2024",
    type: "achievement",
    published: true
  },
  {
    id: `achievement-${randomUUID()}`,
    title: "YouTube Content Creator",
    issuer: "Tolman Tube",
    description: 'Founded "Tolman Tube" YouTube channel, creating educational content and tutorials for students and developers.',
    issueDate: "2023",
    type: "achievement",
    published: true
  },
  {
    id: `achievement-${randomUUID()}`,
    title: "1K Subscribers Milestone",
    issuer: "YouTube",
    description: "Reached 1,000 subscribers on YouTube, marking a significant milestone in content creation journey.",
    issueDate: "2024",
    type: "achievement",
    published: true
  },
  {
    id: `achievement-${randomUUID()}`,
    title: "Software Engineering Student",
    issuer: "Haramaya University",
    description: "Pursuing Bachelor's degree in Software Engineering at Haramaya University, maintaining strong academic performance.",
    issueDate: "2021 - Present",
    type: "achievement",
    published: true
  },
  {
    id: `achievement-${randomUUID()}`,
    title: "Team Project Leadership",
    issuer: "EAGLES TEAM",
    description: "Led the EAGLES TEAM project, demonstrating teamwork, leadership, and collaborative development skills.",
    issueDate: "2024",
    type: "achievement",
    published: true
  }
];

console.log("Seeding achievements into database...");

async function seedAchievements() {
  try {
    // First, run the migration to add type column if it doesn't exist
    console.log("Running migration first...");
    await sql`ALTER TABLE certificates ADD COLUMN IF NOT EXISTS type TEXT NOT NULL DEFAULT 'certificate'`;
    await sql`UPDATE certificates SET type = 'certificate' WHERE type IS NULL OR type = ''`;
    await sql`ALTER TABLE certificates DROP CONSTRAINT IF EXISTS certificate_type_check`;
    await sql`ALTER TABLE certificates ADD CONSTRAINT certificate_type_check CHECK (type IN ('certificate', 'achievement'))`;
    console.log("✓ Migration completed");

    // Check if achievements already exist
    const existing = await sql`SELECT COUNT(*) as count FROM certificates WHERE type = 'achievement'`;
    if (existing[0].count > 0) {
      console.log(`⚠ Found ${existing[0].count} existing achievements. Skipping seed.`);
      console.log("✅ If you want to re-seed, delete existing achievements first.");
      return;
    }

    // Insert achievements
    for (const achievement of achievements) {
      await sql`
        INSERT INTO certificates (id, title, issuer, issue_date, description, type, published, created_at, updated_at)
        VALUES (
          ${achievement.id},
          ${achievement.title},
          ${achievement.issuer},
          ${achievement.issueDate},
          ${achievement.description},
          ${achievement.type},
          ${achievement.published},
          NOW(),
          NOW()
        )
      `;
      console.log(`✓ Added: ${achievement.title}`);
    }

    console.log("\n✅ Successfully seeded all achievements!");
    console.log("You can now manage them from the admin panel.");
  } catch (error: any) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
}

seedAchievements();
