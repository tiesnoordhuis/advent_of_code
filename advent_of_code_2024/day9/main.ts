import loadData from '../loading.ts';

const data = await loadData('./input.txt');

const diskMap = data[0]

const expandMap = (map: string) => {
    let id = 0;
    const result = []
    for (let index = 0; index < map.length; index++) {
        if (index % 2) {
            const array = Array.from({length: Number(map[index])}, () => '.')
            result.push(...array)
        } else {
            const array = Array.from({length: Number(map[index])}, () => id)
            result.push(...array)
            id++
        }
    }
    return result
}

const expandedMap = expandMap(diskMap);
console.log(expandedMap.join(''));


const compactMap = (map: (number|'.')[]) => {
    let spaceNeeded: number = map.reduce((prev: number, curr): number => {
        if (curr === '.') {
            return prev
        }
        return prev + 1
    }, 0) as number
    console.log(`spaceNeed: ${spaceNeeded}`);
    
    for (let index = map.length - 1; index >= spaceNeeded; index--) {
        const element = map[index];
        if (element === '.') {
            continue
        }

        const dotIndex = map.findIndex((needle) => needle === '.')
        // console.log(`swapping ${element} at ${index}, with '.' at ${dotIndex}`);

        map[dotIndex] = element
        map[index] = '.'
        // console.log(map.join(''));
    }
    return map
}

// const compactedMap = compactMap(expandedMap)
// console.log(compactedMap.join(''));

const calcChecksum = (map: (number|'.')[]) => {
    let sum = 0;
    for (let index = 0; index < map.length; index++) {
        const element = map[index];
        if (element === '.') {
            continue
        }
        sum += (index * element)
    }
    return sum
}

// const checksum = calcChecksum(compactedMap)
// console.log(`part 1 checksum ${checksum}`);


const compactedByBlockMap = (map: (number|'.')[]) => {
    for (let index = map.length - 1; index >= 0; index--) {
        const element = map[index];
        if (element === '.') {
            continue
        }
        const indexStartFile = map.findIndex(id => id === element)
        const fileOffset = index - indexStartFile
        console.log(`filelength: ${fileOffset + 1} of ${element}`);

        const regex = new RegExp(`[.]{${fileOffset + 1}}`)
        const freeSpaceIndex = map.join('').search(regex)
        if (freeSpaceIndex === -1 || freeSpaceIndex >= index) {
            index -= fileOffset
            continue
        }
        console.log(`free space [${regex}] at index ${freeSpaceIndex}`);

        for (let i = freeSpaceIndex; i <= (freeSpaceIndex + fileOffset); i++) {
            map[i] = element            
        }
        for (let i = indexStartFile; i <= index; i++) {
            map[i] = '.'
        }
        console.log(map.join(''));
        
        
        index -= fileOffset
    }
    return map
}

const compactedByBlock = compactedByBlockMap(expandedMap)
console.log(compactedByBlock.join(''));
const checksum2 = calcChecksum(compactedByBlock)
console.log(checksum2);

