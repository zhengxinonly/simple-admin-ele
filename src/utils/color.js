function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return hash;
}

function intToRGB(i) {
    let c = (i & 0x00ffffff).toString(16).toUpperCase();

    return "00000".substring(0, 6 - c.length) + c;
}

export const stringToHexColor = str => {
    let hash = hashCode(str);
    return intToRGB(hash);
};
/**
 * hex 转 rgb
 * @param {string} str  色值，如：#409EFF
 * @returns rgb 数组 [64, 158, 255]
 */
const hexToRgb = str => {
    let hexs = null;
    let reg = /^\#?[0-9A-Fa-f]{6}$/;
    if (!reg.test(str)) return alert("色值不正确");
    str = str.replace("#", ""); // 去掉#
    hexs = str.match(/../g); // 切割成数组 409EFF => ['40','9E','FF']
    // 将切割的色值转换为 16 进制
    for (let i = 0; i < hexs.length; i++) hexs[i] = parseInt(hexs[i], 16);
    return hexs; // 返回rgb色值[64, 158, 255]
};
/**
 * 颜色减淡
 * @param {string} color  色值，如：#409EFF
 * @param {number} level 调整幅度，0~1 之间
 * @returns {string} 最终颜色减淡的rgb数组
 */
export const getLightColor = (color, level) => {
    let rgb = hexToRgb(color);
    let hexs = "";

    // 循环对色值进行调整
    for (let i = 0; i < 3; i++) {
        rgb[i] = Math.floor((255 - rgb[i]) * level + rgb[i]); // 始终保持在 0-255 之间
        hexs += rgb[i].toString(16);
    }
    return hexs; // [159, 206, 255]
};
