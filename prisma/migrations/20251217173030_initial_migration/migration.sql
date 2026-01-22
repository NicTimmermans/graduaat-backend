-- CreateEnum
CREATE TYPE "Ability" AS ENUM ('Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma');

-- CreateEnum
CREATE TYPE "MagicSchool" AS ENUM ('Abjuration', 'Conjuration', 'Divination', 'Enchantment', 'Evocation', 'Illusion', 'Necromancy', 'Transmutation');

-- CreateEnum
CREATE TYPE "ActionEconomy" AS ENUM ('FreeAction', 'Action', 'BonusAction', 'ActionBonusAction', 'Reaction', 'Passive');

-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'Admin';

-- CreateTable
CREATE TABLE "Race" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Race_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Skill" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "ability" "Ability" NOT NULL,

    CONSTRAINT "Skill_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Spell" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "spellLevel" INTEGER NOT NULL DEFAULT 0,
    "magicSchool" "MagicSchool" NOT NULL,
    "actionEconomy" "ActionEconomy" NOT NULL,

    CONSTRAINT "Spell_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Feature" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "allowChoiceOption" BOOLEAN NOT NULL DEFAULT false,
    "actionEconomy" "ActionEconomy" NOT NULL,

    CONSTRAINT "Feature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FeatureChoice" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "numberOfChoices" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "FeatureChoice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Class" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "customText" TEXT NOT NULL,
    "subclassChoiceLevel" INTEGER NOT NULL DEFAULT 1,
    "superClassId" UUID,

    CONSTRAINT "Class_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Character" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "level" INTEGER NOT NULL DEFAULT 0,
    "experience" INTEGER NOT NULL DEFAULT 0,
    "hitPoints" INTEGER NOT NULL DEFAULT 10,
    "armorClass" INTEGER NOT NULL DEFAULT 10,
    "strength" INTEGER NOT NULL DEFAULT 10,
    "dexterity" INTEGER NOT NULL DEFAULT 10,
    "constitution" INTEGER NOT NULL DEFAULT 10,
    "intelligence" INTEGER NOT NULL DEFAULT 10,
    "wisdom" INTEGER NOT NULL DEFAULT 10,
    "charisma" INTEGER NOT NULL DEFAULT 10,
    "userId" UUID NOT NULL,
    "raceId" UUID NOT NULL,

    CONSTRAINT "Character_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Appointment" (
    "id" UUID NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,
    "characterId" UUID,

    CONSTRAINT "Appointment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CharacterFeatureDecision" (
    "id" UUID NOT NULL,
    "characterId" UUID NOT NULL,
    "featureId" UUID NOT NULL,

    CONSTRAINT "CharacterFeatureDecision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FeatureChoiceOption" (
    "id" UUID NOT NULL,
    "featureChoiceId" UUID NOT NULL,
    "featureId" UUID NOT NULL,

    CONSTRAINT "FeatureChoiceOption_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SkillProficiency" (
    "id" UUID NOT NULL,
    "isExpertise" BOOLEAN NOT NULL,
    "characterId" UUID NOT NULL,
    "skillId" UUID NOT NULL,

    CONSTRAINT "SkillProficiency_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClassSpell" (
    "id" UUID NOT NULL,
    "obtainedAtLevel" INTEGER NOT NULL,
    "classId" UUID NOT NULL,
    "spellId" UUID NOT NULL,

    CONSTRAINT "ClassSpell_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClassFeature" (
    "id" UUID NOT NULL,
    "obtainedAtLevel" INTEGER NOT NULL,
    "classId" UUID NOT NULL,
    "featureId" UUID NOT NULL,

    CONSTRAINT "ClassFeature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClassFeatureChoice" (
    "id" UUID NOT NULL,
    "obtainedAtLevel" INTEGER NOT NULL,
    "classId" UUID NOT NULL,
    "featureChoiceId" UUID NOT NULL,

    CONSTRAINT "ClassFeatureChoice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CharacterClass" (
    "id" UUID NOT NULL,
    "characterId" UUID NOT NULL,
    "classId" UUID NOT NULL,

    CONSTRAINT "CharacterClass_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Race_id_key" ON "Race"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Skill_id_key" ON "Skill"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Spell_id_key" ON "Spell"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Feature_id_key" ON "Feature"("id");

-- CreateIndex
CREATE UNIQUE INDEX "FeatureChoice_id_key" ON "FeatureChoice"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Class_id_key" ON "Class"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Character_id_key" ON "Character"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Appointment_id_key" ON "Appointment"("id");

-- CreateIndex
CREATE UNIQUE INDEX "CharacterFeatureDecision_id_key" ON "CharacterFeatureDecision"("id");

-- CreateIndex
CREATE UNIQUE INDEX "CharacterFeatureDecision_characterId_featureId_key" ON "CharacterFeatureDecision"("characterId", "featureId");

-- CreateIndex
CREATE UNIQUE INDEX "FeatureChoiceOption_id_key" ON "FeatureChoiceOption"("id");

-- CreateIndex
CREATE UNIQUE INDEX "FeatureChoiceOption_featureChoiceId_featureId_key" ON "FeatureChoiceOption"("featureChoiceId", "featureId");

-- CreateIndex
CREATE UNIQUE INDEX "SkillProficiency_id_key" ON "SkillProficiency"("id");

-- CreateIndex
CREATE UNIQUE INDEX "SkillProficiency_characterId_skillId_key" ON "SkillProficiency"("characterId", "skillId");

-- CreateIndex
CREATE UNIQUE INDEX "ClassSpell_id_key" ON "ClassSpell"("id");

-- CreateIndex
CREATE UNIQUE INDEX "ClassSpell_classId_spellId_key" ON "ClassSpell"("classId", "spellId");

-- CreateIndex
CREATE UNIQUE INDEX "ClassFeature_id_key" ON "ClassFeature"("id");

-- CreateIndex
CREATE UNIQUE INDEX "ClassFeature_classId_featureId_key" ON "ClassFeature"("classId", "featureId");

-- CreateIndex
CREATE UNIQUE INDEX "ClassFeatureChoice_id_key" ON "ClassFeatureChoice"("id");

-- CreateIndex
CREATE UNIQUE INDEX "ClassFeatureChoice_classId_featureChoiceId_key" ON "ClassFeatureChoice"("classId", "featureChoiceId");

-- CreateIndex
CREATE UNIQUE INDEX "CharacterClass_id_key" ON "CharacterClass"("id");

-- CreateIndex
CREATE UNIQUE INDEX "CharacterClass_characterId_classId_key" ON "CharacterClass"("characterId", "classId");

-- AddForeignKey
ALTER TABLE "Class" ADD CONSTRAINT "Class_superClassId_fkey" FOREIGN KEY ("superClassId") REFERENCES "Class"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Character" ADD CONSTRAINT "Character_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Character" ADD CONSTRAINT "Character_raceId_fkey" FOREIGN KEY ("raceId") REFERENCES "Race"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CharacterFeatureDecision" ADD CONSTRAINT "CharacterFeatureDecision_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CharacterFeatureDecision" ADD CONSTRAINT "CharacterFeatureDecision_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "Feature"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeatureChoiceOption" ADD CONSTRAINT "FeatureChoiceOption_featureChoiceId_fkey" FOREIGN KEY ("featureChoiceId") REFERENCES "FeatureChoice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeatureChoiceOption" ADD CONSTRAINT "FeatureChoiceOption_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "Feature"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SkillProficiency" ADD CONSTRAINT "SkillProficiency_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SkillProficiency" ADD CONSTRAINT "SkillProficiency_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClassSpell" ADD CONSTRAINT "ClassSpell_classId_fkey" FOREIGN KEY ("classId") REFERENCES "Class"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClassSpell" ADD CONSTRAINT "ClassSpell_spellId_fkey" FOREIGN KEY ("spellId") REFERENCES "Spell"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClassFeature" ADD CONSTRAINT "ClassFeature_classId_fkey" FOREIGN KEY ("classId") REFERENCES "Class"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClassFeature" ADD CONSTRAINT "ClassFeature_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "Feature"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClassFeatureChoice" ADD CONSTRAINT "ClassFeatureChoice_classId_fkey" FOREIGN KEY ("classId") REFERENCES "Class"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClassFeatureChoice" ADD CONSTRAINT "ClassFeatureChoice_featureChoiceId_fkey" FOREIGN KEY ("featureChoiceId") REFERENCES "FeatureChoice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CharacterClass" ADD CONSTRAINT "CharacterClass_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CharacterClass" ADD CONSTRAINT "CharacterClass_classId_fkey" FOREIGN KEY ("classId") REFERENCES "Class"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
