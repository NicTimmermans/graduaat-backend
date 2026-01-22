"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import {Button} from '@/components/ui/button'
import {ArrowLeft, Edit, Heart, ShieldIcon} from 'lucide-react'
import type {FullCharacter} from '@/models/characters'
import type {Class, Race, Skill, SkillProficiency} from '@/generated/prisma/client'
import Link from 'next/link'
import type {Route} from 'next'
import {Badge} from '@/components/ui/badge'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs'
import {formatModifier, getAbilityModifier} from '@/lib/utils'
import {useToast} from '@/hooks/use-toast'
import { deleteSkillProficiencyServerFunction } from '@/serverFunctions/skillProficiencies'
import {connectCharacterClassServerFunction, disconnectCharacterClassServerFunction} from '@/serverFunctions/characterClasses'
import SkillProficiencyForm from '@/app/(authenticated)/characters/[id]/skillProficiencyForm'
import CharacterSkillCardContent from '@/app/(authenticated)/characters/[id]/characterSkillCardContent'
import CharacterClassCard from '@/app/(authenticated)/characters/[id]/characterClassCard'
import CharacterForm from '@/app/(authenticated)/characters/characterForm'
import {Input} from '@/components/ui/input'

export default function CharacterDetailsClient({ character, races, availableClasses, availableSkills }: { character: FullCharacter, races: Race[], availableClasses: Class[], availableSkills: Skill[] }) {
  const [editingSkill, setEditingSkill] = useState<Skill | undefined>(undefined)
  const [editingSkillProficiency, setEditingSkillProficiency] = useState<SkillProficiency | undefined>(undefined)
  const [isSkillDialogOpen, setIsSkillDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const { toast } = useToast()


  const [searchQueryClasses, setSearchQueryClasses] = useState("")
  const [searchQuerySkills, setSearchQuerySkills] = useState("")

  const filteredClasses = availableClasses.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQueryClasses.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQueryClasses.toLowerCase()),
  )
  const filteredSkills = availableSkills.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuerySkills.toLowerCase()),
  )


  const handleSkillProficiencyAdd = (skill: Skill) => {
    setEditingSkill(skill)
    setEditingSkillProficiency(undefined)
    setIsSkillDialogOpen(true)
  }
  const handleSkillProficiencyEdit = (skill: Skill, skillProficiency: SkillProficiency) => {
    setEditingSkill(skill)
    setEditingSkillProficiency(skillProficiency)
    setIsSkillDialogOpen(true)
  }
  const handleDeleteSkillProficiency = async (skillProficiencyId: string) => {
    await deleteSkillProficiencyServerFunction({ id: skillProficiencyId })

    toast({
      title: "Skill proficiency removed",
      description: `Skill proficiency has been removed from ${character.name}.`,
    })
  }

  const handleConnectClass = async (cls: Class) => {
    await connectCharacterClassServerFunction({ characterId: character.id, classId: cls.id })

    toast({
      title: "Class added",
      description: `${cls.name} has been added to ${character.name}.`,
    })
  }
  const handleDisconnectClass = async (cls: Class) => {
    await disconnectCharacterClassServerFunction({ characterId: character.id, classId: cls.id })

    toast({
      title: "Class removed",
      description: `${cls.name} has been removed from ${character.name}.`,
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href={'/characters' as Route}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{character.name}</h1>
            <Badge variant="outline">Level {character.level}</Badge>
          </div>
          <p className="text-muted-foreground">
            {character.experience} XP
          </p>
        </div>
        <Button onClick={() => setIsEditDialogOpen(true)} variant="outline">
          <Edit className="w-4 h-4 mr-2" />
          Edit
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500" />
              Hit Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{character.hitPoints}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldIcon className="w-5 h-5 text-blue-500" />
              Armor Class
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{character.armorClass}</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{character.description || 'No description provided.'}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{character.race.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{character.race.description || 'No description provided.'}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ability Scores</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {[
              {label: 'Strength', abbr: 'STR', value: character.strength},
              {label: 'Dexterity', abbr: 'DEX', value: character.dexterity},
              {label: 'Constitution', abbr: 'CON', value: character.constitution},
              {label: 'Intelligence', abbr: 'INT', value: character.intelligence},
              {label: 'Wisdom', abbr: 'WIS', value: character.wisdom},
              {label: 'Charisma', abbr: 'CHA', value: character.charisma},
            ].map(ability => (
              <div key={ability.abbr} className="text-center p-4 rounded-lg bg-muted/50">
                <div className="text-xs font-semibold text-muted-foreground mb-1">{ability.abbr}</div>
                <div className="text-3xl font-bold mb-1">{ability.value}</div>
                <div className="text-sm text-muted-foreground">
                  {formatModifier(getAbilityModifier(ability.value))}
                </div>
                <div className="text-xs text-muted-foreground mt-1">{ability.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="classes" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="classes">Classes</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
        </TabsList>

        <TabsContent value="classes" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <h2 className="text-xl font-semibold">Character Classes</h2>
            <div className="flex justify-end gap-4">
              <div className="flex gap-4">
                <Input
                  placeholder="Search option..."
                  value={searchQueryClasses}
                  onChange={(e) => setSearchQueryClasses(e.target.value)}
                  className="max-w-sm"
                />
              </div>
              <h2 className="text-xl font-semibold">Available Classes</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              {character.characterClasses.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No classes assigned to this character yet
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {character.characterClasses.map(cc => {
                    return (
                      <CharacterClassCard key={`${character.id}-${cc.classId}`} cls={cc.class} removeIcon={true} buttonOnClick={() => handleDisconnectClass(cc.class)} />
                    )
                  })}
                </div>
              )}
            </div>
            <div>
              {filteredClasses.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No classes available
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {filteredClasses.map(cls => {
                    return (
                      <CharacterClassCard key={`${character.id}-${cls.id}`} cls={cls} removeIcon={false} buttonOnClick={() => handleConnectClass(cls)} />
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <h2 className="text-xl font-semibold">Skill Proficiencies</h2>
            <div className="flex justify-end gap-4">
              <div className="flex gap-4">
                <Input
                  placeholder="Search option..."
                  value={searchQuerySkills}
                  onChange={(e) => setSearchQuerySkills(e.target.value)}
                  className="max-w-sm"
                />
              </div>
              <h2 className="text-xl font-semibold">Available Skills</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              {character.skillProficiencies.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No skill proficiencies assigned yet
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="pt-6">
                    <div className="grid gap-2">
                      {character.skillProficiencies.map(cs => {
                        return (
                          <CharacterSkillCardContent key={`${character.id}-${cs.skillId}`}
                                                     skill={cs.skill}
                                                     isExpertise={cs.isExpertise}
                                                     removeIcon={true}
                                                     buttonOnClick={() => handleDeleteSkillProficiency(cs.id)}
                                                     editOnClick={() => handleSkillProficiencyEdit(cs.skill, cs)}/>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
            <div>
              {filteredSkills.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No skills available
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="pt-6">
                    <div className="grid gap-2">
                      {filteredSkills.map(skill => {
                        return (
                          <CharacterSkillCardContent key={`${character.id}-${skill.id}`}
                                                     skill={skill}
                                                     isExpertise={false}
                                                     removeIcon={false}
                                                     buttonOnClick={() => handleSkillProficiencyAdd(skill)}/>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Edit Character</DialogTitle>
          </DialogHeader>
          <CharacterForm character={character} races={races} onComplete={() => setIsEditDialogOpen(false)}/>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Skills Dialog */}
      <Dialog open={isSkillDialogOpen} onOpenChange={setIsSkillDialogOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Add Skill Proficiencies to {character.name}</DialogTitle>
          </DialogHeader>
          <SkillProficiencyForm skill={editingSkill} characterId={character.id} skillProficiency={editingSkillProficiency} onComplete={() => setIsSkillDialogOpen(false)}/>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsSkillDialogOpen(false)}>
                Cancel
              </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
