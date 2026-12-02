import { readFile } from 'node:fs/promises';

async function getInput(): Promise<number[]> {
    try {
        const filePath = new URL('./input', import.meta.url);
        const contents = await readFile(filePath, { encoding: 'utf8' });
        return contents.split('\n').map(Number).filter((id) => id > 99)
    } catch (err) {
        console.error(err.message);
        return []
    }
}

function solvePart1(input: number[]) {
    const idCounts = mapIdCounts(input)
    
    const mostCommonIds: number[] = [];
    while (mostCommonIds.length < 3) {
        let maxId: number = 0, maxCount: number = 0;
        idCounts.forEach((count, id) => {
            if (count > maxCount) {
                maxCount = count
                maxId = id
            }
        })
        console.log(`maxId ${maxId}, maxCount ${maxCount}`);
        
        mostCommonIds.push(maxId)
        idCounts.delete(maxId)
    }

    return createOutput(mostCommonIds)
}

function solvePart2(input: number[]) {
    const idCounts = mapIdCounts(input)
    
    const leastCommonIds: number[] = [];
    while (leastCommonIds.length < 3) {
        let minId: number = idCounts.keys().next().value
        let minCount: number = idCounts.values().next().value;
        console.log(`minId ${minId}, minCount ${minCount}`);
        idCounts.forEach((count, id) => {
            if (count < minCount) {
                minCount = count
                minId = id
            }
        })
        
        leastCommonIds.push(minId)
        idCounts.delete(minId)
    }
    return createOutput(leastCommonIds)
}

function mapIdCounts(input: number[]): Map<number, number> {
    const idCounts = new Map();
    for (const id of input) {
        const newCount = (idCounts.get(id) ?? 0) + 1
        idCounts.set(id, newCount);
    }
    return idCounts
}

function createOutput(ids: number[]) {
    return ids.reduce((acc, curr) => {
        return acc * curr
    }, 1)
}


const input = await getInput();
// const answer = solvePart1(input);
const answer = solvePart2(input);
console.log(answer);
