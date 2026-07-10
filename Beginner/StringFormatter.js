function cleanText(text){ // Remove spaces from start and end of string
    return text.replace(/\s/g, '');
    // return text.trim();
}

function capitalize(text){
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

    // const cleaned = cleanText(text).toLowerCase();
    // return cleaned[0].toUpperCase + cleaned.slice(1);
}

function formatDisplayName(firstName, lastName){
    const first = cleanText(firstName);
    const last = cleanText(lastName);
    const firstCap = capitalize(first);
    const lastCap = capitalize(last)

    return `${firstCap} ${lastCap}`;
}

console.log(formatDisplayName('  ava', 'STONE  '));
console.log(formatDisplayName('nOAh', '  kim'));
console.log(formatDisplayName('  mINA  ', 'pATEL'));