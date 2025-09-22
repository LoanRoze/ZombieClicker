import { Player } from './class/player.js';
import { Zombie } from './class/zombie.js';
import * as datas from './datas.js';

// Player Data Management :
function initializePlayerWeapons(player, zombie) {
    for (const weaponKey in player.weapons) {
        const weapon = player.weapons[weaponKey];
        if (weapon.owned) {
            player.activateWeapon(weapon.name, zombie);
        }
        document.querySelector(`#${weapon.name}`).addEventListener("click", () => {
            buyWeapon(player, weapon.name, zombie);
        });
        document.querySelector(`#${weapon.name}`).querySelector("img").src = weapon.image;
    }
}

function updatePlayerStats(player) {
    const stats = player.getStats();
    datas.elementsHTML.playerNameHTML.textContent = stats.name;
    datas.elementsHTML.playerLevelHTML.textContent = stats.xp;
    datas.elementsHTML.playerMoneyHTML.textContent = stats.gold;
    refreshWeaponList(player, stats.gold);
}
function savePlayerData(player) {
    const playerData = player.getStats();
    localStorage.setItem('playerData', JSON.stringify(playerData));
}
function loadPlayerData() {
    const savedData = localStorage.getItem('playerData');
    if (savedData) {
        const { name, xp, gold, weapons } = JSON.parse(savedData);
        const loadedPlayer = new Player(name);
        loadedPlayer.xp = xp;
        loadedPlayer.gold = gold;
        if (weapons != undefined) loadedPlayer.weapons = weapons;

        return loadedPlayer;
    }
    return new Player("Hero");
}
function clearPlayerData() {
    localStorage.removeItem('playerData');
    location.reload();
}
function playerKilledZombie(player) {
    player.addXP(1);
    player.addGold(Math.floor(Math.random() * 5) + 1);
    updatePlayerStats(player);
}

// Zombie Management :
function createRandomZombieType(zombie) {
    zombie.reset();
}

// Weapon Management :
function buyWeapon(player, weaponName, zombie) {
    const weapon = player.weapons[weaponName];
    if (weapon && !weapon.owned && player.gold >= weapon.cost) {
        player.gold -= weapon.cost;
        weapon.owned = true;
        updatePlayerStats(player);
        refreshWeaponList(player, player.gold);
        player.activateWeapon(weaponName, zombie);
    }
}


function refreshWeaponList(player, goldOwned) {
    for (const weaponKey in player.weapons) {
        const weapon = player.weapons[weaponKey];
        if (!weapon.owned && goldOwned >= weapon.cost) {
            document.querySelector(`#${weapon.name}`).style.boxShadow = "0 0 15px rgba(0, 255, 100, 0.3)";
        } else if (!weapon.owned && goldOwned < weapon.cost) {
            document.querySelector(`#${weapon.name}`).style.boxShadow = "0 0 15px rgba(255, 5, 5, 0.3)";
        }
    }
}






export { updatePlayerStats, savePlayerData, loadPlayerData, clearPlayerData, createRandomZombieType, playerKilledZombie, buyWeapon, initializePlayerWeapons };
