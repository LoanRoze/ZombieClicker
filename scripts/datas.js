const zombieTypes = {
    runner: {
        imageUrl: "./assets/zombies/runner.png",
        health: 20,
    },
    tank: {
        imageUrl: "./assets/zombies/tank.png",
        health: 30,
    },
    crawler: {
        imageUrl: "./assets/zombies/crawler.png",
        health: 15,
    }
};

const weaponList = {
    pistol: {
        name: "pistol",
        image: "./assets/weapons/gun.png",
        cooldown: 5,   // temps en secondes entre chaque tir auto
        damages: 10,    // dégâts infligés
        cost: 100,      // prix en gold
        owned: false   // si le joueur la possède ou non
    },
    knife: {
        name: "knife",
        image: "./assets/weapons/knife.png",
        cooldown: 2,
        damages: 2,
        cost: 50,
        owned: false
    },
    slingshot: {
        name: "slingshot",
        image: "./assets/weapons/slingshot.png",
        cooldown: 2,
        damages: 1,
        cost: 20,
        owned: false
    }
};

const elementsHTML = {
    playerNameHTML: document.querySelector("#playerName"),
    playerLevelHTML: document.querySelector("#playerLevel"),
    playerMoneyHTML: document.querySelector("#playerMoney"),
    zombieImageHTML: document.querySelector("#zombieImage"),
    zombieHealthContainerHTML: document.querySelector("#zombieHealth"),
    zombieHealthBarHTML: document.querySelector("#zombieHealthProgress"),
    gameContainerHTML: document.querySelector(".zombieContainer"),
    saveButtonHTML: document.querySelector("#saveButton"),
    knifeButtonHTML: document.querySelector("#knife"),
    pistolButtonHTML: document.querySelector("#pistol"),
    slingshotButtonHTML: document.querySelector("#slingshot"),
};

export { zombieTypes, elementsHTML, weaponList };