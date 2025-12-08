const reorderArray = (arr: string[], findArr: string[] | undefined, sort: boolean, invertPos: boolean) : string[] => {
    const findArrSet = new Set(findArr);
    const seen = new Set<string>();
    let front: string[] = [];
    let rest: string[] = [];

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
    
    if (sort) {
        front = front.sort();
        rest = rest.sort();
    }

    if (!invertPos){
        return [...rest, ... front];
    }

    return [...front, ... rest];
}

export default reorderArray;
