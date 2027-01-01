export const TRIAL_EQUIPMENT_ICONS:Record<string,string>={
 'Ballad of the Fjords':'UI_EquipIcon_Pole_Shanty','Sapwood Blade':'UI_EquipIcon_Sword_Arakalari','Fleuve Cendre Ferryman':'UI_EquipIcon_Sword_Machination','Sacrificial Sword':'UI_EquipIcon_Sword_Fossil','Tidal Shadow':'UI_EquipIcon_Claymore_Vorpal','Favonius Lance':'UI_EquipIcon_Pole_Zephyrus',
 'Fragment of Harmonic Whimsy':'UI_RelicIcon_15035_4','Noblesse Oblige':'UI_RelicIcon_15007_4','Golden Troupe':'UI_RelicIcon_15032_4','Heart of Depth':'UI_RelicIcon_15016_4','Nighttime Whispers in the Echoing Woods':'UI_RelicIcon_15034_4',"Silken Moon's Serenade":'UI_RelicIcon_15042_4',
 "The Widsith":"UI_EquipIcon_Catalyst_Troupe",
 "Royal Greatsword":"UI_EquipIcon_Claymore_Theocrat",
 "Mailed Flower":"UI_EquipIcon_Claymore_Fleurfair",
 "Flowing Purity":"UI_EquipIcon_Catalyst_Vorpal",
 "Wandering Evenstar":"UI_EquipIcon_Catalyst_Pleroma",
 "Rainbow Serpent's Rain Bow":"UI_EquipIcon_Bow_ElegguaBow",
 "Thundering Fury":"UI_RelicIcon_15005_4",
 "Shimenawa's Reminiscence":"UI_RelicIcon_15019_4",
 "Viridescent Venerer":"UI_RelicIcon_15002_4",
 "Disenchantment in Deep Shadow":"UI_RelicIcon_15046_4",
};

export const trialEquipmentName=(label:string)=>label.replace(/^\d-piece /,'').split(' \u00b7 ')[0];
