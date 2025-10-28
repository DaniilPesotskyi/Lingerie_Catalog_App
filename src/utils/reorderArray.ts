const reorderArray = (arr: string[], findArr: string[], sort: boolean) : string[] => {
    const findArrSet = new Set(findArr);
    const seen = new Set<string>();
    const front: string[] = [];
    const rest: string[] = [];

    for (let element of arr) {
        element = element.trim()
    if (findArrSet.has(element)) {
        if (!seen.has(element)) {
        front.push(element);
        seen.add(element);
        }
    } else {
        rest.push(element);
    }
    }

    if (sort){
    return  [...front.sort(), ...rest.sort()];
    }

    return [...front, ... rest];
}
export default reorderArray;