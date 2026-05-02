let playerStats = { health: 100, mana: 50, level: 1 } ;
let playerEquipment = { weapon: "Sword", armor: "Iron" } ;
let fullCharacter  = {...playerStats, ...playerEquipment};
fullCharacter.class="warrior"
console.log(fullCharacter);

