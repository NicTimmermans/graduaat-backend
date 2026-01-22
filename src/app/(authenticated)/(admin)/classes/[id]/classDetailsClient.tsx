"use client"

import React from 'react'

import { useState } from "react"
import Link from "next/link"
import type { Route } from "next"
import { Button } from "@/components/ui/button"
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {ArrowLeft, Edit, Eye} from 'lucide-react'
import {useToast} from '@/hooks/use-toast'
import type {
  Spell,
  Feature,
  FeatureChoice,
  Class,
  ClassFeature,
  ClassSpell,
  ClassFeatureChoice,
} from '@/generated/prisma/client'
import type {FullClass} from '@/models/classes'
import {createClassSpellServerFunction, updateClassSpellServerFunction, deleteClassSpellServerFunction} from '@/serverFunctions/classSpells'
import {createClassFeatureServerFunction, updateClassFeatureServerFunction, deleteClassFeatureServerFunction} from '@/serverFunctions/classFeatures'
import {createClassFeatureChoiceServerFunction, updateClassFeatureChoiceServerFunction, deleteClassFeatureChoiceServerFunction} from '@/serverFunctions/classFeatureChoices'
import {Badge} from '@/components/ui/badge'
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs'
import {Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle} from '@/components/ui/dialog'
import {
  connectSubclassToClassServerFunction,
  disconnectSubclassFromClassServerFunction,
} from '@/serverFunctions/classes'
import ClassSpellCard from '@/app/(authenticated)/(admin)/classes/[id]/classSpellCard'
import ClassFeatureCard from '@/app/(authenticated)/(admin)/classes/[id]/classFeatureCard'
import ClassFeatureChoiceCard from '@/app/(authenticated)/(admin)/classes/[id]/classFeatureChoiceCard'
import SubclassCard from '@/app/(authenticated)/(admin)/classes/[id]/subclassCard'
import ClassForm from '@/app/(authenticated)/(admin)/classes/classForm'
import {Input} from '@/components/ui/input'

enum ActionState {
  None,
  Spell,
  Feature,
  FeatureChoice,
}

interface ClassDetailProps {
  cls: FullClass
  availableSpells: Spell[]
  availableFeatures: Feature[]
  availableFeatureChoices: FeatureChoice[]
  availableSubclasses: Class[]
  superClass?: Class
}

export default function ClassDetailsClient({ cls, availableSpells, availableFeatures, availableFeatureChoices, availableSubclasses, superClass }: ClassDetailProps) {
  const [selectedTarget, setSelectedTarget] = useState("")
  const [isEdit, setIsEdit] = useState(false)
  const [currentActionState, setCurrentActionState] = useState(ActionState.None)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const { toast } = useToast()

  const [searchQuerySpells, setSearchQuerySpells] = useState("")
  const [searchQueryFeatures, setSearchQueryFeatures] = useState("")
  const [searchQueryFeatureChoices, setSearchQueryFeatureChoices] = useState("")
  const [searchQuerySubclasses, setSearchQuerySubclasses] = useState("")

  const filteredSpells = availableSpells.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuerySpells.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuerySpells.toLowerCase()),
  )
  const filteredFeatures = availableFeatures.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQueryFeatures.toLowerCase()) ||
      f.description.toLowerCase().includes(searchQueryFeatures.toLowerCase()),
  )
  const filteredFeatureChoices = availableFeatureChoices.filter(
    (fc) =>
      fc.name.toLowerCase().includes(searchQueryFeatureChoices.toLowerCase()) ||
      fc.description.toLowerCase().includes(searchQueryFeatureChoices.toLowerCase()),
  )
  const filteredSubclasses = availableSubclasses.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuerySubclasses.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuerySubclasses.toLowerCase()),
  )

  const handleServerAction = async (level: number) => {
    switch (currentActionState) {
      case ActionState.None:
        break
      case ActionState.Spell:
        if (isEdit) {
          await updateClassSpellServerFunction({ id: selectedTarget, classId: cls.id, obtainedAtLevel: level })
        }
        else
        {
          await createClassSpellServerFunction({ classId: cls.id, spellId: selectedTarget, obtainedAtLevel: level })
        }

        toast({
          title: isEdit ? 'Spell updated' : 'Spell added',
          description: `Obtained at Level ${level}`,
        })
        break
      case ActionState.Feature:
        if (isEdit) {
          await updateClassFeatureServerFunction({ id: selectedTarget, classId: cls.id, obtainedAtLevel: level })
        }
        else
        {
          await createClassFeatureServerFunction({ classId: cls.id, featureId: selectedTarget, obtainedAtLevel: level })
        }

        toast({
          title: isEdit ? 'Feature updated' : 'Feature added',
          description: `Obtained at Level ${level}`,
        })
        break
      case ActionState.FeatureChoice:
        if (isEdit) {
          await updateClassFeatureChoiceServerFunction({ id: selectedTarget, classId: cls.id, obtainedAtLevel: level })
        }
        else
        {
          await createClassFeatureChoiceServerFunction({ classId: cls.id, featureChoiceId: selectedTarget, obtainedAtLevel: level })
        }

        toast({
          title: isEdit ? 'FeatureChoice updated' : 'FeatureChoice added',
          description: `Obtained at Level ${level}`,
        })
        break
    }
  }
  const handleLevelButtonClick = async (level: number) => {
    setIsDialogOpen(false)
    await handleServerAction(level)
  }

  const handleSpellAdd = (targetId: string) => {
    setCurrentActionState(ActionState.Spell)
    setIsEdit(false)
    setSelectedTarget(targetId)
    setIsDialogOpen(true)
  }
  const handleSpellEdit = (targetId: string) => {
    setCurrentActionState(ActionState.Spell)
    setIsEdit(true)
    setSelectedTarget(targetId)
    setIsDialogOpen(true)
  }
  const handleFeatureAdd = (targetId: string) => {
    setCurrentActionState(ActionState.Feature)
    setIsEdit(false)
    setSelectedTarget(targetId)
    setIsDialogOpen(true)
  }
  const handleFeatureEdit = (targetId: string) => {
    setCurrentActionState(ActionState.Feature)
    setIsEdit(true)
    setSelectedTarget(targetId)
    setIsDialogOpen(true)
  }
  const handleFeatureChoiceAdd = (targetId: string) => {
    setCurrentActionState(ActionState.FeatureChoice)
    setIsEdit(false)
    setSelectedTarget(targetId)
    setIsDialogOpen(true)
  }
  const handleFeatureChoiceEdit = (targetId: string) => {
    setCurrentActionState(ActionState.FeatureChoice)
    setIsEdit(true)
    setSelectedTarget(targetId)
    setIsDialogOpen(true)
  }
  const handleDisconnectSpell = async (cs: ClassSpell) => {
    await deleteClassSpellServerFunction({ id: cs.id })

    toast({
      title: "Spell removed",
      description: `Spell has been removed from ${cls.name}.`,
    })
  }
  const handleDisconnectFeature = async (cf: ClassFeature) => {
    await deleteClassFeatureServerFunction({ id: cf.id })

    toast({
      title: "Feature removed",
      description: `Feature has been removed from ${cls.name}.`,
    })
  }
  const handleDisconnectFeatureChoice = async (cfc: ClassFeatureChoice) => {
    await deleteClassFeatureChoiceServerFunction({ id: cfc.id })

    toast({
      title: "Feature Choice removed",
      description: `Feature Choice has been removed from ${cls.name}.`,
    })
  }
  const handleConnectSubclass = async (subclass: Class) => {
    await connectSubclassToClassServerFunction({ id: subclass.id, superClassId: cls.id })

    toast({
      title: "Subclass added",
      description: `${subclass.name} has been added to ${cls.name}.`,
    })
  }
  const handleDisconnectSubclass = async (subclass: Class) => {
    await disconnectSubclassFromClassServerFunction({ id: subclass.id, superClassId: cls.id })

    toast({
      title: "Subclass removed",
      description: `${subclass.name} has been removed from ${cls.name}.`,
    })
  }

  if (!cls) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">Class not found</h2>
        <Link href={'/classes' as Route}>
          <Button variant="link">Back to Classes</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href={'/classes' as Route}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{cls.name}</h1>
            {superClass && (
              <Badge variant="secondary" className="text-sm">
                Subclass
              </Badge>
            )}
          </div>
          <p className="text-lg text-muted-foreground">{cls.description}</p>
        </div>
        <Button onClick={() => setIsEditDialogOpen(true)} variant="outline">
          <Edit className="w-4 h-4 mr-2" />
          Edit
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Custom notification text</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-bold">{cls.customText}</p>
          </CardContent>
        </Card>

        {superClass && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Parent Class</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-bold">
                {superClass?.name || 'Unknown'}
              </p>
              <div className="flex gap-2">
                <Link href={`/classes/${superClass.id}` as Route} className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {!superClass && cls.subclassChoiceLevel && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Subclass Choice</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-bold">Level {cls.subclassChoiceLevel}</p>
            </CardContent>
          </Card>
        )}
      </div>

      <Tabs defaultValue="spells" className="w-full">

        <TabsList className={`grid w-full ${cls.superClassId ? "grid-cols-3" : "grid-cols-4"}`}>
          <TabsTrigger value="spells">Spells</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="feature-choices">Feature Choices</TabsTrigger>
          {!cls.superClassId && (
            <TabsTrigger value="subclasses">Subclasses</TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="spells" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <h2 className="text-xl font-semibold">Class Spells</h2>
            <div className="flex justify-end gap-4">
              <div className="flex gap-4">
                <Input
                  placeholder="Search option..."
                  value={searchQuerySpells}
                  onChange={(e) => setSearchQuerySpells(e.target.value)}
                  className="max-w-sm"
                />
              </div>
              <h2 className="text-xl font-semibold">Available Spells</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              {cls.classSpells.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No spells assigned to this class yet
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {cls.classSpells
                    .sort((a, b) => a.obtainedAtLevel - b.obtainedAtLevel)
                    .map(cs => {
                      return (
                        <ClassSpellCard key={`${cs.classId}-${cs.spellId}`}
                                        spell={cs.spell}
                                        obtainedAtLevel={cs.obtainedAtLevel}
                                        removeIcon={true}
                                        buttonOnClick={() => handleDisconnectSpell(cs)}
                                        editOnClick={() => handleSpellEdit(cs.id)} />
                      )
                    })}
                </div>
              )}
            </div>
            <div>
              {filteredSpells.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No spells available
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {filteredSpells
                    .map(spell => {
                      return (
                        <ClassSpellCard key={`${cls.id}-${spell.id}`}
                                        spell={spell}
                                        removeIcon={false}
                                        buttonOnClick={() => handleSpellAdd(spell.id)} />
                      )
                    })}
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="features" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <h2 className="text-xl font-semibold">Class Features</h2>
            <div className="flex justify-end gap-4">
              <div className="flex gap-4">
                <Input
                  placeholder="Search option..."
                  value={searchQueryFeatures}
                  onChange={(e) => setSearchQueryFeatures(e.target.value)}
                  className="max-w-sm"
                />
              </div>
              <h2 className="text-xl font-semibold">Available Features</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              {cls.classFeatures.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No features assigned to this class yet
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {cls.classFeatures
                    .sort((a, b) => a.obtainedAtLevel - b.obtainedAtLevel)
                    .map(cf => {
                      return (
                        <ClassFeatureCard key={`${cf.classId}-${cf.featureId}`}
                                        feature={cf.feature}
                                        obtainedAtLevel={cf.obtainedAtLevel}
                                        removeIcon={true}
                                        buttonOnClick={() => handleDisconnectFeature(cf)}
                                        editOnClick={() => handleFeatureEdit(cf.id)} />
                      )
                    })}
                </div>
              )}
            </div>
            <div>
              {filteredFeatures.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No features available
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {filteredFeatures
                    .map(feature => {
                      return (
                        <ClassFeatureCard key={`${cls.id}-${feature.id}`}
                                        feature={feature}
                                        removeIcon={false}
                                        buttonOnClick={() => handleFeatureAdd(feature.id)} />
                      )
                    })}
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="feature-choices" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <h2 className="text-xl font-semibold">Class Feature Choices</h2>
            <div className="flex justify-end gap-4">
              <div className="flex gap-4">
                <Input
                  placeholder="Search option..."
                  value={searchQueryFeatureChoices}
                  onChange={(e) => setSearchQueryFeatureChoices(e.target.value)}
                  className="max-w-sm"
                />
              </div>
              <h2 className="text-xl font-semibold">Available Feature Choices</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="gap-2">
              {cls.classFeatureChoices.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No feature choices assigned to this class yet
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {cls.classFeatureChoices
                    .sort((a, b) => a.obtainedAtLevel - b.obtainedAtLevel)
                    .map(cfc => {
                      return (
                        <ClassFeatureChoiceCard key={`${cfc.classId}-${cfc.featureChoiceId}`}
                                                featureChoice={cfc.featureChoice}
                                                obtainedAtLevel={cfc.obtainedAtLevel}
                                                removeIcon={true}
                                                buttonOnClick={() => handleDisconnectFeatureChoice(cfc)}
                                                editOnClick={() => handleFeatureChoiceEdit(cfc.id)} />
                      )
                    })}
                </div>
              )}
            </div>
            <div className="gap-2">
              {filteredFeatureChoices.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No feature choices available
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {filteredFeatureChoices
                    .map(featureChoice => {
                      return (
                        <ClassFeatureChoiceCard key={`${cls.id}-${featureChoice.id}`}
                                                featureChoice={featureChoice}
                                                removeIcon={false}
                                                buttonOnClick={() => handleFeatureChoiceAdd(featureChoice.id)} />
                      )
                    })}
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        {!cls.superClassId && (
          <TabsContent value="subclasses" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <h2 className="text-xl font-semibold">Subclasses</h2>
              <div className="flex justify-end gap-4">
                <div className="flex gap-4">
                  <Input
                    placeholder="Search option..."
                    value={searchQuerySubclasses}
                    onChange={(e) => setSearchQuerySubclasses(e.target.value)}
                    className="max-w-sm"
                  />
                </div>
                <h2 className="text-xl font-semibold">Available Subclasses</h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                {cls.subClasses.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                      No subclasses defined for this class yet
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid gap-4">
                    {cls.subClasses.map(subclass => (
                      <SubclassCard key={`${cls.id}-${subclass.id}`} subclass={subclass} removeIcon={true} buttonOnClick={() => handleDisconnectSubclass(subclass)} />
                    ))}
                  </div>
                )}
              </div>
              <div>
                {filteredSubclasses.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                      No subclasses available
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid gap-4">
                    {filteredSubclasses.map(subclass => (
                      <SubclassCard key={`${cls.id}-${subclass.id}`} subclass={subclass} removeIcon={false} buttonOnClick={() => handleConnectSubclass(subclass)} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        )}
      </Tabs>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Edit Class</DialogTitle>
          </DialogHeader>
          <ClassForm cls={cls} onComplete={() => setIsEditDialogOpen(false)}/>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Gained on which level?</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 md:grid-cols-5">
            {Array.from({ length: 20 }, (_, i) => (
              <div className="space-y-2" key={`levelButton-${i+1}`}>
                <Button variant="ghost" size="icon" onClick={() => handleLevelButtonClick(i + 1)}>
                  {i + 1}
                </Button>
              </div>
            ))}
          </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
