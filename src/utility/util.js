export function checkBoardEdges(singleCoord) {

    if (singleCoord > 9 || singleCoord < 0) {
        return false;
    } 
    return true;
}



export function convertoCoordArray(singleCoord) {

    if (singleCoord >= 100) return;
    
    let value = singleCoord;

    if(value <= 9) {

        value = [0, value];

    } else {

        value = value.toString().split("");
        [value[0], value[1]] = [Number(value[0]), Number(value[1])];
    }

    return value;
}
