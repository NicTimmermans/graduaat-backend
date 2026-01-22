import type {Ability, ActionEconomy, MagicSchool, PrismaClient} from '@/generated/prisma/client'
import {hashPassword} from '@/lib/passwordUtils'

export const seedProd = async (prisma: PrismaClient) => {
  // Users
  await prisma.user.create({
    data: {
      email: 'admin@admin.com',
      password: hashPassword('Admin123!'),
      username: 'Admin',
      role: 'Admin',
    },
  })

  const user = await prisma.user.create({
    data: {
      email: 'user@user.com',
      password: hashPassword('User123!'),
      username: 'Regular User',
      role: 'User',
    },
  })

  // Races
  const raceData = [
    {
      name: 'Human',
      description:
        'Versatile and ambitious, humans adapt quickly and are known for their diverse talents and cultures.',
    },
    {
      name: 'Elf',
      description: 'Graceful and long-lived, elves possess keen senses and a natural affinity for magic and art.',
    },
    {
      name: 'Dwarf',
      description: 'Stout and resilient, dwarves excel in craftsmanship, mining, and warrior traditions.',
    },
    {
      name: 'Halfling',
      description: 'Small and nimble, halflings are known for their luck, bravery, and cheerful nature.',
    },
    {
      name: 'Gnome',
      description: 'Inventive and curious, gnomes love tinkering, illusions, and uncovering hidden knowledge.',
    },
    {
      name: 'Half-Orc',
      description: 'Born of human and orc lineage, half-orcs combine strength and endurance with human cunning.',
    },
    {
      name: 'Tiefling',
      description:
        'Marked by infernal heritage, tieflings are often misunderstood but gifted with dark charisma and magic.',
    },
    {
      name: 'Dragonborn',
      description:
        'Proud and strong, dragonborn carry the blood of dragons, breathing elemental energy and wielding honor.',
    },
    {
      name: 'Aasimar',
      description:
        'Touched by celestial forces, aasimar embody goodness and radiant power, often serving as champions of light.',
    },
    {
      name: 'Tabaxi',
      description:
        'Feline-like wanderers, tabaxi are curious, agile, and driven by an insatiable thirst for exploration and stories.',
    },
  ]

  const races = await prisma.race.createManyAndReturn({
    data: raceData,
    skipDuplicates: true,
  })

  const raceMap = Object.fromEntries(races.map(r => [r.name, r.id]))

  // Skills
  const skillData = [
    {name: 'Acrobatics', ability: 'Dexterity' as Ability},
    {name: 'Animal Handling', ability: 'Wisdom' as Ability},
    {name: 'Arcana', ability: 'Intelligence' as Ability},
    {name: 'Athletics', ability: 'Strength' as Ability},
    {name: 'Deception', ability: 'Charisma' as Ability},
    {name: 'History', ability: 'Intelligence' as Ability},
    {name: 'Insight', ability: 'Wisdom' as Ability},
    {name: 'Intimidation', ability: 'Charisma' as Ability},
    {name: 'Investigation', ability: 'Intelligence' as Ability},
    {name: 'Medicine', ability: 'Wisdom' as Ability},
    {name: 'Nature', ability: 'Intelligence' as Ability},
    {name: 'Perception', ability: 'Wisdom' as Ability},
    {name: 'Performance', ability: 'Charisma' as Ability},
    {name: 'Persuasion', ability: 'Charisma' as Ability},
    {name: 'Religion', ability: 'Intelligence' as Ability},
    {name: 'Sleight of Hand', ability: 'Dexterity' as Ability},
    {name: 'Stealth', ability: 'Dexterity' as Ability},
    {name: 'Survival', ability: 'Wisdom' as Ability},
  ]

  const skills = await prisma.skill.createManyAndReturn({
    data: skillData,
    skipDuplicates: true,
  })

  const skillMap = Object.fromEntries(skills.map(s => [s.name, s.id]))

  // Spells
  const spellData = [
    {
      name: 'Fire Bolt',
      description: 'A bolt of fire shoots toward a target.',
      spellLevel: 0,
      magicSchool: 'Evocation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Mage Hand',
      description: 'Create a spectral, floating hand.',
      spellLevel: 0,
      magicSchool: 'Conjuration' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Prestidigitation',
      description: 'Minor magical tricks to entertain or annoy.',
      spellLevel: 0,
      magicSchool: 'Transmutation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Magic Missile',
      description: 'Force darts strike a creature unerringly.',
      spellLevel: 1,
      magicSchool: 'Evocation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Shield',
      description: 'Instantaneous magical protection against attacks.',
      spellLevel: 1,
      magicSchool: 'Abjuration' as MagicSchool,
      actionEconomy: 'Reaction' as ActionEconomy,
    },
    {
      name: 'Cure Wounds',
      description: 'Heal a creature for a number of hit points.',
      spellLevel: 1,
      magicSchool: 'Conjuration' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Detect Magic',
      description: 'Sense the presence of magic nearby.',
      spellLevel: 1,
      magicSchool: 'Divination' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Thunderwave',
      description: 'A wave of force sweeps out from you.',
      spellLevel: 1,
      magicSchool: 'Evocation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Disguise Self',
      description: 'Make yourself look different.',
      spellLevel: 1,
      magicSchool: 'Illusion' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Sleep',
      description: 'Put creatures into magical slumber.',
      spellLevel: 1,
      magicSchool: 'Enchantment' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Invisibility',
      description: 'Turn a creature invisible.',
      spellLevel: 2,
      magicSchool: 'Illusion' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Mirror Image',
      description: 'Create illusory duplicates to confuse attackers.',
      spellLevel: 2,
      magicSchool: 'Illusion' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Hold Person',
      description: 'Paralyze a humanoid target.',
      spellLevel: 2,
      magicSchool: 'Enchantment' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Misty Step',
      description: 'Teleport a short distance instantly.',
      spellLevel: 2,
      magicSchool: 'Conjuration' as MagicSchool,
      actionEconomy: 'BonusAction' as ActionEconomy,
    },
    {
      name: 'Flaming Sphere',
      description: 'Create a rolling ball of fire.',
      spellLevel: 2,
      magicSchool: 'Evocation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Fireball',
      description: 'A bright streak explodes in a fiery blast.',
      spellLevel: 3,
      magicSchool: 'Evocation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Counterspell',
      description: 'Interrupt the casting of another spell.',
      spellLevel: 3,
      magicSchool: 'Abjuration' as MagicSchool,
      actionEconomy: 'Reaction' as ActionEconomy,
    },
    {
      name: 'Fly',
      description: 'Grant a creature the ability to fly.',
      spellLevel: 3,
      magicSchool: 'Transmutation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Lightning Bolt',
      description: 'A bolt of lightning shoots in a line.',
      spellLevel: 3,
      magicSchool: 'Evocation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Dispel Magic',
      description: 'End ongoing spells or magical effects.',
      spellLevel: 3,
      magicSchool: 'Abjuration' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Polymorph',
      description: 'Transform a creature into a new form.',
      spellLevel: 4,
      magicSchool: 'Transmutation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Greater Invisibility',
      description: 'Make a creature invisible even when attacking.',
      spellLevel: 4,
      magicSchool: 'Illusion' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Wall of Fire',
      description: 'Create a blazing wall of flame.',
      spellLevel: 4,
      magicSchool: 'Evocation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Dominate Person',
      description: "Control a humanoid's actions.",
      spellLevel: 5,
      magicSchool: 'Enchantment' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Cone of Cold',
      description: 'A blast of freezing air damages creatures in a cone.',
      spellLevel: 5,
      magicSchool: 'Evocation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Teleportation Circle',
      description: 'Create a circle to teleport instantly.',
      spellLevel: 5,
      magicSchool: 'Conjuration' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Wall of Force',
      description: 'Create an impenetrable magical wall.',
      spellLevel: 5,
      magicSchool: 'Abjuration' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Dominate Monster',
      description: "Control any creature's actions.",
      spellLevel: 8,
      magicSchool: 'Enchantment' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Meteor Swarm',
      description: 'Call down massive flaming meteors.',
      spellLevel: 9,
      magicSchool: 'Evocation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Time Stop',
      description: 'Gain several turns while others are frozen in time.',
      spellLevel: 9,
      magicSchool: 'Transmutation' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
    {
      name: 'Wish',
      description: 'Alter reality in extraordinary ways.',
      spellLevel: 9,
      magicSchool: 'Conjuration' as MagicSchool,
      actionEconomy: 'Action' as ActionEconomy,
    },
  ]

  const spells = await prisma.spell.createManyAndReturn({
    data: spellData,
    skipDuplicates: true,
  })

  const spellMap = Object.fromEntries(spells.map(s => [s.name, s.id]))

  // Features
  const featureData = [
    { name: "Second Wind", description: "Regain some hit points once per short rest.", allowChoiceOption: false, actionEconomy: "BonusAction" as ActionEconomy },
    { name: "Divine Smite", description: "Channel divine energy to deal extra radiant damage.", allowChoiceOption: false, actionEconomy: "Action" as ActionEconomy },
    { name: "Sneak Attack", description: "Deal extra damage when attacking with advantage.", allowChoiceOption: false, actionEconomy: "Action" as ActionEconomy },
    { name: "Evasion", description: "Take no damage on a successful Dexterity save against area effects.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Rage", description: "Enter a berserk state, gaining bonus damage and resistance.", allowChoiceOption: false, actionEconomy: "BonusAction" as ActionEconomy },
    { name: "Channel Divinity", description: "Invoke a special divine effect unique to your domain.", allowChoiceOption: false, actionEconomy: "Action" as ActionEconomy },
    { name: "Action Surge", description: "Take an extra action on your turn.", allowChoiceOption: false, actionEconomy: "Action" as ActionEconomy },
    { name: "Arcane Recovery", description: "Regain spell slots after a short rest.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Favored Enemy", description: "Gain bonuses against a chosen type of creature.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Natural Explorer", description: "Move stealthily and navigate terrain effortlessly.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Ki Strike", description: "Your unarmed strikes count as magical for overcoming resistances.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Unarmored Defense", description: "Calculate AC without wearing armor.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Improved Critical", description: "Score a critical hit on a lower attack roll.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Spell Mastery", description: "Choose a spell that can be cast at will without expending slots.", allowChoiceOption: false, actionEconomy: "Action" as ActionEconomy },
    { name: "Brutal Critical", description: "Roll extra dice on a critical hit.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Darkvision", description: "See in the dark up to a certain distance.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Danger Sense", description: "Gain advantage on Dexterity saves against traps or effects you can see.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Spellcasting", description: "Gain the ability to cast spells from your class list.", allowChoiceOption: false, actionEconomy: "Action" as ActionEconomy },
    { name: "Martial Arts", description: "Use Dexterity instead of Strength for unarmed strikes and monk weapons.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Extra Attack", description: "Attack twice whenever you take the Attack action.", allowChoiceOption: false, actionEconomy: "Action" as ActionEconomy },
    { name: "Feral Instinct", description: "Act quickly when surprised, gaining an extra reaction.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Aura of Protection", description: "Add your saving throw bonus to allies nearby.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Sneak of Shadows", description: "Move silently and hide more effectively in dim light.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Eldritch Invocations", description: "Choose magical abilities that enhance your eldritch power.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    { name: "Cunning Action", description: "Take a bonus action on each turn to Dash, Disengage, or Hide.", allowChoiceOption: false, actionEconomy: "BonusAction" as ActionEconomy },
    { name: "Divine Intervention", description: "Call on your deity to intervene on your behalf.", allowChoiceOption: false, actionEconomy: "Action" as ActionEconomy },
    { name: "Stone’s Endurance", description: "Reduce damage from an attack using your reaction.", allowChoiceOption: false, actionEconomy: "Reaction" as ActionEconomy },
    { name: "Indomitable", description: "Reroll a failed saving throw once per long rest.", allowChoiceOption: false, actionEconomy: "Passive" as ActionEconomy },
    // Features for FeatureChoices
    { name: "Archery Fighting Style", description: "Gain a +2 bonus to attack rolls with ranged weapons.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Defense Fighting Style", description: "Gain a +1 bonus to AC while wearing armor.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Dueling Fighting Style", description: "Gain a +2 bonus to damage when wielding a melee weapon in one hand.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Great Weapon Fighting", description: "Reroll 1s and 2s on damage dice with two-handed weapons.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Two-Weapon Fighting", description: "Add ability modifier to damage of your off-hand attacks.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Alert", description: "Gain a +5 bonus to initiative and can't be surprised while conscious.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Athlete", description: "Increase Strength or Dexterity by 1 and improve climbing/jumping.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Lucky", description: "Gain 3 luck points per long rest to reroll dice.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Mage Slayer", description: "Deal extra damage to spellcasters and can disrupt their spells.", allowChoiceOption: true, actionEconomy: "Reaction" as ActionEconomy },
    { name: "Sentinel", description: "Stop enemies in melee and reduce their movement.", allowChoiceOption: true, actionEconomy: "Reaction" as ActionEconomy },
    { name: "Sharpshooter", description: "Ignore cover and take -5/+10 attack bonus with ranged weapons.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Mobile", description: "Increase speed and ignore difficult terrain when dashing.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "Polearm Master", description: "Gain bonus attacks with polearms and opportunity attacks when enemies approach.", allowChoiceOption: true, actionEconomy: "Reaction" as ActionEconomy },
    { name: "Resilient", description: "Increase one ability score and gain proficiency in its saving throws.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
    { name: "War Caster", description: "Cast spells as opportunity attacks and advantage on concentration saves.", allowChoiceOption: true, actionEconomy: "Passive" as ActionEconomy },
  ]

  const features = await prisma.feature.createManyAndReturn({
    data: featureData,
    skipDuplicates: true
  })

  const featureMap = Object.fromEntries(features.map(f => [f.name, f.id]))

  // FeatureChoices
  const featureChoiceData = [
    { name: "Fighting Style", description: "Choose one fighting style to enhance your combat abilities.", numberOfChoices: 1 },
    { name: "Feat", description: "Choose a feat to gain special abilities or bonuses.", numberOfChoices: 1 },
    { name: "Domain Feature", description: "Select one feature granted by your chosen domain.", numberOfChoices: 1 },
    { name: "Subclass Feature", description: "Pick a feature specific to your subclass.", numberOfChoices: 1 },
    { name: "Skill Expertise", description: "Choose a skill to gain expertise in.", numberOfChoices: 1 },
    { name: "Spell Choice", description: "Select a spell to add to your spell list.", numberOfChoices: 1 },
    { name: "Metamagic Option", description: "Choose a metamagic option to modify your spells.", numberOfChoices: 1 },
    { name: "Roguish Archetype Feature", description: "Pick a feature from your rogues archetype.", numberOfChoices: 1 },
    { name: "Ability Score Improvement", description: "Increase an ability score or choose a feat.", numberOfChoices: 1 },
    { name: "Background Feature", description: "Select a feature granted by your character's background.", numberOfChoices: 1 },
  ]

  const featureChoices = await prisma.featureChoice.createManyAndReturn({
    data: featureChoiceData,
    skipDuplicates: true
  })

  const featureChoiceMap = Object.fromEntries(featureChoices.map(fc => [fc.name, fc.id]))

  // FeatureChoiceOptions
  const featureChoiceOptionsData = [
    // Fighting Styles
    {
      featureChoiceId: featureChoiceMap["Fighting Style"],
      featureId: featureMap["Archery Fighting Style"],
    },
    {
      featureChoiceId: featureChoiceMap["Fighting Style"],
      featureId: featureMap["Defense Fighting Style"],
    },
    {
      featureChoiceId: featureChoiceMap["Fighting Style"],
      featureId: featureMap["Dueling Fighting Style"],
    },
    {
      featureChoiceId: featureChoiceMap["Fighting Style"],
      featureId: featureMap["Great Weapon Fighting"],
    },
    {
      featureChoiceId: featureChoiceMap["Fighting Style"],
      featureId: featureMap["Two-Weapon Fighting"],
    },

    // Feats
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["Alert"],
    },
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["Athlete"],
    },
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["Lucky"],
    },
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["Mage Slayer"],
    },
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["Sentinel"],
    },
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["Sharpshooter"],
    },
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["Mobile"],
    },
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["Polearm Master"],
    },
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["Resilient"],
    },
    {
      featureChoiceId: featureChoiceMap["Feat"],
      featureId: featureMap["War Caster"],
    },
  ]

  await prisma.featureChoiceOption.createManyAndReturn({
    data: featureChoiceOptionsData,
    skipDuplicates: true
  })

  // Main Classes
  const classData = [
    {
      name: "Barbarian",
      description: "A fierce warrior of primitive background who can enter a battle rage.",
      customText: "[name] has returned from the wilds, bloodied but victorious, and will recount their battles on [date].",
      subclassChoiceLevel: 3,
    },
    {
      name: "Bard",
      description: "An inspiring magician whose power echoes the music of creation.",
      customText: "[name] has completed a new ballad and will perform it before an eager audience on [date].",
      subclassChoiceLevel: 3,
    },
    {
      name: "Cleric",
      description: "A priestly champion who wields divine magic in service of a higher power.",
      customText: "[name] has received a divine calling and will offer guidance and blessings on [date].",
      subclassChoiceLevel: 1,
    },
    {
      name: "Druid",
      description: "A priest of the Old Faith, wielding the powers of nature and wild shape.",
      customText: "[name] has communed with the spirits of nature and will meet beneath the old trees on [date].",
      subclassChoiceLevel: 2,
    },
    {
      name: "Fighter",
      description: "A master of martial combat, skilled with a variety of weapons and armor.",
      customText: "[name] has returned from training and is prepared to demonstrate their combat prowess on [date].",
      subclassChoiceLevel: 3,
    },
    {
      name: "Monk",
      description: "A master of martial arts, harnessing the power of ki to perform supernatural feats.",
      customText: "[name] has achieved a new state of inner balance and will spar in peaceful demonstration on [date].",
      subclassChoiceLevel: 3,
    },
    {
      name: "Paladin",
      description: "A holy warrior bound to a sacred oath, combining martial prowess and divine magic.",
      customText: "[name] has sworn a renewed oath and will stand in judgment and prayer on [date].",
      subclassChoiceLevel: 3,
    },
    {
      name: "Ranger",
      description: "A warrior who uses martial prowess and nature magic to combat threats on the edges of civilization.",
      customText: "[name] has tracked a dangerous threat and will report their findings on [date].",
      subclassChoiceLevel: 3,
    },
    {
      name: "Rogue",
      description: "A scoundrel who uses stealth and trickery to overcome obstacles and enemies.",
      customText: "[name] has completed a delicate job and will discreetly meet to discuss it on [date].",
      subclassChoiceLevel: 3,
    },
    {
      name: "Sorcerer",
      description: "A spellcaster who draws on inherent magic from a gift or bloodline.",
      customText: "[name] has felt a surge of uncontrolled magic and seeks counsel on [date].",
      subclassChoiceLevel: 1,
    },
    {
      name: "Warlock",
      description: "A wielder of magic derived from a pact with an otherworldly being.",
      customText: "[name] has received a troubling sign from their patron and will speak in secrecy on [date].",
      subclassChoiceLevel: 1,
    },
    {
      name: "Wizard",
      description: "A scholarly magic-user capable of manipulating the structures of reality.",
      customText: "[name] has completed arcane research and will present their findings on [date].",
      subclassChoiceLevel: 2,
    },
    {
      name: "Artificer",
      description: "A master of invention, creating magical devices and infusions.",
      customText: "[name] has finished a volatile invention and will test it carefully on [date].",
      subclassChoiceLevel: 3,
    },
  ]

  const classes = await prisma.class.createManyAndReturn({
    data: classData,
    skipDuplicates: true
  })

  const classMap = Object.fromEntries(classes.map(c => [c.name, c.id]))

  // Subclasses
  const subclassData = [
    // Barbarian
    {
      name: "Path of the Berserker",
      description: "A barbarian who embraces unrestrained fury.",
      customText: "[name] has lost themselves to battle rage and will recount the carnage on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Barbarian"],
    },
    {
      name: "Path of the Totem Warrior",
      description: "A barbarian who draws strength from animal spirits.",
      customText: "[name] has communed with their spirit totem and will share its wisdom on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Barbarian"],
    },

    // Bard
    {
      name: "College of Lore",
      description: "Bards who collect knowledge and secrets.",
      customText: "[name] has uncovered ancient stories and will recite forgotten lore on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Bard"],
    },
    {
      name: "College of Valor",
      description: "Bards who inspire allies in battle.",
      customText: "[name] has returned from the battlefield and will sing of heroic deeds on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Bard"],
    },

    // Cleric
    {
      name: "Life Domain",
      description: "Clerics devoted to healing and vitality.",
      customText: "[name] has tended the wounded and will offer healing prayers on [date].",
      subclassChoiceLevel: 1,
      superClassId: classMap["Cleric"],
    },
    {
      name: "War Domain",
      description: "Clerics who serve gods of war and conquest.",
      customText: "[name] has prepared rites of battle and will bless warriors on [date].",
      subclassChoiceLevel: 1,
      superClassId: classMap["Cleric"],
    },

    // Druid
    {
      name: "Circle of the Land",
      description: "Druids deeply connected to a specific terrain.",
      customText: "[name] has bonded with the land itself and will gather beneath open skies on [date].",
      subclassChoiceLevel: 2,
      superClassId: classMap["Druid"],
    },
    {
      name: "Circle of the Moon",
      description: "Druids skilled in powerful wild shape.",
      customText: "[name] has mastered new beast forms and will demonstrate them on [date].",
      subclassChoiceLevel: 2,
      superClassId: classMap["Druid"],
    },

    // Fighter
    {
      name: "Champion",
      description: "Fighters who rely on raw physical excellence.",
      customText: "[name] has honed their strength and will prove their prowess on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Fighter"],
    },
    {
      name: "Battle Master",
      description: "Fighters trained in tactical combat maneuvers.",
      customText: "[name] has refined new combat maneuvers and will instruct others on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Fighter"],
    },

    // Monk
    {
      name: "Way of the Open Hand",
      description: "Monks who master unarmed combat techniques.",
      customText: "[name] has perfected a new strike and will demonstrate balance on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Monk"],
    },
    {
      name: "Way of Shadow",
      description: "Monks who manipulate darkness and stealth.",
      customText: "[name] has moved unseen through the shadows and will meet quietly on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Monk"],
    },

    // Paladin
    {
      name: "Oath of Devotion",
      description: "Paladins who embody justice and honor.",
      customText: "[name] has reaffirmed their sacred vows and will lead prayers on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Paladin"],
    },
    {
      name: "Oath of Vengeance",
      description: "Paladins sworn to punish evil.",
      customText: "[name] has sworn retribution and will speak of justice on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Paladin"],
    },

    // Ranger
    {
      name: "Hunter",
      description: "Rangers who specialize in slaying dangerous foes.",
      customText: "[name] has tracked a deadly quarry and will report success on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Ranger"],
    },
    {
      name: "Beast Master",
      description: "Rangers who fight alongside an animal companion.",
      customText: "[name] and their loyal companion will present their bond on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Ranger"],
    },

    // Rogue
    {
      name: "Thief",
      description: "Rogues who excel at stealth and agility.",
      customText: "[name] has completed a flawless heist and will quietly meet on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Rogue"],
    },
    {
      name: "Assassin",
      description: "Rogues trained in deadly ambush tactics.",
      customText: "[name] has executed a precise strike and will debrief in secrecy on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Rogue"],
    },

    // Sorcerer
    {
      name: "Draconic Bloodline",
      description: "Sorcerers whose magic comes from dragon ancestry.",
      customText: "[name] has felt their draconic power surge and will reveal it on [date].",
      subclassChoiceLevel: 1,
      superClassId: classMap["Sorcerer"],
    },
    {
      name: "Wild Magic",
      description: "Sorcerers fueled by chaotic arcane forces.",
      customText: "[name] has triggered unpredictable magic and seeks control on [date].",
      subclassChoiceLevel: 1,
      superClassId: classMap["Sorcerer"],
    },

    // Warlock
    {
      name: "The Fiend",
      description: "Warlocks bound to infernal patrons.",
      customText: "[name] has received a fiery command from their patron and will answer it on [date].",
      subclassChoiceLevel: 1,
      superClassId: classMap["Warlock"],
    },
    {
      name: "The Great Old One",
      description: "Warlocks serving alien entities beyond comprehension.",
      customText: "[name] has heard whispers from beyond reality and will speak cautiously on [date].",
      subclassChoiceLevel: 1,
      superClassId: classMap["Warlock"],
    },

    // Wizard
    {
      name: "School of Evocation",
      description: "Wizards who specialize in destructive magic.",
      customText: "[name] has perfected a volatile spell and will test it on [date].",
      subclassChoiceLevel: 2,
      superClassId: classMap["Wizard"],
    },
    {
      name: "School of Illusion",
      description: "Wizards who manipulate perception and reality.",
      customText: "[name] has crafted convincing illusions and will unveil them on [date].",
      subclassChoiceLevel: 2,
      superClassId: classMap["Wizard"],
    },

    // Artificer
    {
      name: "Alchemist",
      description: "Artificers who brew magical concoctions.",
      customText: "[name] has completed a volatile mixture and will test its effects on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Artificer"],
    },
    {
      name: "Battle Smith",
      description: "Artificers who combine magic and martial combat.",
      customText: "[name] has upgraded their steel defender and will deploy it on [date].",
      subclassChoiceLevel: 3,
      superClassId: classMap["Artificer"],
    },
  ]

  const subclasses = await prisma.class.createManyAndReturn({
    data: subclassData,
    skipDuplicates: true
  })

  const subclassMap = Object.fromEntries(subclasses.map(c => [c.name, c.id]))

  // Characters
  const characterData = [
    {
      name: "Tharok Bloodfury",
      description: "A battle-hardened warrior driven by rage and survival.",
      level: 5,
      experience: 6500,
      hitPoints: 52,
      armorClass: 15,
      strength: 18,
      dexterity: 14,
      constitution: 16,
      intelligence: 8,
      wisdom: 12,
      charisma: 10,
      userId: user.id,
      raceId: raceMap["Half-Orc"],
    },
    {
      name: "Elowen Starwhisper",
      description: "An elegant elf whose magic weaves illusion and charm.",
      level: 6,
      experience: 14000,
      hitPoints: 34,
      armorClass: 13,
      strength: 8,
      dexterity: 16,
      constitution: 12,
      intelligence: 18,
      wisdom: 14,
      charisma: 12,
      userId: user.id,
      raceId: raceMap["Elf"],
    },
    {
      name: "Borin Stonehelm",
      description: "A stoic dwarf devoted to defending allies at all costs.",
      level: 4,
      experience: 2700,
      hitPoints: 45,
      armorClass: 18,
      strength: 16,
      dexterity: 10,
      constitution: 18,
      intelligence: 10,
      wisdom: 13,
      charisma: 8,
      userId: user.id,
      raceId: raceMap["Dwarf"],
    },
    {
      name: "Nyx Shadowstep",
      description: "A quick-handed rogue who thrives in darkness and secrets.",
      level: 7,
      experience: 23000,
      hitPoints: 42,
      armorClass: 16,
      strength: 10,
      dexterity: 18,
      constitution: 14,
      intelligence: 12,
      wisdom: 13,
      charisma: 14,
      userId: user.id,
      raceId: raceMap["Tiefling"],
    },
    {
      name: "Seraphiel Dawncrest",
      description: "A radiant warrior sworn to uphold justice and light.",
      level: 6,
      experience: 14000,
      hitPoints: 50,
      armorClass: 17,
      strength: 16,
      dexterity: 12,
      constitution: 14,
      intelligence: 10,
      wisdom: 14,
      charisma: 18,
      userId: user.id,
      raceId: raceMap["Aasimar"],
    },
    {
      name: "Fizzwick Geargrind",
      description: "A curious inventor always testing unstable creations.",
      level: 5,
      experience: 6500,
      hitPoints: 38,
      armorClass: 14,
      strength: 9,
      dexterity: 14,
      constitution: 14,
      intelligence: 18,
      wisdom: 12,
      charisma: 10,
      userId: user.id,
      raceId: raceMap["Gnome"],
    },
    {
      name: "Kaelin Swiftleaf",
      description: "A vigilant hunter who roams the wilds with quiet precision.",
      level: 4,
      experience: 2700,
      hitPoints: 40,
      armorClass: 15,
      strength: 12,
      dexterity: 17,
      constitution: 14,
      intelligence: 10,
      wisdom: 15,
      charisma: 10,
      userId: user.id,
      raceId: raceMap["Human"],
    },
    {
      name: "Mira Lightstep",
      description: "A cheerful halfling whose luck borders on supernatural.",
      level: 3,
      experience: 900,
      hitPoints: 28,
      armorClass: 14,
      strength: 8,
      dexterity: 16,
      constitution: 12,
      intelligence: 12,
      wisdom: 13,
      charisma: 15,
      userId: user.id,
      raceId: raceMap["Halfling"],
    },
    {
      name: "Zarion Flameborn",
      description: "A proud dragonborn wielding destructive elemental magic.",
      level: 6,
      experience: 14000,
      hitPoints: 48,
      armorClass: 15,
      strength: 14,
      dexterity: 12,
      constitution: 16,
      intelligence: 10,
      wisdom: 12,
      charisma: 18,
      userId: user.id,
      raceId: raceMap["Dragonborn"],
    },
    {
      name: "Sirrith Moonclaw",
      description: "A wandering tabaxi driven by curiosity and ancient ruins.",
      level: 5,
      experience: 6500,
      hitPoints: 36,
      armorClass: 16,
      strength: 10,
      dexterity: 18,
      constitution: 12,
      intelligence: 13,
      wisdom: 14,
      charisma: 11,
      userId: user.id,
      raceId: raceMap["Tabaxi"],
    },
  ]

  const characters = await prisma.character.createManyAndReturn({
    data: characterData,
    skipDuplicates: true
  })

  const characterMap = Object.fromEntries(characters.map(c => [c.name, c.id]))

  // SkillProficiencies

  const skillProficiencyData = [
    // Tharok Bloodfury (Barbarian)
    {
      characterId: characterMap["Tharok Bloodfury"],
      skillId: skillMap["Athletics"],
      isExpertise: true,
    },
    {
      characterId: characterMap["Tharok Bloodfury"],
      skillId: skillMap["Intimidation"],
      isExpertise: false,
    },

    // Elowen Starwhisper (Wizard)
    {
      characterId: characterMap["Elowen Starwhisper"],
      skillId: skillMap["Arcana"],
      isExpertise: true,
    },
    {
      characterId: characterMap["Elowen Starwhisper"],
      skillId: skillMap["History"],
      isExpertise: false,
    },

    // Borin Stonehelm (Fighter)
    {
      characterId: characterMap["Borin Stonehelm"],
      skillId: skillMap["Athletics"],
      isExpertise: false,
    },
    {
      characterId: characterMap["Borin Stonehelm"],
      skillId: skillMap["Perception"],
      isExpertise: false,
    },

    // Nyx Shadowstep (Rogue)
    {
      characterId: characterMap["Nyx Shadowstep"],
      skillId: skillMap["Stealth"],
      isExpertise: true,
    },
    {
      characterId: characterMap["Nyx Shadowstep"],
      skillId: skillMap["Sleight of Hand"],
      isExpertise: true,
    },

    // Seraphiel Dawncrest (Paladin)
    {
      characterId: characterMap["Seraphiel Dawncrest"],
      skillId: skillMap["Persuasion"],
      isExpertise: false,
    },
    {
      characterId: characterMap["Seraphiel Dawncrest"],
      skillId: skillMap["Religion"],
      isExpertise: false,
    },

    // Fizzwick Geargrind (Artificer)
    {
      characterId: characterMap["Fizzwick Geargrind"],
      skillId: skillMap["Investigation"],
      isExpertise: true,
    },
    {
      characterId: characterMap["Fizzwick Geargrind"],
      skillId: skillMap["Arcana"],
      isExpertise: false,
    },

    // Kaelin Swiftleaf (Ranger)
    {
      characterId: characterMap["Kaelin Swiftleaf"],
      skillId: skillMap["Survival"],
      isExpertise: true,
    },
    {
      characterId: characterMap["Kaelin Swiftleaf"],
      skillId: skillMap["Perception"],
      isExpertise: false,
    },

    // Mira Lightstep (Bard)
    {
      characterId: characterMap["Mira Lightstep"],
      skillId: skillMap["Performance"],
      isExpertise: true,
    },
    {
      characterId: characterMap["Mira Lightstep"],
      skillId: skillMap["Deception"],
      isExpertise: false,
    },

    // Zarion Flameborn (Sorcerer)
    {
      characterId: characterMap["Zarion Flameborn"],
      skillId: skillMap["Intimidation"],
      isExpertise: false,
    },
    {
      characterId: characterMap["Zarion Flameborn"],
      skillId: skillMap["Arcana"],
      isExpertise: false,
    },

    // Sirrith Moonclaw (Monk/Rogue-style)
    {
      characterId: characterMap["Sirrith Moonclaw"],
      skillId: skillMap["Acrobatics"],
      isExpertise: true,
    },
    {
      characterId: characterMap["Sirrith Moonclaw"],
      skillId: skillMap["Stealth"],
      isExpertise: false,
    },
  ]

  await prisma.skillProficiency.createManyAndReturn({
    data: skillProficiencyData,
    skipDuplicates: true
  })

  // Appointments
  const appointmentData = [
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: characterMap["Nyx Shadowstep"],
    },
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: characterMap["Seraphiel Dawncrest"],
    },
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: characterMap["Fizzwick Geargrind"],
    },
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: characterMap["Mira Lightstep"],
    },
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: characterMap["Sirrith Moonclaw"],
    },
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: characterMap["Elowen Starwhisper"],
    },
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: characterMap["Zarion Flameborn"],
    },
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: characterMap["Kaelin Swiftleaf"],
    },
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: characterMap["Borin Stonehelm"],
    },
    {
      title: "D&D session",
      description: "Starting new d&d session",
      date: new Date(Date.now()),
      userId: user.id,
      characterId: null,
    },
  ]

  await prisma.appointment.createManyAndReturn({
    data: appointmentData,
    skipDuplicates: true
  })

  // FeatureDecisions
  const characterFeatureDecisionData = [
    {
      characterId: characterMap["Tharok Bloodfury"],
      featureId: featureMap["Great Weapon Fighting"],
    },
    {
      characterId: characterMap["Elowen Starwhisper"],
      featureId: featureMap["War Caster"],
    },
    {
      characterId: characterMap["Borin Stonehelm"],
      featureId: featureMap["Defense Fighting Style"],
    },
    {
      characterId: characterMap["Nyx Shadowstep"],
      featureId: featureMap["Alert"],
    },
    {
      characterId: characterMap["Seraphiel Dawncrest"],
      featureId: featureMap["Sentinel"],
    },
    {
      characterId: characterMap["Fizzwick Geargrind"],
      featureId: featureMap["Resilient"],
    },
    {
      characterId: characterMap["Kaelin Swiftleaf"],
      featureId: featureMap["Archery Fighting Style"],
    },
    {
      characterId: characterMap["Mira Lightstep"],
      featureId: featureMap["Lucky"],
    },
    {
      characterId: characterMap["Zarion Flameborn"],
      featureId: featureMap["War Caster"],
    },
    {
      characterId: characterMap["Sirrith Moonclaw"],
      featureId: featureMap["Mobile"],
    },
  ]

  await prisma.characterFeatureDecision.createManyAndReturn({
    data: characterFeatureDecisionData,
    skipDuplicates: true
  })

  // ClassSpells
  const classSpellData = [
    // Wizard
    { classId: classMap["Wizard"], spellId: spellMap["Fire Bolt"], obtainedAtLevel: 1 },
    { classId: classMap["Wizard"], spellId: spellMap["Thunderwave"], obtainedAtLevel: 1 },
    { classId: classMap["Wizard"], spellId: spellMap["Magic Missile"], obtainedAtLevel: 1 },
    { classId: subclassMap["School of Evocation"], spellId: spellMap["Fireball"], obtainedAtLevel: 5 },

    // Cleric
    { classId: classMap["Cleric"], spellId: spellMap["Prestidigitation"], obtainedAtLevel: 1 },
    { classId: classMap["Cleric"], spellId: spellMap["Cure Wounds"], obtainedAtLevel: 1 },
    { classId: classMap["Cleric"], spellId: spellMap["Detect Magic"], obtainedAtLevel: 1 },
    { classId: classMap["Cleric"], spellId: spellMap["Teleportation Circle"], obtainedAtLevel: 5 },

    // Druid
    { classId: classMap["Druid"], spellId: spellMap["Misty Step"], obtainedAtLevel: 1 },
    { classId: classMap["Druid"], spellId: spellMap["Invisibility"], obtainedAtLevel: 1 },
    { classId: classMap["Druid"], spellId: spellMap["Sleep"], obtainedAtLevel: 1 },
    { classId: classMap["Druid"], spellId: spellMap["Teleportation Circle"], obtainedAtLevel: 5 },

    // Bard
    { classId: classMap["Bard"], spellId: spellMap["Polymorph"], obtainedAtLevel: 1 },
    { classId: classMap["Bard"], spellId: spellMap["Disguise Self"], obtainedAtLevel: 1 },
    { classId: classMap["Bard"], spellId: spellMap["Hold Person"], obtainedAtLevel: 1 },
    { classId: subclassMap["College of Lore"], spellId: spellMap["Dominate Monster"], obtainedAtLevel: 3 },

    // Sorcerer
    { classId: classMap["Sorcerer"], spellId: spellMap["Cone of Cold"], obtainedAtLevel: 1 },
    { classId: classMap["Sorcerer"], spellId: spellMap["Shield"], obtainedAtLevel: 1 },
    { classId: classMap["Sorcerer"], spellId: spellMap["Wall of Force"], obtainedAtLevel: 1 },

    // Warlock
    { classId: classMap["Warlock"], spellId: spellMap["Time Stop"], obtainedAtLevel: 1 },
    { classId: classMap["Warlock"], spellId: spellMap["Misty Step"], obtainedAtLevel: 1 },
    { classId: classMap["Warlock"], spellId: spellMap["Greater Invisibility"], obtainedAtLevel: 1 },

    // Paladin
    { classId: classMap["Paladin"], spellId: spellMap["Cure Wounds"], obtainedAtLevel: 2 },
    { classId: classMap["Paladin"], spellId: spellMap["Dispel Magic"], obtainedAtLevel: 2 },

    // Ranger
    { classId: classMap["Ranger"], spellId: spellMap["Disguise Self"], obtainedAtLevel: 2 },
    { classId: classMap["Ranger"], spellId: spellMap["Greater Invisibility"], obtainedAtLevel: 2 },

    { classId: subclassMap["Thief"], spellId: spellMap["Disguise Self"], obtainedAtLevel: 3 },
    { classId: subclassMap["Battle Master"], spellId: spellMap["Shield"], obtainedAtLevel: 3 },
    { classId: subclassMap["Way of Shadow"], spellId: spellMap["Meteor Swarm"], obtainedAtLevel: 3 },
  ]

  await prisma.classSpell.createManyAndReturn({
    data: classSpellData,
    skipDuplicates: true
  })

  // ClassFeatures
  const classFeatureData = [
    // Barbarian
    { classId: classMap["Barbarian"], featureId: featureMap["Rage"], obtainedAtLevel: 1 },
    { classId: classMap["Barbarian"], featureId: featureMap["Unarmored Defense"], obtainedAtLevel: 1 },
    { classId: classMap["Barbarian"], featureId: featureMap["Brutal Critical"], obtainedAtLevel: 2 },

    // Fighter
    { classId: classMap["Fighter"], featureId: featureMap["Indomitable"], obtainedAtLevel: 1 },
    { classId: classMap["Fighter"], featureId: featureMap["Second Wind"], obtainedAtLevel: 1 },
    { classId: classMap["Fighter"], featureId: featureMap["Action Surge"], obtainedAtLevel: 2 },

    // Paladin
    { classId: classMap["Paladin"], featureId: featureMap["Divine Smite"], obtainedAtLevel: 1 },
    { classId: classMap["Paladin"], featureId: featureMap["Extra Attack"], obtainedAtLevel: 1 },
    { classId: classMap["Paladin"], featureId: featureMap["Brutal Critical"], obtainedAtLevel: 2 },

    // Rogue
    { classId: classMap["Rogue"], featureId: featureMap["Sneak Attack"], obtainedAtLevel: 1 },
    { classId: classMap["Rogue"], featureId: featureMap["Sneak of Shadows"], obtainedAtLevel: 1 },
    { classId: classMap["Rogue"], featureId: featureMap["Cunning Action"], obtainedAtLevel: 2 },

    // Wizard
    { classId: classMap["Wizard"], featureId: featureMap["Arcane Recovery"], obtainedAtLevel: 1 },
    { classId: classMap["Wizard"], featureId: featureMap["Spellcasting"], obtainedAtLevel: 1 },
    { classId: classMap["Wizard"], featureId: featureMap["Spell Mastery"], obtainedAtLevel: 2 },

    // Cleric
    { classId: classMap["Cleric"], featureId: featureMap["Divine Intervention"], obtainedAtLevel: 1 },
    { classId: classMap["Cleric"], featureId: featureMap["Channel Divinity"], obtainedAtLevel: 2 },
    { classId: classMap["Cleric"], featureId: featureMap["Spellcasting"], obtainedAtLevel: 1 },

    // Druid
    { classId: classMap["Druid"], featureId: featureMap["Natural Explorer"], obtainedAtLevel: 2 },
    { classId: classMap["Druid"], featureId: featureMap["Spellcasting"], obtainedAtLevel: 1 },
    { classId: classMap["Druid"], featureId: featureMap["Feral Instinct"], obtainedAtLevel: 2 },

    // Bard
    { classId: classMap["Bard"], featureId: featureMap["Danger Sense"], obtainedAtLevel: 1 },
    { classId: classMap["Bard"], featureId: featureMap["Spellcasting"], obtainedAtLevel: 1 },
    { classId: classMap["Bard"], featureId: featureMap["Aura of Protection"], obtainedAtLevel: 2 },

    // Sorcerer
    { classId: classMap["Sorcerer"], featureId: featureMap["Aura of Protection"], obtainedAtLevel: 2 },
    { classId: classMap["Sorcerer"], featureId: featureMap["Spellcasting"], obtainedAtLevel: 1 },
    { classId: classMap["Sorcerer"], featureId: featureMap["Spell Mastery"], obtainedAtLevel: 1 },

    // Warlock
    { classId: classMap["Warlock"], featureId: featureMap["Spellcasting"], obtainedAtLevel: 1 },
    { classId: classMap["Warlock"], featureId: featureMap["Spell Mastery"], obtainedAtLevel: 1 },
    { classId: classMap["Warlock"], featureId: featureMap["Eldritch Invocations"], obtainedAtLevel: 2 },
  ]

  await prisma.classFeature.createManyAndReturn({
    data: classFeatureData,
    skipDuplicates: true
  })

  // ClassFeatureChoices
  const classFeatureChoiceData = classes.map(c => ({
    classId: c.id,
    featureChoiceId: featureChoiceMap["Feat"],
    obtainedAtLevel: 4,
  }))

  await prisma.classFeatureChoice.createManyAndReturn({
    data: classFeatureChoiceData,
    skipDuplicates: true
  })

  // CharacterClasses
  const characterClassData = [
    // Tharok Bloodfury
    { characterId: characterMap["Tharok Bloodfury"], classId: classMap["Barbarian"] },
    { characterId: characterMap["Tharok Bloodfury"], classId: subclassMap["Path of the Berserker"] },

    // Elowen Starwhisper
    { characterId: characterMap["Elowen Starwhisper"], classId: classMap["Wizard"] },
    { characterId: characterMap["Elowen Starwhisper"], classId: subclassMap["School of Evocation"] },

    // Borin Stonehelm
    { characterId: characterMap["Borin Stonehelm"], classId: classMap["Fighter"] },
    { characterId: characterMap["Borin Stonehelm"], classId: subclassMap["Champion"] },

    // Nyx Shadowstep
    { characterId: characterMap["Nyx Shadowstep"], classId: classMap["Rogue"] },
    { characterId: characterMap["Nyx Shadowstep"], classId: subclassMap["Thief"] },

    // Seraphiel Dawncrest
    { characterId: characterMap["Seraphiel Dawncrest"], classId: classMap["Paladin"] },
    { characterId: characterMap["Seraphiel Dawncrest"], classId: subclassMap["Oath of Devotion"] },

    // Fizzwick Geargrind
    { characterId: characterMap["Fizzwick Geargrind"], classId: classMap["Artificer"] },
    { characterId: characterMap["Fizzwick Geargrind"], classId: subclassMap["Alchemist"] },

    // Kaelin Swiftleaf
    { characterId: characterMap["Kaelin Swiftleaf"], classId: classMap["Ranger"] },
    { characterId: characterMap["Kaelin Swiftleaf"], classId: subclassMap["Hunter"] },

    // Mira Lightstep
    { characterId: characterMap["Mira Lightstep"], classId: classMap["Bard"] },
    { characterId: characterMap["Mira Lightstep"], classId: subclassMap["College of Lore"] },

    // Zarion Flameborn
    { characterId: characterMap["Zarion Flameborn"], classId: classMap["Sorcerer"] },
    { characterId: characterMap["Zarion Flameborn"], classId: subclassMap["Draconic Bloodline"] },

    // Sirrith Moonclaw
    { characterId: characterMap["Sirrith Moonclaw"], classId: classMap["Monk"] },
    { characterId: characterMap["Sirrith Moonclaw"], classId: subclassMap["Way of Shadow"] },
  ]

  await prisma.characterClass.createManyAndReturn({
    data: characterClassData,
    skipDuplicates: true
  })

  console.log('Prod seeding complete!')
}
