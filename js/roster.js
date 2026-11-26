(function() {
  'use strict';

  // Strict 100-Point Allocation per Fighter:
  // HP + ATK + SPD + DEF + CHG = 100
  // category: 'normal' (6) | 'anime' (15) | 'football' (10)

  window.ROSTER = [
    // ==================== 1. NORMAL (6 DEFAULT) ====================
    {
      id: 'jack', name: 'JACK', title: 'STREET BRAWLER', category: 'normal',
      stats: { HP: 20, ATK: 28, SPD: 20, DEF: 16, CHG: 16 },
      body: { width: 22, height: 54, build: 'muscular', headgear: 'cap', weapon: 'bat' },
      palette: { skin: '#f1c29b', primary: '#eab308', secondary: '#1d4ed8', accent: '#facc15', aura: '#fef08a' },
      specials: [
        { name: 'SLUGGER DASH', cost: 33, type: 'dash', fx: 'jack_dash', dmg: 18, range: 68, speed: 8.0, color: '#facc15', desc: 'High-speed shoulder & bat arc' },
        { name: 'DYNAMITE UPPER', cost: 66, type: 'uppercut', fx: 'jack_upper', dmg: 30, range: 42, speed: 0, color: '#fb923c', desc: 'Explosive rising fire-fist blast' },
        { name: 'CADILLAC WRECKER', cost: 100, type: 'ult_combo', fx: 'jack_ult', dmg: 48, range: 86, speed: 9.0, color: '#ef4444', desc: '3-hit street blitz + seismic smash' }
      ]
    },
    {
      id: 'ryuken', name: 'KENJI', title: 'DRAGON MONK', category: 'normal',
      stats: { HP: 20, ATK: 20, SPD: 18, DEF: 26, CHG: 16 },
      body: { width: 20, height: 52, build: 'balanced', headgear: 'headband', weapon: 'none' },
      palette: { skin: '#eab68c', primary: '#f8fafc', secondary: '#dc2626', accent: '#38bdf8', aura: '#7dd3fc' },
      specials: [
        { name: 'CHI FIREBALL', cost: 33, type: 'projectile', fx: 'kenji_fireball', dmg: 15, range: 190, speed: 4.4, color: '#38bdf8', desc: 'Spinning plasma wave projectile' },
        { name: 'HURRICANE KICK', cost: 66, type: 'dash', fx: 'kenji_hurricane', dmg: 27, range: 76, speed: 6.8, color: '#60a5fa', desc: 'Spinning tornado vortex advance' },
        { name: 'SHIN DRAGON FIST', cost: 100, type: 'ult_upper', fx: 'kenji_dragon', dmg: 45, range: 54, speed: 3.2, color: '#0ea5e9', desc: 'Coiled celestial dragon uppercut' }
      ]
    },
    {
      id: 'viper', name: 'KIRA', title: 'SHADOW ASSASSIN', category: 'normal',
      stats: { HP: 14, ATK: 18, SPD: 32, DEF: 12, CHG: 24 },
      body: { width: 17, height: 50, build: 'slim', headgear: 'mask', weapon: 'kunai' },
      palette: { skin: '#e2b08d', primary: '#18181b', secondary: '#84cc16', accent: '#a3e635', aura: '#bef264' },
      specials: [
        { name: 'VENOM KUNAI', cost: 33, type: 'projectile', fx: 'kira_kunai', dmg: 14, range: 200, speed: 6.2, color: '#a3e635', desc: 'Spinning toxic blade throw' },
        { name: 'BLINK SLASH', cost: 66, type: 'teleport', fx: 'kira_blink', dmg: 26, range: 115, speed: 11.0, color: '#84cc16', desc: 'Smoke warp + X-cross backstab' },
        { name: 'VIPER STORM', cost: 100, type: 'ult_combo', fx: 'kira_storm', dmg: 44, range: 96, speed: 9.5, color: '#4ade80', desc: '5-clone shadow cage blade blitz' }
      ]
    },
    {
      id: 'titan', name: 'GORO-X', title: 'CYBER JUGGERNAUT', category: 'normal',
      stats: { HP: 34, ATK: 24, SPD: 10, DEF: 20, CHG: 12 },
      body: { width: 27, height: 58, build: 'heavy', headgear: 'visor', weapon: 'gauntlet' },
      palette: { skin: '#94a3b8', primary: '#334155', secondary: '#f97316', accent: '#fb923c', aura: '#fdba74' },
      specials: [
        { name: 'SEISMIC STOMP', cost: 33, type: 'slam', fx: 'goro_stomp', dmg: 19, range: 84, speed: 0, color: '#f97316', desc: 'Erupting magma ground fissure' },
        { name: 'ROCKET LARIAT', cost: 66, type: 'dash', fx: 'goro_lariat', dmg: 32, range: 74, speed: 6.0, color: '#ea580c', desc: 'Jet-thruster armored clothesline' },
        { name: 'OMEGA MELTDOWN', cost: 100, type: 'ult_slam', fx: 'goro_meltdown', dmg: 52, range: 115, speed: 0, color: '#ef4444', desc: 'Reactor core plasma dome eruption' }
      ]
    },
    {
      id: 'raiden', name: 'VOLT', title: 'STORM SORCERER', category: 'normal',
      stats: { HP: 16, ATK: 16, SPD: 22, DEF: 14, CHG: 32 },
      body: { width: 19, height: 53, build: 'balanced', headgear: 'hat', weapon: 'orb' },
      palette: { skin: '#e5c29f', primary: '#1e1b4b', secondary: '#c084fc', accent: '#e879f9', aura: '#f0abfc' },
      specials: [
        { name: 'ARC BOLT', cost: 33, type: 'projectile', fx: 'volt_bolt', dmg: 16, range: 200, speed: 5.5, color: '#e879f9', desc: 'Crackling jagged lightning sphere' },
        { name: 'THUNDER TELEPORT', cost: 66, type: 'teleport', fx: 'volt_teleport', dmg: 25, range: 125, speed: 12.0, color: '#c084fc', desc: 'Sky-bolt strike & lightning warp' },
        { name: 'JUDGMENT SKY', cost: 100, type: 'ult_beam', fx: 'volt_judgment', dmg: 47, range: 145, speed: 0, color: '#d946ef', desc: 'Twin orbital plasma lightning pillars' }
      ]
    },
    {
      id: 'khan', name: 'SHAO', title: 'WARLORD EMPEROR', category: 'normal',
      stats: { HP: 25, ATK: 25, SPD: 15, DEF: 19, CHG: 16 },
      body: { width: 24, height: 56, build: 'muscular', headgear: 'helmet', weapon: 'hammer' },
      palette: { skin: '#d6a47c', primary: '#7f1d1d', secondary: '#fbbf24', accent: '#f87171', aura: '#fca5a5' },
      specials: [
        { name: 'SKULL SPEAR', cost: 33, type: 'projectile', fx: 'shao_spear', dmg: 17, range: 195, speed: 5.2, color: '#f87171', desc: 'Blazing crimson skull-javelin' },
        { name: 'HAMMER CRUSH', cost: 66, type: 'uppercut', fx: 'shao_hammer', dmg: 31, range: 56, speed: 2.5, color: '#fbbf24', desc: 'Overhead war-hammer slam' },
        { name: 'WRATH OF OUTWORLD', cost: 100, type: 'ult_combo', fx: 'shao_wrath', dmg: 50, range: 90, speed: 8.0, color: '#dc2626', desc: 'Shadow ram + hellfire pillar smash' }
      ]
    },

    // ==================== 2. SPECIAL: ANIME (15 ICONS) ====================
    {
      id: 'goku', name: 'GOKU', title: 'SUPER SAIYAN', category: 'anime',
      stats: { HP: 20, ATK: 24, SPD: 22, DEF: 14, CHG: 20 },
      body: { width: 20, height: 53, build: 'muscular', headgear: 'hair_ssj', weapon: 'none' },
      palette: { skin: '#f1c29b', primary: '#f97316', secondary: '#1d4ed8', accent: '#facc15', aura: '#fef08a' },
      specials: [
        { name: 'KI BLAST BARRAGE', cost: 33, type: 'projectile', fx: 'goku_ki', dmg: 16, range: 200, speed: 6.0, color: '#facc15', desc: 'Rapid golden Super Saiyan energy orb' },
        { name: 'INSTANT KAMEHAMEHA', cost: 66, type: 'teleport', fx: 'goku_kamehameha', dmg: 30, range: 140, speed: 12.0, color: '#38bdf8', desc: 'Warp behind foe + point-blank beam' },
        { name: 'SUPER SPIRIT BOMB', cost: 100, type: 'ult_slam', fx: 'goku_spiritbomb', dmg: 52, range: 135, speed: 0, color: '#60a5fa', desc: 'Colossal Genki-Dama sky drop' }
      ]
    },
    {
      id: 'vegeta', name: 'VEGETA', title: 'SAIYAN PRINCE', category: 'anime',
      stats: { HP: 18, ATK: 26, SPD: 22, DEF: 14, CHG: 20 },
      body: { width: 19, height: 51, build: 'muscular', headgear: 'hair_vegeta', weapon: 'none' },
      palette: { skin: '#f1c29b', primary: '#1e3a8a', secondary: '#f8fafc', accent: '#facc15', aura: '#fde047' },
      specials: [
        { name: 'GALICK GUN', cost: 33, type: 'projectile', fx: 'vegeta_galick', dmg: 17, range: 195, speed: 5.6, color: '#c084fc', desc: 'Violet royal Saiyan energy wave' },
        { name: 'BIG BANG ATTACK', cost: 66, type: 'projectile', fx: 'vegeta_bigbang', dmg: 29, range: 185, speed: 4.8, color: '#38bdf8', desc: 'Condensed palm sphere detonation' },
        { name: 'FINAL FLASH', cost: 100, type: 'ult_beam', fx: 'vegeta_finalflash', dmg: 50, range: 190, speed: 0, color: '#facc15', desc: 'Screen-spanning golden beam cannon' }
      ]
    },
    {
      id: 'naruto', name: 'NARUTO', title: 'SEVENTH HOKAGE', category: 'anime',
      stats: { HP: 22, ATK: 20, SPD: 22, DEF: 14, CHG: 22 },
      body: { width: 19, height: 52, build: 'balanced', headgear: 'hair_naruto', weapon: 'none' },
      palette: { skin: '#f1c29b', primary: '#ea580c', secondary: '#18181b', accent: '#facc15', aura: '#fb923c' },
      specials: [
        { name: 'RASENGAN', cost: 33, type: 'dash', fx: 'naruto_rasengan', dmg: 18, range: 74, speed: 8.2, color: '#38bdf8', desc: 'Spinning chakra sphere rush' },
        { name: 'RASENSHURIKEN', cost: 66, type: 'projectile', fx: 'naruto_shuriken', dmg: 29, range: 195, speed: 5.8, color: '#7dd3fc', desc: '4-blade wind vortex shuriken' },
        { name: 'KURAMA BIJUU ROAR', cost: 100, type: 'ult_beam', fx: 'naruto_kurama', dmg: 49, range: 165, speed: 0, color: '#f97316', desc: 'Nine-Tails chakra avatar + Bijuu bomb' }
      ]
    },
    {
      id: 'luffy', name: 'LUFFY', title: 'GEAR 5 SUN GOD', category: 'anime',
      stats: { HP: 24, ATK: 24, SPD: 20, DEF: 16, CHG: 16 },
      body: { width: 19, height: 51, build: 'slim', headgear: 'strawhat', weapon: 'none' },
      palette: { skin: '#eab68c', primary: '#dc2626', secondary: '#2563eb', accent: '#f8fafc', aura: '#e2e8f0' },
      specials: [
        { name: 'GUM-GUM JET PISTOL', cost: 33, type: 'dash', fx: 'luffy_pistol', dmg: 17, range: 88, speed: 8.5, color: '#f8fafc', desc: 'Long-range stretching Haki punch' },
        { name: 'RED HAWK', cost: 66, type: 'dash', fx: 'luffy_redhawk', dmg: 29, range: 82, speed: 9.0, color: '#ef4444', desc: 'Vulcanized blazing fire-fist strike' },
        { name: 'BAJRANG GUN', cost: 100, type: 'ult_slam', fx: 'luffy_bajrang', dmg: 51, range: 120, speed: 0, color: '#ffffff', desc: 'Colossal Gear 5 sky-giant fist slam' }
      ]
    },
    {
      id: 'sasuke', name: 'SASUKE', title: 'RINNEGAN SHADOW', category: 'anime',
      stats: { HP: 16, ATK: 24, SPD: 26, DEF: 14, CHG: 20 },
      body: { width: 19, height: 52, build: 'slim', headgear: 'hair_sasuke', weapon: 'katana' },
      palette: { skin: '#f1c29b', primary: '#312e81', secondary: '#18181b', accent: '#a855f7', aura: '#c084fc' },
      specials: [
        { name: 'CHIDORI', cost: 33, type: 'dash', fx: 'sasuke_chidori', dmg: 18, range: 78, speed: 9.2, color: '#38bdf8', desc: 'Thousand-birds lightning thrust' },
        { name: 'AMENOJIKARA SWAP', cost: 66, type: 'teleport', fx: 'sasuke_swap', dmg: 27, range: 125, speed: 12.0, color: '#a855f7', desc: 'Rinnegan warp + black flame slash' },
        { name: 'INDRA SUSANOO ARROW', cost: 100, type: 'ult_beam', fx: 'sasuke_susanoo', dmg: 50, range: 185, speed: 0, color: '#9333ea', desc: 'Violet Susanoo bow + lightning bolt' }
      ]
    },
    {
      id: 'madara', name: 'MADARA', title: 'GHOST OF UCHIHA', category: 'anime',
      stats: { HP: 22, ATK: 25, SPD: 16, DEF: 21, CHG: 16 },
      body: { width: 21, height: 54, build: 'muscular', headgear: 'hair_madara', weapon: 'gunbai' },
      palette: { skin: '#e5c29f', primary: '#991b1b', secondary: '#1e1b4b', accent: '#3b82f6', aura: '#60a5fa' },
      specials: [
        { name: 'MAJESTIC FLAME', cost: 33, type: 'projectile', fx: 'madara_fire', dmg: 18, range: 185, speed: 4.6, color: '#f97316', desc: 'Massive Uchiha fireball wave' },
        { name: 'SUSANOO CLEAVE', cost: 66, type: 'dash', fx: 'madara_susanoo', dmg: 30, range: 86, speed: 6.5, color: '#3b82f6', desc: 'Twin spectral blue chakra blades' },
        { name: 'TENGAI SHINSEI', cost: 100, type: 'ult_slam', fx: 'madara_meteor', dmg: 53, range: 130, speed: 0, color: '#ef4444', desc: 'Shattered heaven twin meteor drop' }
      ]
    },
    {
      id: 'itachi', name: 'ITACHI', title: 'AKATSUKI PRODIGY', category: 'anime',
      stats: { HP: 15, ATK: 20, SPD: 24, DEF: 15, CHG: 26 },
      body: { width: 19, height: 52, build: 'slim', headgear: 'hair_itachi', weapon: 'none' },
      palette: { skin: '#f1c29b', primary: '#18181b', secondary: '#dc2626', accent: '#ef4444', aura: '#fca5a5' },
      specials: [
        { name: 'CROW CLONE FEINT', cost: 33, type: 'teleport', fx: 'itachi_crows', dmg: 15, range: 110, speed: 11.0, color: '#ef4444', desc: 'Disperse into crows + behind strike' },
        { name: 'AMATERASU', cost: 66, type: 'slam', fx: 'itachi_amaterasu', dmg: 28, range: 115, speed: 0, color: '#a855f7', desc: 'Inextinguishable black flame pillar' },
        { name: 'TSUKUYOMI MOON', cost: 100, type: 'ult_beam', fx: 'itachi_tsukuyomi', dmg: 48, range: 160, speed: 0, color: '#dc2626', desc: 'Crimson genjutsu moon + Totsuka sword' }
      ]
    },
    {
      id: 'obito', name: 'OBITO', title: 'MASKED PHANTOM', category: 'anime',
      stats: { HP: 19, ATK: 20, SPD: 22, DEF: 21, CHG: 18 },
      body: { width: 20, height: 53, build: 'balanced', headgear: 'mask_obito', weapon: 'none' },
      palette: { skin: '#eab68c', primary: '#1e1b4b', secondary: '#f97316', accent: '#a855f7', aura: '#c084fc' },
      specials: [
        { name: 'BOMB BLAST DANCE', cost: 33, type: 'projectile', fx: 'obito_fire', dmg: 17, range: 180, speed: 5.0, color: '#fb923c', desc: 'Spiraling Kamui fire vortex' },
        { name: 'KAMUI DIMENSION', cost: 66, type: 'teleport', fx: 'obito_kamui', dmg: 27, range: 120, speed: 12.0, color: '#9333ea', desc: 'Phase warp behind opponent' },
        { name: 'TEN-TAILS CATACLYSM', cost: 100, type: 'ult_slam', fx: 'obito_juubi', dmg: 49, range: 125, speed: 0, color: '#e879f9', desc: 'Truth-Seeker orb & wood-dragon eruption' }
      ]
    },
    {
      id: 'kakashi', name: 'KAKASHI', title: 'COPY NINJA', category: 'anime',
      stats: { HP: 17, ATK: 21, SPD: 25, DEF: 15, CHG: 22 },
      body: { width: 19, height: 53, build: 'balanced', headgear: 'hair_kakashi', weapon: 'kunai' },
      palette: { skin: '#f1c29b', primary: '#1e293b', secondary: '#15803d', accent: '#38bdf8', aura: '#7dd3fc' },
      specials: [
        { name: 'LIGHTNING HOUND', cost: 33, type: 'projectile', fx: 'kakashi_hound', dmg: 16, range: 190, speed: 5.8, color: '#38bdf8', desc: 'Chasing Raiton wolf bolt' },
        { name: 'RAIKIRI CUTTER', cost: 66, type: 'dash', fx: 'kakashi_raikiri', dmg: 29, range: 82, speed: 9.5, color: '#0ea5e9', desc: 'Lightning Blade heart-piercer' },
        { name: 'KAMUI SHURIKEN', cost: 100, type: 'ult_beam', fx: 'kakashi_kamui', dmg: 48, range: 165, speed: 0, color: '#60a5fa', desc: 'Dual Mangekyo warp vortex' }
      ]
    },
    {
      id: 'gojo', name: 'GOJO', title: 'THE HONORED ONE', category: 'anime',
      stats: { HP: 18, ATK: 22, SPD: 22, DEF: 20, CHG: 18 },
      body: { width: 20, height: 55, build: 'slim', headgear: 'hair_gojo', weapon: 'none' },
      palette: { skin: '#f8fafc', primary: '#0f172a', secondary: '#38bdf8', accent: '#e879f9', aura: '#c084fc' },
      specials: [
        { name: 'LAPSE BLUE', cost: 33, type: 'projectile', fx: 'gojo_blue', dmg: 16, range: 185, speed: 4.5, color: '#38bdf8', desc: 'Gravitational attraction singularity' },
        { name: 'REVERSAL RED', cost: 66, type: 'projectile', fx: 'gojo_red', dmg: 29, range: 195, speed: 6.8, color: '#ef4444', desc: 'Explosive repulsion crimson orb' },
        { name: 'HOLLOW PURPLE', cost: 100, type: 'ult_beam', fx: 'gojo_purple', dmg: 52, range: 195, speed: 0, color: '#c084fc', desc: 'Imaginary mass erasure beam' }
      ]
    },
    {
      id: 'ichigo', name: 'ICHIGO', title: 'SOUL REAPER', category: 'anime',
      stats: { HP: 19, ATK: 25, SPD: 24, DEF: 14, CHG: 18 },
      body: { width: 20, height: 54, build: 'balanced', headgear: 'hair_ichigo', weapon: 'zangetsu' },
      palette: { skin: '#f1c29b', primary: '#09090b', secondary: '#ef4444', accent: '#f97316', aura: '#fb923c' },
      specials: [
        { name: 'GETSUGA TENSHO', cost: 33, type: 'projectile', fx: 'ichigo_getsuga', dmg: 17, range: 195, speed: 5.8, color: '#38bdf8', desc: 'Blue crescent moon fang wave' },
        { name: 'FLASH STEP SLASH', cost: 66, type: 'teleport', fx: 'ichigo_flash', dmg: 28, range: 115, speed: 12.0, color: '#ef4444', desc: 'Shunpo warp + Zangetsu cleave' },
        { name: 'BANKAI BLACK GETSUGA', cost: 100, type: 'ult_beam', fx: 'ichigo_bankai', dmg: 50, range: 185, speed: 0, color: '#dc2626', desc: 'Hollow-mask crimson-black beam' }
      ]
    },
    {
      id: 'tanjiro', name: 'TANJIRO', title: 'SUN BREATHER', category: 'anime',
      stats: { HP: 19, ATK: 21, SPD: 23, DEF: 17, CHG: 20 },
      body: { width: 19, height: 51, build: 'balanced', headgear: 'hair_tanjiro', weapon: 'katana' },
      palette: { skin: '#f1c29b', primary: '#166534', secondary: '#09090b', accent: '#38bdf8', aura: '#fb923c' },
      specials: [
        { name: 'WATER WHEEL', cost: 33, type: 'dash', fx: 'tanjiro_water', dmg: 16, range: 74, speed: 8.0, color: '#38bdf8', desc: 'Spinning tidal katana slash' },
        { name: 'CONSTANT FLUX', cost: 66, type: 'dash', fx: 'tanjiro_flux', dmg: 28, range: 84, speed: 8.5, color: '#0ea5e9', desc: 'Surging water-dragon torrent' },
        { name: 'HINOKAMI KAGURA', cost: 100, type: 'ult_combo', fx: 'tanjiro_sun', dmg: 49, range: 95, speed: 9.2, color: '#f97316', desc: 'Solar halo fire-dragon dance' }
      ]
    },
    {
      id: 'levi', name: 'LEVI', title: 'HUMANITY STRONGEST', category: 'anime',
      stats: { HP: 14, ATK: 22, SPD: 32, DEF: 12, CHG: 20 },
      body: { width: 17, height: 49, build: 'slim', headgear: 'hair_levi', weapon: 'dual_blades' },
      palette: { skin: '#f1c29b', primary: '#15803d', secondary: '#78350f', accent: '#e2e8f0', aura: '#94a3b8' },
      specials: [
        { name: 'ODM GRAPPLE SLASH', cost: 33, type: 'dash', fx: 'levi_grapple', dmg: 16, range: 84, speed: 9.8, color: '#94a3b8', desc: 'Steel wire zip + dual blade cut' },
        { name: 'BEYBLADE SPIN', cost: 66, type: 'dash', fx: 'levi_spin', dmg: 28, range: 86, speed: 10.2, color: '#38bdf8', desc: 'High-RPM horizontal buzzsaw' },
        { name: 'ACKERMAN BLITZ', cost: 100, type: 'ult_combo', fx: 'levi_ult', dmg: 47, range: 105, speed: 11.0, color: '#e2e8f0', desc: '6-wire aerial storm execution' }
      ]
    },
    {
      id: 'saitama', name: 'SAITAMA', title: 'ONE PUNCH HERO', category: 'anime',
      stats: { HP: 24, ATK: 32, SPD: 18, DEF: 16, CHG: 10 },
      body: { width: 20, height: 53, build: 'balanced', headgear: 'bald_cape', weapon: 'none' },
      palette: { skin: '#f1c29b', primary: '#facc15', secondary: '#dc2626', accent: '#f8fafc', aura: '#fef08a' },
      specials: [
        { name: 'NORMAL PUNCH', cost: 33, type: 'dash', fx: 'saitama_normal', dmg: 19, range: 72, speed: 7.5, color: '#facc15', desc: 'Casual straight jab shockwave' },
        { name: 'CONSECUTIVE PUNCHES', cost: 66, type: 'dash', fx: 'saitama_combo', dmg: 31, range: 76, speed: 8.0, color: '#fb923c', desc: 'Blurring wall of 50 fists' },
        { name: 'SERIOUS PUNCH', cost: 100, type: 'ult_beam', fx: 'saitama_serious', dmg: 55, range: 200, speed: 0, color: '#ef4444', desc: 'Sky-splitting air pressure cannon' }
      ]
    },
    {
      id: 'zoro', name: 'ZORO', title: 'KING OF HELL', category: 'anime',
      stats: { HP: 20, ATK: 27, SPD: 18, DEF: 19, CHG: 16 },
      body: { width: 21, height: 54, build: 'muscular', headgear: 'hair_zoro', weapon: 'three_swords' },
      palette: { skin: '#eab68c', primary: '#15803d', secondary: '#18181b', accent: '#4ade80', aura: '#86efac' },
      specials: [
        { name: '108 POUND PHOENIX', cost: 33, type: 'projectile', fx: 'zoro_phoenix', dmg: 17, range: 190, speed: 5.4, color: '#4ade80', desc: 'Compressed air sword cannon' },
        { name: 'ONI GIRI', cost: 66, type: 'dash', fx: 'zoro_onigiri', dmg: 30, range: 82, speed: 9.2, color: '#22c55e', desc: 'Crossed 3-sword demon slash' },
        { name: 'ASHURA DEAD MAN GAME', cost: 100, type: 'ult_combo', fx: 'zoro_ashura', dmg: 51, range: 96, speed: 9.5, color: '#a855f7', desc: 'Nine-sword hellfire conqueror blitz' }
      ]
    },

    // ==================== 3. SPECIAL: FOOTBALL LEGENDS (10 ICONS) ====================
    {
      id: 'messi', name: 'MESSI', title: 'LA PULGA GOAT', category: 'football',
      stats: { HP: 16, ATK: 22, SPD: 26, DEF: 12, CHG: 24 },
      body: { width: 18, height: 49, build: 'football', headgear: 'hair_messi', weapon: 'ball' },
      palette: { skin: '#f1c29b', primary: '#38bdf8', secondary: '#f8fafc', accent: '#facc15', aura: '#7dd3fc' },
      specials: [
        { name: 'LA CROQUETA FEINT', cost: 33, type: 'teleport', fx: 'messi_dribble', dmg: 16, range: 105, speed: 11.0, color: '#38bdf8', desc: 'Ankle-breaker nutmeg warp' },
        { name: 'TOP-BIN FREE KICK', cost: 66, type: 'projectile', fx: 'messi_freekick', dmg: 29, range: 200, speed: 6.2, color: '#facc15', desc: 'Curving golden left-foot rocket' },
        { name: 'ANKARA MESSI SOLO', cost: 100, type: 'ult_combo', fx: 'messi_ankara', dmg: 49, range: 100, speed: 10.0, color: '#38bdf8', desc: '5-defender slalom + chip finish' }
      ]
    },
    {
      id: 'ronaldo', name: 'RONALDO', title: 'MR. CHAMPIONS', category: 'football',
      stats: { HP: 20, ATK: 26, SPD: 22, DEF: 14, CHG: 18 },
      body: { width: 21, height: 55, build: 'football', headgear: 'hair_cr7', weapon: 'ball' },
      palette: { skin: '#eab68c', primary: '#f8fafc', secondary: '#facc15', accent: '#facc15', aura: '#fef08a' },
      specials: [
        { name: 'CHOP & KNUCKLEBALL', cost: 33, type: 'projectile', fx: 'cr7_knuckle', dmg: 18, range: 200, speed: 6.5, color: '#ef4444', desc: 'Wobbling supersonic knuckle shot' },
        { name: 'TURIN BICYCLE KICK', cost: 66, type: 'uppercut', fx: 'cr7_bicycle', dmg: 30, range: 52, speed: 2.0, color: '#facc15', desc: '2.38m overhead scissor strike' },
        { name: 'SIUUU SHOCKWAVE', cost: 100, type: 'ult_slam', fx: 'cr7_siuuu', dmg: 51, range: 120, speed: 0, color: '#facc15', desc: 'Mid-air spin + stadium tremor roar' }
      ]
    },
    {
      id: 'neymar', name: 'NEYMAR', title: 'JOGA BONITO', category: 'football',
      stats: { HP: 15, ATK: 20, SPD: 27, DEF: 12, CHG: 26 },
      body: { width: 18, height: 51, build: 'football', headgear: 'hair_neymar', weapon: 'ball' },
      palette: { skin: '#eab68c', primary: '#facc15', secondary: '#16a34a', accent: '#22c55e', aura: '#fde047' },
      specials: [
        { name: 'RAINBOW FLICK', cost: 33, type: 'projectile', fx: 'neymar_rainbow', dmg: 16, range: 185, speed: 5.5, color: '#4ade80', desc: 'Arcing heel-flick volley' },
        { name: 'ELASTICO NUTMEG', cost: 66, type: 'teleport', fx: 'neymar_elastico', dmg: 27, range: 115, speed: 11.5, color: '#facc15', desc: 'Samba stepover blur behind foe' },
        { name: 'SANTOS CARNIVAL', cost: 100, type: 'ult_combo', fx: 'neymar_carnival', dmg: 48, range: 95, speed: 9.8, color: '#22c55e', desc: '6-touch juggle + rabona cannon' }
      ]
    },
    {
      id: 'zlatan', name: 'ZLATAN', title: 'LION OF MALMO', category: 'football',
      stats: { HP: 24, ATK: 27, SPD: 15, DEF: 18, CHG: 16 },
      body: { width: 22, height: 57, build: 'football', headgear: 'hair_zlatan', weapon: 'ball' },
      palette: { skin: '#f1c29b', primary: '#dc2626', secondary: '#09090b', accent: '#f87171', aura: '#fca5a5' },
      specials: [
        { name: 'TAEKWONDO VOLLEY', cost: 33, type: 'dash', fx: 'zlatan_kick', dmg: 18, range: 76, speed: 7.5, color: '#ef4444', desc: 'Black-belt high-boot karate strike' },
        { name: 'THUNDERBOLT DRIVE', cost: 66, type: 'projectile', fx: 'zlatan_shot', dmg: 30, range: 200, speed: 7.2, color: '#f97316', desc: '120km/h net-ripping cannonball' },
        { name: '35-YARD BICYCLE GOD', cost: 100, type: 'ult_beam', fx: 'zlatan_ult', dmg: 51, range: 185, speed: 0, color: '#dc2626', desc: 'Acrobatic overhead meteor laser' }
      ]
    },
    {
      id: 'haaland', name: 'HAALAND', title: 'GOAL CYBORG', category: 'football',
      stats: { HP: 25, ATK: 28, SPD: 18, DEF: 16, CHG: 13 },
      body: { width: 23, height: 57, build: 'football', headgear: 'hair_haaland', weapon: 'ball' },
      palette: { skin: '#f8fafc', primary: '#38bdf8', secondary: '#f8fafc', accent: '#0ea5e9', aura: '#7dd3fc' },
      specials: [
        { name: 'BULLDOZER RUN', cost: 33, type: 'dash', fx: 'haaland_run', dmg: 18, range: 78, speed: 8.4, color: '#38bdf8', desc: 'Unstoppable shoulder barge rush' },
        { name: 'KUNG-FU FLYING TAP', cost: 66, type: 'uppercut', fx: 'haaland_kungfu', dmg: 30, range: 54, speed: 2.5, color: '#7dd3fc', desc: 'Leaping mid-air karate volley' },
        { name: 'THOR HAMMER STRIKE', cost: 100, type: 'ult_beam', fx: 'haaland_thor', dmg: 52, range: 190, speed: 0, color: '#0284c7', desc: 'Lightning-charged left-foot blast' }
      ]
    },
    {
      id: 'mbappe', name: 'MBAPPE', title: 'BONDY FLASH', category: 'football',
      stats: { HP: 16, ATK: 22, SPD: 32, DEF: 12, CHG: 18 },
      body: { width: 19, height: 52, build: 'football', headgear: 'hair_mbappe', weapon: 'ball' },
      palette: { skin: '#8d5524', primary: '#1e3a8a', secondary: '#f8fafc', accent: '#ef4444', aura: '#60a5fa' },
      specials: [
        { name: 'SONIC SPRINT', cost: 33, type: 'dash', fx: 'mbappe_sprint', dmg: 16, range: 88, speed: 10.5, color: '#38bdf8', desc: '38km/h speed-blur knock-on' },
        { name: 'NEAR-POST ROCKET', cost: 66, type: 'projectile', fx: 'mbappe_shot', dmg: 28, range: 195, speed: 6.8, color: '#ef4444', desc: 'Blistering low-driven laser' },
        { name: 'WORLD CUP FINAL VOLLEY', cost: 100, type: 'ult_combo', fx: 'mbappe_wc', dmg: 49, range: 105, speed: 10.5, color: '#facc15', desc: 'One-two wall pass + scissor volley' }
      ]
    },
    {
      id: 'pele', name: 'PELE', title: 'O REI DO FUTEBOL', category: 'football',
      stats: { HP: 19, ATK: 23, SPD: 23, DEF: 15, CHG: 20 },
      body: { width: 19, height: 51, build: 'football', headgear: 'hair_pele', weapon: 'ball' },
      palette: { skin: '#6f4e37', primary: '#facc15', secondary: '#1d4ed8', accent: '#16a34a', aura: '#fef08a' },
      specials: [
        { name: 'GINGA SOMBRERO', cost: 33, type: 'teleport', fx: 'pele_sombrero', dmg: 16, range: 110, speed: 11.0, color: '#facc15', desc: 'Flick ball over head + spin behind' },
        { name: '1958 HALF-VOLLEY', cost: 66, type: 'projectile', fx: 'pele_volley', dmg: 29, range: 195, speed: 6.0, color: '#22c55e', desc: 'Chest trap + golden crown shot' },
        { name: 'TRIPLE CROWN OVERHEAD', cost: 100, type: 'ult_slam', fx: 'pele_crown', dmg: 50, range: 115, speed: 0, color: '#facc15', desc: 'Royal bicycle kick + golden burst' }
      ]
    },
    {
      id: 'maradona', name: 'MARADONA', title: 'EL PIBE DE ORO', category: 'football',
      stats: { HP: 18, ATK: 21, SPD: 24, DEF: 13, CHG: 24 },
      body: { width: 19, height: 48, build: 'football', headgear: 'hair_maradona', weapon: 'ball' },
      palette: { skin: '#eab68c', primary: '#38bdf8', secondary: '#f8fafc', accent: '#facc15', aura: '#fde047' },
      specials: [
        { name: 'HAND OF GOD', cost: 33, type: 'uppercut', fx: 'maradona_hand', dmg: 18, range: 46, speed: 1.5, color: '#facc15', desc: 'Divine golden leaping punch' },
        { name: 'NAPOLI FREE KICK', cost: 66, type: 'projectile', fx: 'maradona_fk', dmg: 28, range: 190, speed: 5.6, color: '#38bdf8', desc: 'Impossible dipping wall-curler' },
        { name: 'GOAL OF THE CENTURY', cost: 100, type: 'ult_combo', fx: 'maradona_century', dmg: 50, range: 105, speed: 9.8, color: '#facc15', desc: '60-meter cosmic dribble + round keeper' }
      ]
    },
    {
      id: 'henry', name: 'HENRY', title: 'KING OF HIGHBURY', category: 'football',
      stats: { HP: 18, ATK: 23, SPD: 26, DEF: 14, CHG: 19 },
      body: { width: 20, height: 55, build: 'football', headgear: 'hair_henry', weapon: 'ball' },
      palette: { skin: '#6f4e37', primary: '#dc2626', secondary: '#f8fafc', accent: '#facc15', aura: '#fca5a5' },
      specials: [
        { name: 'VA-VA-VOOM GLIDE', cost: 33, type: 'dash', fx: 'henry_glide', dmg: 16, range: 84, speed: 9.2, color: '#ef4444', desc: 'Effortless long-stride burst' },
        { name: 'NO-LOOK PASS FAKE', cost: 66, type: 'teleport', fx: 'henry_fake', dmg: 27, range: 115, speed: 11.5, color: '#f8fafc', desc: 'Look-left kick-right teleport' },
        { name: 'FAR-POST FINESSE', cost: 100, type: 'ult_beam', fx: 'henry_finesse', dmg: 49, range: 190, speed: 0, color: '#ef4444', desc: 'Signature side-foot laser curl' }
      ]
    },
    {
      id: 'zidane', name: 'ZIDANE', title: 'ZIZOU MAESTRO', category: 'football',
      stats: { HP: 20, ATK: 22, SPD: 18, DEF: 18, CHG: 22 },
      body: { width: 20, height: 54, build: 'football', headgear: 'hair_zidane', weapon: 'ball' },
      palette: { skin: '#f1c29b', primary: '#f8fafc', secondary: '#1e3a8a', accent: '#38bdf8', aura: '#93c5fd' },
      specials: [
        { name: 'MARSEILLE ROULETTE', cost: 33, type: 'dash', fx: 'zidane_roulette', dmg: 17, range: 76, speed: 8.2, color: '#38bdf8', desc: '360-degree double-drag spin' },
        { name: 'PANENKA CHIP', cost: 66, type: 'projectile', fx: 'zidane_panenka', dmg: 27, range: 185, speed: 4.8, color: '#facc15', desc: 'Ice-cold crossbar-down lob' },
        { name: 'GLASGOW LEFT VOLLEY', cost: 100, type: 'ult_beam', fx: 'zidane_volley', dmg: 51, range: 195, speed: 0, color: '#38bdf8', desc: 'Champions League final thunder volley' }
      ]
    }
  ];
})();
