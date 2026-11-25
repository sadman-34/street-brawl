(function() {
  'use strict';

  // Strict 100-Point Allocation per Fighter:
  // HP  = Health Pool Multiplier
  // ATK = Basic Strike Damage
  // SPD = Walk & Jump Velocity
  // DEF = Damage Mitigation & Block Efficiency
  // CHG = Ability Charge Gain Rate from Dealt Damage

  window.ROSTER = [
    {
      id: 'jack',
      name: 'JACK',
      title: 'STREET BRAWLER',
      // Highest: ATK (28) | Total: 20 + 28 + 20 + 16 + 16 = 100
      stats: { HP: 20, ATK: 28, SPD: 20, DEF: 16, CHG: 16 },
      body: { width: 22, height: 54, build: 'muscular', headgear: 'cap', weapon: 'bat' },
      palette: {
        skin: '#f1c29b',
        primary: '#eab308',   // Yellow jacket
        secondary: '#1d4ed8', // Denim jeans
        accent: '#facc15',
        aura: '#fef08a'
      },
      specials: [
        {
          name: 'SLUGGER DASH',
          cost: 33,
          type: 'dash',
          dmg: 18,
          range: 64,
          speed: 7.5,
          color: '#facc15',
          desc: 'High-speed shoulder & bat rush'
        },
        {
          name: 'DYNAMITE UPPER',
          cost: 66,
          type: 'uppercut',
          dmg: 30,
          range: 38,
          speed: 0,
          color: '#fb923c',
          desc: 'Explosive rising anti-air fist'
        },
        {
          name: 'CADILLAC WRECKER',
          cost: 100,
          type: 'ult_combo',
          dmg: 48,
          range: 78,
          speed: 8.5,
          color: '#ef4444',
          desc: '3-hit street fury + ground shockwave'
        }
      ]
    },
    {
      id: 'ryuken',
      name: 'KENJI',
      title: 'DRAGON MONK',
      // Highest: DEF (26) | Total: 20 + 20 + 18 + 26 + 16 = 100
      stats: { HP: 20, ATK: 20, SPD: 18, DEF: 26, CHG: 16 },
      body: { width: 20, height: 52, build: 'balanced', headgear: 'headband', weapon: 'none' },
      palette: {
        skin: '#eab68c',
        primary: '#f8fafc',   // White karate gi
        secondary: '#dc2626', // Red headband & belt
        accent: '#38bdf8',
        aura: '#7dd3fc'
      },
      specials: [
        {
          name: 'CHI FIREBALL',
          cost: 33,
          type: 'projectile',
          dmg: 15,
          range: 180,
          speed: 4.2,
          color: '#38bdf8',
          desc: 'Focused plasma wave projectile'
        },
        {
          name: 'HURRICANE KICK',
          cost: 66,
          type: 'dash',
          dmg: 27,
          range: 72,
          speed: 6.5,
          color: '#60a5fa',
          desc: 'Spinning airborne advance kick'
        },
        {
          name: 'SHIN DRAGON FIST',
          cost: 100,
          type: 'ult_upper',
          dmg: 45,
          range: 48,
          speed: 3.0,
          color: '#0ea5e9',
          desc: 'Dragon-aura dragon punch column'
        }
      ]
    },
    {
      id: 'viper',
      name: 'KIRA',
      title: 'SHADOW ASSASSIN',
      // Highest: SPD (32) | Total: 14 + 18 + 32 + 12 + 24 = 100
      stats: { HP: 14, ATK: 18, SPD: 32, DEF: 12, CHG: 24 },
      body: { width: 17, height: 50, build: 'slim', headgear: 'mask', weapon: 'kunai' },
      palette: {
        skin: '#e2b08d',
        primary: '#18181b',   // Stealth black suit
        secondary: '#84cc16', // Lime venom trim
        accent: '#a3e635',
        aura: '#bef264'
      },
      specials: [
        {
          name: 'VENOM KUNAI',
          cost: 33,
          type: 'projectile',
          dmg: 14,
          range: 190,
          speed: 5.8,
          color: '#a3e635',
          desc: 'Rapid toxic blade throw'
        },
        {
          name: 'BLINK SLASH',
          cost: 66,
          type: 'teleport',
          dmg: 26,
          range: 110,
          speed: 11.0,
          color: '#84cc16',
          desc: 'Shadow step behind foe + backstab'
        },
        {
          name: 'VIPER STORM',
          cost: 100,
          type: 'ult_combo',
          dmg: 44,
          range: 92,
          speed: 9.5,
          color: '#4ade80',
          desc: 'Multi-angle lethal blade blitz'
        }
      ]
    },
    {
      id: 'titan',
      name: 'GORO-X',
      title: 'CYBER JUGGERNAUT',
      // Highest: HP (34) | Total: 34 + 24 + 10 + 20 + 12 = 100
      stats: { HP: 34, ATK: 24, SPD: 10, DEF: 20, CHG: 12 },
      body: { width: 27, height: 58, build: 'heavy', headgear: 'visor', weapon: 'gauntlet' },
      palette: {
        skin: '#94a3b8',
        primary: '#334155',   // Heavy armor plating
        secondary: '#f97316', // Hazard orange core
        accent: '#fb923c',
        aura: '#fdba74'
      },
      specials: [
        {
          name: 'SEISMIC STOMP',
          cost: 33,
          type: 'slam',
          dmg: 19,
          range: 75,
          speed: 0,
          color: '#f97316',
          desc: 'Ground tremor wave hits low'
        },
        {
          name: 'ROCKET LARIAT',
          cost: 66,
          type: 'dash',
          dmg: 32,
          range: 68,
          speed: 5.5,
          color: '#ea580c',
          desc: 'Armored thruster clothesline'
        },
        {
          name: 'OMEGA MELTDOWN',
          cost: 100,
          type: 'ult_slam',
          dmg: 52,
          range: 105,
          speed: 0,
          color: '#ef4444',
          desc: 'Full-arena plasma shock eruption'
        }
      ]
    },
    {
      id: 'raiden',
      name: 'VOLT',
      title: 'STORM SORCERER',
      // Highest: CHG (32) | Total: 16 + 16 + 22 + 14 + 32 = 100
      stats: { HP: 16, ATK: 16, SPD: 22, DEF: 14, CHG: 32 },
      body: { width: 19, height: 53, build: 'balanced', headgear: 'hat', weapon: 'orb' },
      palette: {
        skin: '#e5c29f',
        primary: '#1e1b4b',   // Deep indigo tunic
        secondary: '#c084fc', // Arc lightning sash
        accent: '#e879f9',
        aura: '#f0abfc'
      },
      specials: [
        {
          name: 'ARC BOLT',
          cost: 33,
          type: 'projectile',
          dmg: 16,
          range: 190,
          speed: 5.2,
          color: '#e879f9',
          desc: 'High-voltage lightning orb'
        },
        {
          name: 'THUNDER TELEPORT',
          cost: 66,
          type: 'teleport',
          dmg: 25,
          range: 120,
          speed: 12.0,
          color: '#c084fc',
          desc: 'Lightning warp strike'
        },
        {
          name: 'JUDGMENT SKY',
          cost: 100,
          type: 'ult_beam',
          dmg: 47,
          range: 140,
          speed: 0,
          color: '#d946ef',
          desc: 'Twin orbital lightning pillars'
        }
      ]
    },
    {
      id: 'khan',
      name: 'SHAO',
      title: 'WARLORD EMPEROR',
      // Balanced High-Offense / Armor: ATK (25) & HP (25), Unique Profile
      // Total: 25 + 25 + 15 + 19 + 16 = 100
      stats: { HP: 25, ATK: 25, SPD: 15, DEF: 19, CHG: 16 },
      body: { width: 24, height: 56, build: 'muscular', headgear: 'helmet', weapon: 'hammer' },
      palette: {
        skin: '#d6a47c',
        primary: '#7f1d1d',   // Crimson warlord armor
        secondary: '#fbbf24', // Gold skull crest
        accent: '#f87171',
        aura: '#fca5a5'
      },
      specials: [
        {
          name: 'SKULL SPEAR',
          cost: 33,
          type: 'projectile',
          dmg: 17,
          range: 185,
          speed: 4.8,
          color: '#f87171',
          desc: 'Crimson energy lance'
        },
        {
          name: 'HAMMER CRUSH',
          cost: 66,
          type: 'uppercut',
          dmg: 31,
          range: 52,
          speed: 2.5,
          color: '#fbbf24',
          desc: 'Overhead war-hammer smash'
        },
        {
          name: 'WRATH OF OUTWORLD',
          cost: 100,
          type: 'ult_combo',
          dmg: 50,
          range: 85,
          speed: 7.5,
          color: '#dc2626',
          desc: 'Brutal shoulder ram + hammer execution'
        }
      ]
    }
  ];
})();