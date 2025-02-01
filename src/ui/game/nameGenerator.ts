export default function generateRandomName() {
    const adjectives = [
        "Swift", "Brave", "Mighty", "Clever", "Shadow", "Fierce", "Loyal", "Noble", "Radiant", "Silent",
        "Cunning", "Valiant", "Eternal", "Mystic", "Golden", "Iron", "Savage", "Divine", "Ancient", "Wise",
        "Dark", "Bright", "Stormy", "Thunder", "Frost", "Blazing", "Hidden", "Majestic", "Royal", "Vivid",
        "Epic", "Legendary", "Mysterious", "Enchanted", "Glorious", "Infernal", "Celestial", "Fabled", "Heroic", "Ruthless",
        "Spectral", "Ethereal", "Invisible", "Titanic", "Vengeful", "Wicked", "Zealous", "Abyssal", "Arcane", "Burning",
        "Chilling", "Daring", "Eclipsed", "Frozen", "Grim", "Hallowed", "Immortal", "Jagged", "Keen", "Luminous",
        "Mythic", "Night", "Obsidian", "Primal", "Quicksilver", "Raging", "Searing", "Thundering", "Unbreakable", "Vorpal",
        "Wailing", "Xenon", "Yearning", "Zephyr", "Aether", "Blazing", "Crimson", "Dusky", "Ebon", "Fiery",
        "Glowing", "Hollow", "Icy", "Jade", "Knightly", "Lunar", "Molten", "Nebula", "Onyx", "Pale",
        "Quartz", "Rusty", "Solar", "Terra", "Umbra", "Violet", "Waning", "Xeric", "Yonder", "Zinc",
        "Arid", "Brisk", "Cerulean", "Dappled", "Ember", "Fleeting", "Gossamer", "Hazy", "Indigo", "Jovial",
        "Kinetic", "Lush", "Misty", "Nimble", "Opulent", "Pristine", "Quirky", "Rustic", "Serene", "Tidal",
        "Ultra", "Verdant", "Wispy", "Xenial", "Yielding", "Zesty", "Amiable", "Bountiful", "Cascade", "Dewy",
        "Effervescent", "Flourishing", "Gleaming", "Harmonious", "Infinite", "Jubilant", "Kaleidoscopic", "Lustrous", "Melodic", "Nectar",
        "Ornate", "Piquant", "Quixotic", "Resplendent", "Sapphire", "Tranquil", "Utopian", "Vivid", "Whimsical", "Xylophonic",
        "Yare", "Zany", "Aplomb", "Bucolic", "Cosmic", "Dulcet", "Elysian", "Frolic", "Gilded", "Halcyon",
        "Iridescent", "Jocund", "Kismet", "Lithe", "Mirthful", "Noble", "Oasis", "Pellucid", "Quintessential", "Radiant",
        "Sylvan", "Talismanic", "Unfettered", "Venerable", "Wondrous", "Xenogenesis", "Yugen", "Zephyrous"
    ];

    const nouns = [
        "Falcon", "Tiger", "Warrior", "Phoenix", "Ninja", "Dragon", "Wolf", "Eagle", "Lion", "Panther",
        "Serpent", "Bear", "Hawk", "Raven", "Leopard", "Griffin", "Samurai", "Knight", "Warlock", "Mage",
        "Sorcerer", "Rogue", "Berserker", "Paladin", "Archer", "Sniper", "Gladiator", "Valkyrie", "Centaur", "Minotaur",
        "Giant", "Titan", "Colossus", "Behemoth", "Leviathan", "Kraken", "Hydra", "Chimera", "Basilisk", "Gorgon",
        "Pegasus", "Unicorn", "Wyvern", "Manticore", "Sphinx", "Cyclops", "Satyr", "Dryad", "Nymph", "Elemental",
        "Phantom", "Specter", "Wraith", "Banshee", "Revenant", "Lich", "Necromancer", "Shaman", "Druid", "Priest",
        "Monk", "Bard", "Ranger", "Assassin", "Spy", "Mercenary", "Pirate", "Corsair", "Viking", "Barbarian",
        "Nomad", "Wanderer", "Explorer", "Adventurer", "Traveler", "Pioneer", "Settler", "Conqueror", "Emperor", "King",
        "Queen", "Prince", "Princess", "Lord", "Lady", "Duke", "Duchess", "Baron", "Baroness", "Knight",
        "Squire", "Peasant", "Citizen", "Guard", "Sentinel", "Watcher", "Protector", "Defender", "Champion", "Hero",
        "Villain", "Outlaw", "Renegade", "Rebel", "Revolutionary", "Martyr", "Savior", "Messiah", "Prophet", "Oracle",
        "Seer", "Visionary", "Dreamer", "Creator", "Destroyer", "Architect", "Engineer", "Inventor", "Scientist", "Alchemist",
        "Artisan", "Craftsman", "Blacksmith", "Weaver", "Potter", "Sculptor", "Painter", "Musician", "Dancer", "Actor",
        "Poet", "Writer", "Scholar", "Sage", "Philosopher", "Teacher", "Mentor", "Guide", "Leader", "Commander",
        "General", "Admiral", "Captain", "Lieutenant", "Sergeant", "Corporal", "Private", "Soldier", "Marine", "Sailor",
        "Pilot", "Astronaut", "Cosmonaut", "Explorer", "Trailblazer", "Pathfinder", "Scout", "Rover", "Voyager", "Navigator",
        "Cartographer", "Geographer", "Historian", "Archeologist", "Anthropologist", "Biologist", "Chemist", "Physicist", "Astronomer", "Mathematician",
        "Doctor", "Nurse", "Healer", "Medic", "Surgeon", "Pharmacist", "Therapist", "Counselor", "Psychologist", "Psychiatrist",
        "Judge", "Lawyer", "Attorney", "Barrister", "Advocate", "Prosecutor", "Defender", "Juror", "Witness", "Detective",
        "Investigator", "Inspector", "Officer", "Agent", "Spy", "Diplomat", "Ambassador", "Envoy", "Delegate", "Representative",
        "Senator", "Congressman", "Governor", "Mayor", "Sheriff", "Constable", "Marshall", "Ranger", "Trooper", "Patrolman"
    ];
    return `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`;
};