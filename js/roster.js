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
      stats: { HP: 20, ATK: 28, SPD: 20, DEF: 16, CHG: 16 },
      body: { width: 22, height: 54, build: 'muscular', headgear: 'cap', weapon: 'bat' },
      palette: {
        skin: '#f1c29b',
        primary: '#eab308',
        secondary: '#1d4ed8',
        accent: '#facc15',
        aura: '#fef08a'
      },
      specials: [
        {
          name: 'SLUGGER DASH',
          cost: 33,
          type: 'dash',
          fx: 'jack_dash',
          dmg: 18,
          range: 68,
          speed: 8.0,
          color: '#facc15',
          desc: 'High-speed shoulder & bat arc rush'
        },
        {
          name: 'DYNAMITE UPPER',
          cost: 66,
          type: 'uppercut',
          fx: 'jack_upper',
          dmg: 30,
          range: 42,
          speed: 0,
          color: '#fb923c',
          desc: 'Explosive rising fire-fist blast'
        },
        {
          name: 'CADILLAC WRECKER',
          cost: 100,
          type: 'ult_combo',
          fx: 'jack_ult',
          dmg: 48,
          range: 86,
          speed: 9.0,
          color: '#ef4444',
          desc: '3-hit street blitz + seismic smash'
        }
      ]
    },
    {
      id: 'ryuken',
      name: 'KENJI',
      title: 'DRAGON MONK',
      stats: { HP: 20, ATK: 20, SPD: 18, DEF: 26, CHG: 16 },
      body: { width: 20, height: 52, build: 'balanced', headgear: 'headband', weapon: 'none' },
      palette: {
        skin: '#eab68c',
        primary: '#f8fafc',
        secondary: '#dc2626',
        accent: '#38bdf8',
        aura: '#7dd3fc'
      },
      specials: [
        {
          name: 'CHI FIREBALL',
          cost: 33,
          type: 'projectile',
          fx: 'kenji_fireball',
          dmg: 15,
          range: 190,
          speed: 4.4,
          color: '#38bdf8',
          desc: 'Spinning plasma wave projectile'
        },
        {
          name: 'HURRICANE KICK',
          cost: 66,
          type: 'dash',
          fx: 'kenji_hurricane',
          dmg: 27,
          range: 76,
          speed: 6.8,
          color: '#60a5fa',
          desc: 'Spinning tornado vortex advance'
        },
        {
          name: 'SHIN DRAGON FIST',
          cost: 100,
          type: 'ult_upper',
          fx: 'kenji_dragon',
          dmg: 45,
          range: 54,
          speed: 3.2,
          color: '#0ea5e9',
          desc: 'Coiled celestial dragon uppercut'
        }
      ]
    },
    {
      id: 'viper',
      name: 'KIRA',
      title: 'SHADOW ASSASSIN',
      stats: { HP: 14, ATK: 18, SPD: 32, DEF: 12, CHG: 24 },
      body: { width: 17, height: 50, build: 'slim', headgear: 'mask', weapon: 'kunai' },
      palette: {
        skin: '#e2b08d',
        primary: '#18181b',
        secondary: '#84cc16',
        accent: '#a3e635',
        aura: '#bef264'
      },
      specials: [
        {
          name: 'VENOM KUNAI',
          cost: 33,
          type: 'projectile',
          fx: 'kira_kunai',
          dmg: 14,
          range: 200,
          speed: 6.2,
          color: '#a3e635',
          desc: 'Spinning toxic blade throw'
        },
        {
          name: 'BLINK SLASH',
          cost: 66,
          type: 'teleport',
          fx: 'kira_blink',
          dmg: 26,
          range: 115,
          speed: 11.0,
          color: '#84cc16',
          desc: 'Smoke warp + X-cross backstab'
        },
        {
          name: 'VIPER STORM',
          cost: 100,
          type: 'ult_combo',
          fx: 'kira_storm',
          dmg: 44,
          range: 96,
          speed: 9.5,
          color: '#4ade80',
          desc: '5-clone shadow cage blade blitz'
        }
      ]
    },
    {
      id: 'titan',
      name: 'GORO-X',
      title: 'CYBER JUGGERNAUT',
      stats: { HP: 34, ATK: 24, SPD: 10, DEF: 20, CHG: 12 },
      body: { width: 27, height: 58, build: 'heavy', headgear: 'visor', weapon: 'gauntlet' },
      palette: {
        skin: '#94a3b8',
        primary: '#334155',
        secondary: '#f97316',
        accent: '#fb923c',
        aura: '#fdba74'
      },
      specials: [
        {
          name: 'SEISMIC STOMP',
          cost: 33,
          type: 'slam',
          fx: 'goro_stomp',
          dmg: 19,
          range: 84,
          speed: 0,
          color: '#f97316',
          desc: 'Erupting magma ground fissure'
        },
        {
          name: 'ROCKET LARIAT',
          cost: 66,
          type: 'dash',
          fx: 'goro_lariat',
          dmg: 32,
          range: 74,
          speed: 6.0,
          color: '#ea580c',
          desc: 'Jet-thruster armored clothesline'
        },
        {
          name: 'OMEGA MELTDOWN',
          cost: 100,
          type: 'ult_slam',
          fx: 'goro_meltdown',
          dmg: 52,
          range: 115,
          speed: 0,
          color: '#ef4444',
          desc: 'Reactor core plasma dome eruption'
        }
      ]
    },
    {
      id: 'raiden',
      name: 'VOLT',
      title: 'STORM SORCERER',
      stats: { HP: 16, ATK: 16, SPD: 22, DEF: 14, CHG: 32 },
      body: { width: 19, height: 53, build: 'balanced', headgear: 'hat', weapon: 'orb' },
      palette: {
        skin: '#e5c29f',
        primary: '#1e1b4b',
        secondary: '#c084fc',
        accent: '#e879f9',
        aura: '#f0abfc'
      },
      specials: [
        {
          name: 'ARC BOLT',
          cost: 33,
          type: 'projectile',
          fx: 'volt_bolt',
          dmg: 16,
          range: 200,
          speed: 5.5,
          color: '#e879f9',
          desc: 'Crackling jagged lightning sphere'
        },
        {
          name: 'THUNDER TELEPORT',
          cost: 66,
          type: 'teleport',
          fx: 'volt_teleport',
          dmg: 25,
          range: 125,
          speed: 12.0,
          color: '#c084fc',
          desc: 'Sky-bolt strike & lightning warp'
        },
        {
          name: 'JUDGMENT SKY',
          cost: 100,
          type: 'ult_beam',
          fx: 'volt_judgment',
          dmg: 47,
          range: 145,
          speed: 0,
          color: '#d946ef',
          desc: 'Twin orbital plasma lightning pillars'
        }
      ]
    },
    {
      id: 'khan',
      name: 'SHAO',
      title: 'WARLORD EMPEROR',
      stats: { HP: 25, ATK: 25, SPD: 15, DEF: 19, CHG: 16 },
      body: { width: 24, height: 56, build: 'muscular', headgear: 'helmet', weapon: 'hammer' },
      palette: {
        skin: '#d6a47c',
        primary: '#7f1d1d',
        secondary: '#fbbf24',
        accent: '#f87171',
        aura: '#fca5a5'
      },
      specials: [
        {
          name: 'SKULL SPEAR',
          cost: 33,
          type: 'projectile',
          fx: 'shao_spear',
          dmg: 17,
          range: 195,
          speed: 5.2,
          color: '#f87171',
          desc: 'Blazing crimson skull-javelin'
        },
        {
          name: 'HAMMER CRUSH',
          cost: 66,
          type: 'uppercut',
          fx: 'shao_hammer',
          dmg: 31,
          range: 56,
          speed: 2.5,
          color: '#fbbf24',
          desc: 'Giant golden war-hammer slam'
        },
        {
          name: 'WRATH OF OUTWORLD',
          cost: 100,
          type: 'ult_combo',
          fx: 'shao_wrath',
          dmg: 50,
          range: 90,
          speed: 8.0,
          color: '#dc2626',
          desc: 'Shadow ram + hellfire pillar smash'
        }
      ]
    }
  ];
})();
