// EDIT THIS FILE TO UPDATE THE WIKI.
// Every page is built from the lists below. Keep the commas and quotes.

const WIKI = {
  playUrl: "https://www.roblox.com/games/5584024582/The-Rake-Hour-Test",

  // Everyone currently gets double XP from hours and Rake kills.
  // XP numbers in "hours" are the base values. Set this to 1 when double XP ends.
  xpMultiplier: 2,

  // ---------------------------------------------------------------- HOURS
  // hp: base health (300 more is added per player). "inf" = cannot be killed.
  // rarity: Common, Uncommon, Rare, Very rare, Extremely rare, Event
  // stunBy: all = weapons and deployables, deployables, none
  // color: name color on the page. img: file from the img folder (optional)
  hours: [
    { name: "Rage Hour", img: "rage", rarity: "Common", color: "#e8413f", hp: 4000, damage: 35, attack: 0.9, speed: 38, time: 120, points: 125, xp: 100, stunBy: "deployables", trackers: true,
      about: "The Rake loses his temper. Every 30 seconds every player starts bleeding for 10 seconds, so bring something that heals.",
      evo: { name: "Ultra Fury", img: "ultra-fury", color: "#ff5a3c", below: 20, hp: 8000, damage: 60, attack: 0.9, speed: 40, time: 180, points: 215, xp: 300, stunBy: "none", trackers: false } },

    { name: "Storm Hour", img: "storm", rarity: "Common", color: "#9db8c7", hp: 3000, damage: 25, attack: 1, speed: 40, time: 210, points: 125, xp: 200, stunBy: "deployables", trackers: false,
      about: "Lightning strikes random places on the map for the whole hour." },

    { name: "Ghost Hour", img: "ghost", rarity: "Common", color: "#b9c0c4", hp: 1500, damage: 15, attack: 0.8, speed: 38, time: 128, points: 125, xp: 200, stunBy: "deployables", trackers: false, reward: "Ghost Scythe",
      about: "The Rake is almost invisible and his name tag is hidden. Listen for him and watch the grass.",
      evo: { name: "The Undead's Revenge", color: "#78f0be", below: 10, hp: 5000, damage: 25, attack: 0.6, speed: 38, time: 200, points: 300, xp: 500, stunBy: "none", trackers: false, reward: "Spawner Staff", img: "undead",
        about: "Skeletons crawl out of the ground around players and hunt them together with the Rake." } },

    { name: "Clone Hour", rarity: "Common", color: "#ffffff", hp: 3000, damage: 25, attack: 1, speed: 40, time: 180, points: 225, xp: 350, stunBy: "deployables", trackers: true, img: "clone",
      about: "The Rake makes a white copy of himself. Both have their own health and prefer to chase different players." },

    { name: "Baseball Hour", img: "baseball", rarity: "Uncommon", color: "#f2f2f2", hp: 3000, damage: 25, attack: 1, speed: 40, time: 200, points: 115, xp: 150, stunBy: "all", trackers: true,
      about: "The Rake carries a baseball bat. Every hit sends you flying across the map." },

    { name: "Sadness Hour", img: "sadness", rarity: "Uncommon", color: "#a5adb3", hp: 1500, damage: 15, attack: 1.3, speed: 25, time: 95, points: 50, xp: 150, stunBy: "all", trackers: true,
      about: "The easiest hour. The world turns black and white, and the Rake is slow, weak and can be stunned by anything." },

    { name: "Heavenly Hour", rarity: "Uncommon", color: "#ffe28c", hp: 2500, damage: 18, attack: 1, speed: 40, time: 265, points: 125, xp: 160, stunBy: "deployables", trackers: true, reward: "Heavenly Stun Stick", img: "heavenly",
      about: "The Rake grows wings. He hits softly, but the hour is long and can turn into Seraphim's Wrath early.",
      evo: { name: "Seraphim's Wrath", img: "seraphim", color: "#ffde8a", below: 85, hp: 8000, damage: 80, attack: 0.9, speed: 43, time: 155, points: 250, xp: 500, stunBy: "none", trackers: true, reward: "Edict",
        about: "Two angel healers appear next to the Rake and keep restoring his health. Deal with them first." } },

    { name: "Hell Hour", rarity: "Uncommon", color: "#ff4a3a", hp: 6666, damage: 66, attack: 1, speed: 38, time: 260, points: 500, xp: 600, stunBy: "deployables", trackers: false, img: "hell",
      about: "A tough, hard-hitting hour with one of the best payouts you will see regularly.",
      evo: { name: "Eternal Damnation", img: "eternal", color: "#ff7f1e", below: 50, hp: "inf", damage: 80, attack: 0.9, speed: 43, time: 180, points: 250, xp: 500, stunBy: "none", trackers: false,
        about: "The Rake cannot be killed. Stay alive until the timer runs out." } },

    { name: "Fishing Hour", img: "fishing", rarity: "Rare", color: "#a9cfe6", hp: 3000, damage: 25, attack: 1, speed: 25, time: 324, points: 200, xp: 250, stunBy: "deployables", trackers: true, reward: "Killer Fish",
      about: "The Rake is slow, but he throws a fishing rod and pulls you to him from far away. He can also catch skeletons and healers.",
      evo: { name: "The Great Flood", color: "#6ebeff", below: 20, hp: 8000, damage: 50, attack: 1, speed: 32, time: 120, points: 400, xp: 450, stunBy: "none", trackers: true, img: "flood",
        about: "Water rises for 30 seconds and covers most of the map. Get to high ground." } },

    { name: "Darkness Hour", img: "darkness", rarity: "Rare", color: "#8f979c", hp: 2000, damage: 25, attack: 1.2, speed: 45, time: 120, points: 125, xp: 210, stunBy: "deployables", trackers: false,
      about: "The map goes dark and the Rake's name tag disappears. Night Vision Goggles or a Glow Potion help a lot." },

    { name: "Blizzard Hour", img: "blizzard", rarity: "Rare", color: "#d5e9f5", hp: 3000, damage: 25, attack: 0.9, speed: 38, time: 180, points: 150, xp: 285, stunBy: "deployables", trackers: false, reward: "Candy Cane",
      about: "A snowstorm covers the map and the Rake turns into a yeti." },

    { name: "Calamity Hour", img: "calamity", rarity: "Rare", color: "#c08bea", hp: 7500, damage: 45, attack: 1, speed: 40, time: 255, points: 175, xp: 300, stunBy: "deployables", trackers: true,
      about: "No tricks, just a very healthy Rake for more than four minutes." },

    { name: "Death Hour", img: "death", rarity: "Rare", color: "#8f8f8f", hp: 5000, damage: 75, attack: 1.2, speed: 45, time: 145, points: 140, xp: 200, stunBy: "deployables", trackers: true,
      about: "The Rake is very fast and two hits are enough to kill a player without armor." },

    { name: "Corrupted Hour", img: "corrupted", rarity: "Very rare", color: "#8f8dff", hp: 6000, damage: 85, attack: 1, speed: 45, time: 222, points: 500, xp: 400, stunBy: "none", trackers: false,
      about: "Fast, strong and impossible to stun. Trackers do not work either." },

    { name: "Final Hour", img: "final", rarity: "Extremely rare", color: "#a9afc9", hp: 7500, damage: 85, attack: 1, speed: 45, time: 155, points: 1200, xp: 900, stunBy: "none", trackers: true, reward: "Dragon Slayer",
      about: "The Rake grows black wings. This is one of the hardest hours in the game. Survive it to get the Dragon Slayer." },

    { name: "Chaos Hour", rarity: "Extremely rare", color: "#ff9a2e", hp: "mix", damage: "mix", attack: "mix", speed: "mix", time: "mix", points: 1250, xp: 1000, stunBy: "mix", trackers: "mix", img: "chaos",
      about: "Three random hours at once. The Rake gets the highest health, damage and speed of the three, and their abilities and looks are mixed together. The names of the picked hours are shown on screen." },

    { name: "Hacker Hour", img: "hacker", rarity: "Extremely rare", color: "#4fe07a", hp: "inf", damage: 150, attack: 0.7, speed: 50, time: 130, points: 1500, xp: 1000, stunBy: "none", trackers: false, reward: "Glitched Crucible",
      about: "The Rake cannot be killed or stunned and most players die in one hit. Run, hide and wait for the timer." },

    { name: "Spooky Hour", img: "spooky", rarity: "Event", color: "#f0ad3d", hp: 2500, damage: 25, attack: 0.8, speed: 38, time: 116, points: 250, xp: 350, stunBy: "none", trackers: false,
      about: "Halloween only. The Rake wears a ghost costume. It gives the Pumpkin Launcher during the event." }
  ],

  // ------------------------------------------------------------ MUTATIONS
  mutations: [
    { name: "Heavy", emoji: "💪", img: "heavy", color: "#e8a184",
      about: "A huge, muscular Rake with double health. The extra health also counts during hours.",
      facts: ["Double health", "By far the most likely mutation after a fast kill"] },
    { name: "Ice Monster", emoji: "🧊", img: "ice", color: "#96e1ff",
      about: "Covered in ice spikes. Freezing and slowing him does nothing.",
      facts: ["Immune to Frost", "Immune to Slowdown"] },
    { name: "Lava Fiend", emoji: "🔥", img: "lava", color: "#ff8a3c",
      about: "Burning from head to toe, and he can set you on fire too.",
      facts: ["Immune to Burning", "30% chance to burn you on hit: 2 damage per second for 3 seconds"] },
    { name: "Toxic Monster", emoji: "☣️", img: "toxic", color: "#8df05a",
      about: "Dripping with glowing slime. His claws are poisonous.",
      facts: ["Immune to Acid", "30% chance to poison you on hit: 2 damage per second for 3 seconds"] },
    { name: "Mini", emoji: "🤏", img: "mini", color: "#ffdc78",
      about: "A tiny Rake with a higher voice. Same health and damage as usual, just much harder to hit.",
      facts: ["40% smaller"] }
  ],

  // ---------------------------------------------------------------- ITEMS
  // icon: file name from img/icons without ".webp"
  melees: [
    { name: "Stun Stick", icon: "stunstick", get: "Starter weapon", damage: 20, head: 1.5, cooldown: 0.7, stun: 1 },
    { name: "Combat Knife", icon: "combatknife", get: "Level 5", tier: 1, damage: 23, head: 1.5, cooldown: 0.3, stun: 1 },
    { name: "Frying Pan", icon: "fryingpan", get: "Level 10", tier: 1, damage: 15, head: 1.1, cooldown: 0.5, stun: 1 },
    { name: "Golden Frying Pan", icon: "goldenfryingpan", get: "Level 12 + 200 points", tier: 1, damage: 17, head: 1.1, cooldown: 0.4, stun: 1, special: "Turns the Rake into gold when it lands the last hit" },
    { name: "Baseball Bat", icon: "baseballbat", get: "Level 15", tier: 1, damage: 22, head: 1.5, cooldown: 0.6, stun: 1, special: "Knockback" },
    { name: "Fireaxe", icon: "fireaxe", get: "Level 20", tier: 1, damage: 30, head: 2, cooldown: 0.8, stun: 1.5 },
    { name: "Frost Stun Stick", icon: "froststunstick", get: "Level 25", tier: 1, damage: 15, head: 1.5, cooldown: 0.8, stun: 0.5, special: "20% Frost for 3s" },
    { name: "Void Stun Stick", icon: "voidstunstick", get: "Level 30", tier: 1, damage: 25, head: 1.5, cooldown: 0.8, stun: 0.5, special: "5% each: Frost, Burning, Regeneration" },
    { name: "Bat Scythe", icon: "batscythe", get: "Level 50", tier: 1, damage: 30, head: 1.5, cooldown: 0.8, stun: 1, special: "Bleeding 1/s for 3s, 15% Thorns for 5s" },
    { name: "Toxic Scythe", icon: "toxicscythe", get: "Level 60 + 200 points", tier: 1, damage: 30, head: 1.5, cooldown: 0.8, stun: 1, special: "Acid 2/s for 3s" },
    { name: "Death Scythe", icon: "deathscythe", get: "Level 70", tier: 1, damage: 40, head: 1.5, cooldown: 0.8, stun: 1 },
    { name: "Chainsaw", icon: "chainsaw", get: "Level 85", tier: 1, damage: 45, head: 3, cooldown: 1.8, stun: 3, special: "50% Bleeding 1/s for 3s" },
    { name: "Liberty Sword", icon: "liberty", get: "Level 100", tier: 1, damage: 45, head: 1.5, cooldown: 1, stun: 2 },
    { name: "Aquatic Hammer", icon: "aquatichammer", get: "Level 25", tier: 2, damage: 43, head: 1.5, cooldown: 1, stun: 1.5, special: "Knockback" },
    { name: "Magma Hammer", icon: "magmahammer", get: "Level 40 + 100 points", tier: 2, damage: 45, head: 1.5, cooldown: 1, stun: 1.5, special: "Knockback, 40% Burning 1/s for 3s" },
    { name: "Ban Hammer", icon: "banhammer", get: "Level 60", tier: 2, damage: 47, head: 1.5, cooldown: 1, stun: 1.5, special: "Knockback" },
    { name: "Katana", icon: "katana", get: "Level 75", tier: 2, damage: 38, head: 2, cooldown: 0.5, stun: 1, special: "50% Bleeding 3/s for 3s" },
    { name: "The Bone Cracker", icon: "thebonecracker", get: "Level 80", tier: 2, damage: 41, head: 2, cooldown: 0.8, stun: 2, special: "Bleeding 2/s for 3s" },
    { name: "Crucible", icon: "crucible", get: "Level 100", tier: 2, damage: 53, head: 2, cooldown: 1, stun: 2, special: "Knockback" },
    { name: "Mace", icon: "mace", get: "Level 25", tier: 3, damage: 60, head: 2.5, cooldown: 1.3, stun: 2.5, special: "Bleeding 1/s for 3s" },
    { name: "Ghost Scythe", icon: "ghostscythe", get: "Survive Ghost Hour", damage: 30, head: 2, cooldown: 0.8, stun: 1, special: "10% Rage for 5s, hits up to 5 enemies" },
    { name: "Heavenly Stun Stick", icon: "heavenlystunstick", get: "Survive Heavenly Hour", damage: 20, head: 1, cooldown: 0.7, stun: 1, special: "50% Regeneration for 4s" },
    { name: "Killer Fish", icon: "killerfish", get: "Survive Fishing Hour", damage: 20, head: 1.2, cooldown: 0.7, stun: 1, special: "Strong knockback" },
    { name: "Candy Cane", icon: "candycane", get: "Survive Blizzard Hour", damage: 30, head: 2, cooldown: 0.8, stun: 1.5, special: "30% Frost for 3s" },
    { name: "Edict", icon: "edict", get: "Survive Seraphim's Wrath", damage: 45, head: 1.5, cooldown: 1, stun: 2, special: "Summons an angel healer when you first take it out. It follows you and heals 2 health per second" },
    { name: "Dragon Slayer", icon: "dragonslayer", get: "Survive Final Hour", damage: 45, head: 1.5, cooldown: 1, stun: 2, special: "Hits fill a bar. With a full bar the next hit deals 250 extra damage" },
    { name: "Glitched Crucible", icon: "glitchedcrucible", get: "Survive Hacker Hour", damage: 42, head: 2, cooldown: 1, stun: 1.5, special: "15% Frost, 15% Burning, 25% Defense, 25% Regeneration" },
    { name: "Murasama", icon: "murasama", get: "Past Battle Pass", damage: 20, head: 2, cooldown: 0.6, stun: 1, special: "+0.6 damage for every 1% of health you are missing" },
    { name: "Ice Breaker", icon: "icebreaker", get: "Past Battle Pass", damage: 42, head: 2, cooldown: 1.2, stun: 1.5, special: "Triple damage to a frozen Rake" },
    { name: "Ruby Stun Stick", icon: "rubystunstick", get: "Gamepass", damage: 22, head: 1.5, cooldown: 0.7, stun: 1 },
    { name: "Magic Stun Stick", icon: "magicstunstick", get: "Gamepass", damage: 22, head: 1.5, cooldown: 0.7, stun: 1 },
    { name: "Lava Stun Stick", icon: "lavastunstick", get: "Gamepass", damage: 22, head: 1.5, cooldown: 0.7, stun: 1, special: "Burning 2/s for 2s" },
    { name: "Death Stun Stick", icon: "deathstunstick", get: "Gamepass", damage: 22, head: 1.5, cooldown: 1, stun: 1.5 },
    { name: "Fire Scythe", icon: "firescythe", get: "Gamepass", damage: 30, head: 1.5, cooldown: 0.8, stun: 1, special: "Burning 1/s for 3s" }
  ],

  guns: [
    { name: "Glock-17", icon: "glock-17", get: "Level 15", tier: 1, damage: 6, head: 1.1, rpm: 400, mag: 17, reload: 2.3 },
    { name: "Famas", icon: "famas", get: "Level 30", tier: 1, damage: 7, head: 1.25, rpm: 640, mag: 24, reload: 2.65, special: "Fires in bursts" },
    { name: "Musket", icon: "musket", get: "Level 45 + 150 points", tier: 1, damage: 80, head: 1.6, rpm: 200, mag: 1, reload: 4.7, special: "Can zoom" },
    { name: "M4A1", icon: "m4a1", get: "Level 60", tier: 1, damage: 6, head: 1.2, rpm: 550, mag: 25, reload: 2.4 },
    { name: "AK-47", icon: "ak-47", get: "Level 80", tier: 1, damage: 7, head: 1.2, rpm: 600, mag: 30, reload: 2.4 },
    { name: "MAC-10", icon: "mac-10", get: "Gamepass", damage: 5, head: 1.1, rpm: 750, mag: 35, reload: 2.5 },
    { name: "Railgun", icon: "railgun", get: "Gamepass", damage: 55, head: 1.5, rpm: 200, mag: 1, reload: 4.5, special: "Stuns for 2s, knockback, can zoom" },
    { name: "Snowball Launcher", icon: "snowballlauncher", get: "Battle Pass level 50", damage: 10, head: 1, rpm: 150, mag: 5, reload: 1.2, special: "12% Frost for 2s" },
    { name: "Firework Launcher", icon: "fireworklauncher", get: "New Year event", damage: 30, head: 1, rpm: 40, mag: 1, reload: 1.2, special: "Stuns for 0.5s" },
    { name: "Pumpkin Launcher", icon: "pumpkinlauncher", get: "Halloween event", damage: 30, head: 1, rpm: 40, mag: 1, reload: 1.2, special: "Stuns for 0.5s" }
  ],

  armors: [
    { name: "Vest", get: "Level 10", tier: 1, health: 105 },
    { name: "Corroded Vest", get: "Level 25", tier: 1, health: 110 },
    { name: "Magma Vest", get: "Level 50", tier: 1, health: 115 },
    { name: "Toxic Vest", get: "Level 75", tier: 1, health: 120 },
    { name: "Golden Vest", get: "Level 100", tier: 1, health: 125 },
    { name: "Light Chainmail Armor", get: "Level 5", tier: 2, health: 130 },
    { name: "Light Diamond Plate Armor", get: "Level 25", tier: 2, health: 135 },
    { name: "Light Carbon Fiber Armor", get: "Level 50", tier: 2, health: 140 },
    { name: "Light Titanium Armor", get: "Level 80", tier: 2, health: 145 },
    { name: "Intergalactic Armor", get: "Level 25", tier: 3, health: 155 },
    { name: "Heat-Treated Armor", get: "Level 50", tier: 3, health: 165 },
    { name: "Emerald Armor", get: "Level 100", tier: 3, health: 180 },
    { name: "Ruby Armor", get: "Gamepass", health: 125 },
    { name: "Eclipse Soul Knight Armor", get: "VIP gamepass", health: 140, special: "Can block a hit. A block gives Rage for 3s" },
    { name: "Golden Armor", get: "TOP 10 on the leaderboard + 400 points", health: 400 }
  ],

  gear: [
    { name: "Beartrap", icon: "beartrap", type: "Deployable", get: "Starter item", about: "70 damage and a 3 second stun." },
    { name: "Eerie", icon: "eerie", type: "Deployable", get: "Tier 1, level 25 + 175 points", about: "Floats up, spins and explodes. 500 damage and a 10 second stun." },
    { name: "Land Mine", icon: "landmine", type: "Deployable", get: "Tier 2, level 50 + 60 points", about: "150 damage, a 4 second stun and it throws the Rake into the air." },
    { name: "Frost Eerie", icon: "frosteerie", type: "Deployable", get: "Gamepass + 150 points", about: "500 damage and a 10 second stun." },
    { name: "Spooky Eerie", icon: "spookyeerie", type: "Deployable", get: "Gamepass + 150 points", about: "500 damage and a 10 second stun." },
    { name: "Spam Eerie", icon: "spameerie", type: "Deployable", get: "Gamepass", about: "Unlimited. 100 damage and a 5 second stun, usable every 5 seconds." },
    { name: "Spam Beartrap", icon: "spambeartrap", type: "Deployable", get: "Gamepass", about: "Unlimited. 10 damage and a 0.5 second stun." },
    { name: "Spawner Staff", icon: "spawnerstaff", type: "Staff", get: "Survive The Undead's Revenge", about: "Summons skeletons that fight for you. Up to 3 at a time." },
    { name: "Wind Staff", icon: "windstaff", type: "Staff", get: "Tier 1, level 75", about: "Sends out a tornado that lifts enemies and carries them away. 40 second cooldown." },
    { name: "Lightning Staff", icon: "lightningstaff", type: "Staff", get: "Tier 2, level 100", about: "Strikes up to 5 enemies at once. 115 damage to the first, 22% less for each next one, and burns them. 60 second cooldown." },
    { name: "Ice Staff", icon: "icestaff", type: "Staff", get: "Tier 3, level 75", about: "Slows everyone around you, then freezes them for 3 seconds." },
    { name: "Battle Horn", icon: "battlehorn", type: "Utility", get: "Past Battle Pass", about: "Gives Rage to all nearby players for 8 seconds." },
    { name: "Tracker", icon: "tracker", type: "Utility", get: "Starter item", about: "Helps you find the Rake. Some hours disable it." },
    { name: "Night Vision Goggles", icon: "nightvision", type: "Utility", get: "Gamepass", about: "Lets you see in the dark." },
    { name: "Bloxy Cola", icon: "bloxycola", type: "Food", get: "Level 2 + 30 points", about: "Restores 30% of your health." },
    { name: "Pizza Slice", icon: "pizzaslice", type: "Food", get: "Level 5 + 40 points", about: "Restores 40% of your health." },
    { name: "Crazy Hamburger", icon: "crazyhamburger", type: "Food", get: "Gamepass", about: "Restores 35% of your health, then 7 seconds of Regeneration." },
    { name: "Glow Potion", icon: "glowpotion", type: "Potion", get: "Alchemistry, 25 points", about: "You give off light for 30 seconds." },
    { name: "Highlight Potion", icon: "highlightpotion", type: "Potion", get: "Alchemistry, 50 points, tier 2", about: "Outlines you for 30 seconds so others can find you." },
    { name: "Shield Potion", icon: "shieldpotion", type: "Potion", get: "Alchemistry, gamepass + 50 points", about: "Blocks all damage for 10 seconds." },
    { name: "Regen Potion", icon: "regenpotion", type: "Potion", get: "Alchemistry, 75 points", about: "Regeneration for 15 seconds." },
    { name: "Thorns Potion", icon: "thornspotion", type: "Potion", get: "Alchemistry, 250 points, tier 2", about: "Thorns for 20 seconds." },
    { name: "Rage Potion", icon: "ragepotion", type: "Potion", get: "Alchemistry, 300 points, tier 2", about: "Double damage for 15 seconds." },
    { name: "Rogue Potion", icon: "roguepotion", type: "Potion", get: "Alchemistry, 400 points, tier 3", about: "90% chance each for Rage and Thorns (15 to 25 seconds), but it always sets you on fire." }
  ],

  effects: [
    { name: "Rage", about: "You deal double damage." },
    { name: "Defense", about: "A shield blocks all damage." },
    { name: "Regeneration", about: "Restores health every second." },
    { name: "Thorns", about: "When the Rake hits you he takes the same damage back. Unless the hour blocks it, he is also stunned for 1.5 seconds." },
    { name: "Bleeding, Burning, Acid", about: "Damage every second." },
    { name: "Frost", about: "Frozen solid, cannot move." },
    { name: "Slowdown", about: "Walks slower." }
  ],

  // --------------------------------------------------------------- BADGES
  badges: [
    { name: "Slained", difficulty: "Easy", how: "Get killed by the Rake for the first time." },
    { name: "Goldified", difficulty: "Medium", how: "Turn the Rake into a golden statue." },
    { name: "So close, yet so far", difficulty: "Medium", how: "Die in the last 10 seconds of any hour." },
    { name: "Second Beginning", difficulty: "Hard", how: "Rebirth for the first time." },
    { name: "Elite", difficulty: "Hard", how: "Reach the TOP 50 on the global leaderboard." },
    { name: "G.O.A.T.", difficulty: "Very Hard", how: "Reach the TOP 10 on the global leaderboard." },
    { name: "Anger Management", difficulty: "Hard", how: "Survive Ultra Fury." },
    { name: "Rest In Peace", difficulty: "Hard", how: "Survive The Undead's Revenge." },
    { name: "Be Not Afraid", difficulty: "Hard", how: "Survive Seraphim's Wrath." },
    { name: "Sink Or Swim", difficulty: "Hard", how: "Survive The Great Flood." },
    { name: "To Hell And Back", difficulty: "Very Hard", how: "Survive Eternal Damnation." },
    { name: "Seeing Double", difficulty: "Very Hard", how: "Survive Clone Hour." },
    { name: "Not Today", difficulty: "Very Hard", how: "Survive Final Hour." },
    { name: "Access Denied", difficulty: "Impossible", how: "Survive Hacker Hour." },
    { name: "Pure Chaos", difficulty: "Impossible", how: "Survive Chaos Hour." },
    { name: "It's getting colder", difficulty: "Medium", how: "Survive Blizzard Hour.", seasonal: true }
  ],

  // -------------------------------------------------------------- REWARDS
  daily: [
    ["75 points", "10% of the XP you need", "Bloxy Cola"],
    ["100 points", "15% of the XP you need", "2x Pizza Slice"],
    ["125 points", "20% of the XP you need", "2x Pizza Slice, Regen Potion"],
    ["150 points", "25% of the XP you need", "Glow Potion, Eerie"],
    ["200 points", "30% of the XP you need, +1 level", "Rage Potion, 2x Bloxy Cola"],
    ["250 points", "40% of the XP you need", "Highlight Potion, Thorns Potion, Eerie"],
    ["350 points", "50% of the XP you need, +1 level", "Rogue Potion, 2x Eerie, 3x Pizza Slice"]
  ],

  quests: [
    ["LubiePlacki_XD321", "Survive 3 hours", "150 XP"],
    ["Snowaxtra", "Kill the Rake 5 times", "100 points"],
    ["Fixmc_pro1", "Survive Sadness Hour", "400 XP"],
    ["UltraLuckyRabbit", "Finish the Rake with the green Eerie", "250 XP"]
  ],

  passSeason: "Season 4",
  passFree: ["60 XP","80 points","Pizza Slice","60 XP","60 points","Regen Potion","85 XP","65 points","80 points","Level up","125 XP","100 points","2x Bloxy Cola","90 points","120 XP","75 points","125 XP","Shield Potion","Land Mine","Level up","175 XP","175 points","225 XP","2x Rage Potion","3x Pizza Slice","175 XP","Rogue Potion","3x Beartrap","200 points","Level up","225 XP","3x Bloxy Cola","2x Shield Potion","Frost Eerie","275 XP","350 points","300 XP","2x Thorns Potion","2x Regen Potion","Level up","350 points","350 XP","2x Beartrap","Land Mine","400 points","600 XP","2x Rage Potion","2x Shield Potion","1750 XP","Snowball Launcher (permanent)"],
  passPremium: ["60 points","60 XP","Glow Potion","2x Bloxy Cola","Highlight Potion","Pizza Slice","40 XP","2x Beartrap","Shield Potion","Rage Potion","75 XP","150 points","Eerie","75 XP","100 points","75 XP","75 points","2x Beartrap","3x Regen Potion","250 points","125 XP","175 points","175 XP","3x Thorns Potion","Level up","200 points","2x Glow Potion","Eerie","200 points","250 XP","Rogue Potion","2x Beartrap","150 points","Spooky Eerie","225 XP","200 points","250 XP","2x Land Mine","Rage Potion","Level up","350 XP","350 points","2x Shield Potion","2x Eerie","600 XP","500 points","Rogue Potion","4x Regen Potion","1200 points","1250 XP"],

  // -------------------------------------------------------------- UPDATES
  // Newest first. "date" is optional.
  updates: [
    { name: "New Hours Update", list: ["Added Clone Hour, where the Rake creates a white copy of himself", "Added Chaos Hour, a mix of 3 random hours", "Added 2 new badges for these hours", "Added a new mutation: Mini", "Increased the chances for all mutations except Heavy when the Rake is killed in under 30 seconds", "The Rake can now pull healers and skeletons with his fishing ability", "Added buoyancy for ragdolls, traps, eeries, NPCs and players", "Fixed the Rake's pathfinding underwater", "Fixed the Rake standing while stunned"] },
    { name: "Mutations Update", list: ["Added 4 mutations that can appear after the Rake respawns: Heavy, Ice Monster, Lava Fiend and Toxic Monster", "Fixed button scaling for mobile devices"] },
    { name: "Winter Update", list: ["Winter theme for the terrain, lighting and map", "Battle Pass: replaced Battle Horn with Snowball Launcher", "Added golden armor for players in the TOP 10 on the global leaderboard", "Added a seasonal badge and the Candy Cane for surviving Blizzard Hour"] },
    { name: "Spooky Update", date: "October 14, 2026", list: ["Halloween theme for the terrain, lighting and map", "Battle Pass: new permanent item, Battle Horn", "Spooky Hour came back with the Pumpkin Launcher"] },
    { name: "New Season Update", date: "June 1, 2026", list: ["Battle Pass: new permanent item, Ice Breaker", "Added 2 new evolutions with exclusive weapons", "Overhauled the outside environment", "Changed bullet hit impacts", "Adopted a kitty (say hi in the house)", "Added a new Alchemistry interface, thanks to Itzphantom999", "Fixed data saving when servers shut down"] },
    { name: "Battle Pass Update", date: "May 1, 2026", list: ["Added the Battle Pass with 50 levels", "Added Murasama"] },
    { name: "Data Conversion", date: "April 19, 2026", list: ["Data from the old Hour Test can be converted to the new leveling system"] },
    { name: "Evolutions Update", date: "April 1, 2026", list: ["Added evolutions, stronger versions of hours", "Added Ultra Fury and Eternal Damnation", "Added a new inventory interface", "Inventory slots are saved after respawn", "Added Eclipse Soul Knight Armor to the VIP gamepass"] }
  ]
};
