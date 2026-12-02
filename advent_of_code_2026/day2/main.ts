import { readFile } from 'node:fs/promises';

async function getInput(): Promise<string[]> {
    try {
        const filePath = new URL('./input', import.meta.url);
        const contents = await readFile(filePath, { encoding: 'utf8' });
        return contents.split('\n')[0].split('')
    } catch (err) {
        console.error(err.message);
        return []
    }
}

const input = await getInput();

function solvePart1(input: string[]) {
    input.unshift('r')

    let total = 0;
    for (let index = 1; index < input.length; index++) {
        const from = input[index - 1];
        const to = input[index];
        total += getDistance(from, to)
    }
    return total
}

function solvePart2(input: string[]) {
    const waypointCount = mapWaypointCount(input)
    let from = 'r'
    let total = 0
    while (waypointCount.size > 0) {
        let maxDistance = 0;
        let bestWaypoint;
        waypointCount.keys().forEach(waypoint => {
            let waypointDistance = getDistance(from, waypoint)
            if (waypointDistance > maxDistance) {
                maxDistance = waypointDistance
                bestWaypoint = waypoint
            }
        })
        console.log(`best waypoint ${bestWaypoint} with distance ${maxDistance}`);
        
        total += maxDistance
        from = bestWaypoint
        if (waypointCount.get(bestWaypoint) <= 1) {
            waypointCount.delete(bestWaypoint)
        } else {
            const newWaypointCount = waypointCount.get(bestWaypoint) - 1
            waypointCount.set(bestWaypoint, newWaypointCount)
        }
    }
    return total
}

function mapWaypointCount(input: string[]): Map<string, number> {
    const waypointCount = new Map();
    for (const waypoint of input) {
        const newCount = (waypointCount.get(waypoint) ?? 0) + 1
        waypointCount.set(waypoint, newCount);
    }
    return waypointCount
}

function getDistance(from: string, to: string) {
    const pattern = 'roygbvroygbv'
    const start = pattern.indexOf(from)
    let distance = pattern.indexOf(to, start) - start
    if (distance === 0) {
        distance = 6;
    }
    return distance
}

console.log(solvePart2(input));
