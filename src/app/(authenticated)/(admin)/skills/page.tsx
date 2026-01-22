import { getSkills } from '@/dal/skills'
import SkillsClient from '@/app/(authenticated)/(admin)/skills/skillsClient'

export default async function SkillsPage() {
  const skills = await getSkills()

  return <SkillsClient skills={skills} />
}