import * as datas from '../datas.js';
import * as gameFunctions from '../gameFunctions.js';

class Zombie {
    constructor(type, imageUrl, health) {
        this.types = type;
        this.currentType = null;
        this.imageUrl = imageUrl;
        this.health = health;
        this.maxHealth = health;
    }

    reset() {
        const randomType = this.getRandomZombieType();
        this.imageUrl = randomType.imageUrl;
        this.health = randomType.health;
        this.maxHealth = randomType.health;
        this.currentType = randomType;

        this.initializeZombie();
    }

    getRandomZombieType() {
        const keys = Object.keys(this.types); // ["runner", "tank", "crawler"]
        const randomIndex = Math.floor(Math.random() * keys.length); // nombre aléatoire entre 0 et length-1
        const randomKey = keys[randomIndex];
        return this.types[randomKey]; // retourne l'objet zombie correspondant
    }


    initializeZombie() {
        datas.elementsHTML.zombieImageHTML.src = this.imageUrl;
        datas.elementsHTML.zombieImageHTML.alt = this.currentType;
        datas.elementsHTML.zombieHealthContainerHTML.max = this.currentType.health;
        this.updateZombie();
    }

    updateZombie() {
        datas.elementsHTML.zombieHealthContainerHTML.textContent = `${this.health} / ${this.currentType.health}`;
        datas.elementsHTML.zombieHealthBarHTML.value = this.health;
        datas.elementsHTML.zombieHealthBarHTML.max = this.maxHealth;
        datas.elementsHTML.zombieHealthBarHTML.style.width = `${(this.health / this.maxHealth) * 100}%`;
    }

    takeDamage(amount, player) {
        this.health -= amount;
        if (this.health <= 0) {
            this.health = 0;
            gameFunctions.playerKilledZombie(player);
            this.reset();
        }
        this.updateZombie();
        return this.health
    }

}

export { Zombie };