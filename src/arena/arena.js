import {getStatus, performRandomPossibleAttack, regenerate, sufferAttack} from "../monster/monster-util.js";
import getElementIcon from "../utilities/element.js";

export function fight(monsterA, monsterB) {
    while (!isKo(monsterA) && !isKo(monsterB)) {
        console.log(`${getStatus(monsterA)} <-/-> ${getStatus(monsterB)}`)
        tradeBlows(monsterA, monsterB)
    }

    if (isKo(monsterA) && isKo(monsterB)) {
        console.log('The fight ends in a draw')
        return {
            draw: true,
        }
    } else {
        const winnerLakmon = (isKo(monsterA)) ? monsterB : monsterA
        console.log(`${getStatus(winnerLakmon)} wins this fight!`)
        return {
            winner: winnerLakmon,
        }
    }
}

const tradeBlows = (monsterA, monsterB) => {
    dealBlow(monsterA, monsterB)
    dealBlow(monsterB, monsterA)
}

const dealBlow = (monsterAttacker, monsterReceiver) => {
    const attack = performRandomPossibleAttack(monsterAttacker)
    if (attack == null) {
        regenerate(monsterAttacker)
        console.log(`${monsterAttacker.name} is exhausted and needs to rest!`)
    } else {
        const receiverHealthBeforeAttack = monsterReceiver.health
        sufferAttack(monsterReceiver, attack)
        const damageDealt = receiverHealthBeforeAttack - monsterReceiver.health
        console.log(`${monsterAttacker.name} attacks with ${getElementIcon(attack.element)}${attack.name} and deals ${damageDealt} damage.`)
    }
}

const isKo = monster => monster.health <= 0
