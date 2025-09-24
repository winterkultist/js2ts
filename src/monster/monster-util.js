import {shuffleArray} from "../utilities/misc-util.js";
import getElementIcon from "../utilities/element.js";

export function performRandomPossibleAttack(monster) {
    const shuffledAttacks = shuffleArray(monster.attacks)
    for (const attack of shuffledAttacks) {
        if (attack.energy <= monster.currentEnergy) {
            monster.currentEnergy = monster.currentEnergy - attack.energy
            return attack
        }
    }
    return null
}

export const sufferAttack = (monster, attack) => {
    let damage = attack.damage
    if (monster.resistances.includes(attack.element)) {
        damage = Math.floor(damage / 2)
    }
    monster.health = Math.max(monster.health - damage, 0)
}

export const regenerate = (monster) => {
    monster.currentEnergy = Math.min(monster.currentEnergy + 3, monster.energy)
}

export const getStatus = (monster) => {
    const paddedHealthString = `${monster.health}❤️`.padStart(5)
    return `${getElementIcon(monster.element)}${monster.name} [${paddedHealthString}]`
}
