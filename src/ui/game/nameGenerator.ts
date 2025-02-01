export default function generateRandomName() {
    const adjectives = [
        "Thunderstrike", "Bloodmoon", "Shadowveil", "Frostfang", "Doombringer", "Soulreaper", "Netherflame", "Stormcaller", "Ironclad", "Venomshade",
        "Dragonheart", "Nightshade", "Blazefury", "Darkthorn", "Widowmaker", "Skullcrusher", "Grimshade", "Hellfire", "Voidwalker", "Deathwhisper",
        "Runeclaw", "Blackstorm", "Crimsonfang", "Ghostblade", "Frostbane", "Emberflare", "Wraithblade", "Soulforge", "Obsidian", "Bloodthorn",
        "Stormrider", "Dreadfang", "Shadowflame", "Ironjaw", "Nightbane", "Frostwind", "Doomshade", "Soulblade", "Netherstorm", "Thunderfang",
        "Darkflame", "Bloodfang", "Grimclaw", "Hellthorn", "Voidfang", "Deathflare", "Runeblade", "Blackfang", "Crimsonstorm", "Ghostflame",
        "Frostreaper", "Emberthorn", "Wraithfang", "Soulshade", "Obsidianflame", "Bloodstorm", "Stormfang", "Dreadflame", "Shadowthorn", "Ironflame",
        "Nightflare", "Frostshade", "Doomflame", "Soulthorn", "Netherfang", "Thunderstorm", "Darkthorn", "Bloodflame", "Grimfang", "Hellshade",
        "Voidstorm", "Deaththorn", "Runeflame", "Blackthorn", "Crimsonflame", "Ghostthorn", "Frostflame", "Emberstorm", "Wraiththorn", "Soulflame",
        "Obsidianthorn", "Bloodflame", "Stormthorn", "Dreadstorm", "Shadowflame", "Ironthorn", "Nightstorm", "Frostflame", "Doomstorm", "Soulflame",
        "Netherthorn", "Thunderflame", "Darkstorm", "Bloodthorn", "Grimstorm", "Hellflame", "Voidthorn", "Deathstorm", "Runethorn", "Blackflame",
        "Crimsonthorn", "Ghoststorm", "Frostthorn", "Emberflame", "Wraithstorm", "Soulthorn", "Obsidianstorm", "Bloodthorn", "Stormflame", "Dreadthorn"
    ];

    const nouns = [
        "Reaper", "Warlord", "Overlord", "Nemesis", "Vanguard", "Sentinel", "Phantom", "Specter", "Titan", "Behemoth",
        "Colossus", "Leviathan", "Kraken", "Hydra", "Chimera", "Basilisk", "Gorgon", "Pegasus", "Unicorn", "Wyvern",
        "Manticore", "Sphinx", "Cyclops", "Satyr", "Dryad", "Nymph", "Elemental", "Banshee", "Revenant", "Lich",
        "Necromancer", "Shaman", "Druid", "Warlock", "Sorcerer", "Mage", "Archmage", "Berserker", "Gladiator", "Valkyrie",
        "Centaur", "Minotaur", "Giant", "Titan", "Colossus", "Behemoth", "Leviathan", "Kraken", "Hydra", "Chimera",
        "Basilisk", "Gorgon", "Pegasus", "Unicorn", "Wyvern", "Manticore", "Sphinx", "Cyclops", "Satyr", "Dryad",
        "Nymph", "Elemental", "Banshee", "Revenant", "Lich", "Necromancer", "Shaman", "Druid", "Warlock", "Sorcerer",
        "Mage", "Archmage", "Berserker", "Gladiator", "Valkyrie", "Centaur", "Minotaur", "Giant", "Titan", "Colossus",
        "Behemoth", "Leviathan", "Kraken", "Hydra", "Chimera", "Basilisk", "Gorgon", "Pegasus", "Unicorn", "Wyvern",
        "Manticore", "Sphinx", "Cyclops", "Satyr", "Dryad", "Nymph", "Elemental", "Banshee", "Revenant", "Lich",
        "Necromancer", "Shaman", "Druid", "Warlock", "Sorcerer", "Mage", "Archmage", "Berserker", "Gladiator", "Valkyrie"
    ];
    return `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`;
};