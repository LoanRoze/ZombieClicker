import * as gameFunctions from './gameFunctions.js';
import * as datas from './datas.js';
import { Zombie } from './class/zombie.js';


// Zombie Initialization :
const zombie = new Zombie(datas.zombieTypes,null , 0);

// Player Initialization :
const player = gameFunctions.loadPlayerData();
gameFunctions.updatePlayerStats(player);
gameFunctions.initializePlayerWeapons(player, zombie);
gameFunctions.createRandomZombieType(zombie);

// Click Interaction :
datas.elementsHTML.gameContainerHTML.addEventListener("click", () => {
    zombie.takeDamage(1, player);

});

datas.elementsHTML.saveButtonHTML.addEventListener("click", () => {
    gameFunctions.savePlayerData(player);
});


// datas.elementsHTML.knifeButtonHTML.addEventListener("click", () => {
//     gameFunctions.buyWeapon(player, 'knife', zombie);
// });
// datas.elementsHTML.pistolButtonHTML.addEventListener("click", () => {
//     gameFunctions.buyWeapon(player, 'pistol', zombie);
// });
// datas.elementsHTML.slingshotButtonHTML.addEventListener("click", () => {
//     gameFunctions.buyWeapon(player, 'slingshot', zombie);
// });

