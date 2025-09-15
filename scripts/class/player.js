import * as datas from '../datas.js';

class Player {
    constructor(name) {
        this.name = name;
        this.xp = 0;
        this.gold = 0;
        this.weapons = datas.weaponList;
    }

    addXP(amount) {
        this.xp += amount;
    }
    addGold(amount) {
        this.gold += amount;
    }
    getStats() {
        return { name: this.name, xp: this.xp, gold: this.gold, weapons: this.weapons };
    }

    activateWeapon(weaponName, zombie) {
        const weapon = this.weapons[weaponName];
        if (weapon && weapon.owned) {
            document.querySelector(`#${weapon.name}`).style.boxShadow = "0 0 15px rgba(255, 238, 5, 0.3)";
            const weaponInterval = setInterval(() => {
                zombie.takeDamage(weapon.damages, this);    
            }, weapon.cooldown * 1000);
        }
    }
}

export { Player };