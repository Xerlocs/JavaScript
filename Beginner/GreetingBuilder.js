function formatName(firstName, lastName){
    return `${firstName} ${lastName}`
}

function getGreeting(timeOfDay){
    return timeOfDay.toLowerCase()
}

function createGreeting(firstName, lastName, timeOfDay){
    const fullName = formatName(firstName, lastName);
    const time = getGreeting(timeOfDay)

    return `Good ${time}, ${fullName}`
}

console.log(createGreeting("Diego", "Valderrama", "Morning"));
console.log(createGreeting("Lisbeth", "Gonzalez", "evening"));
console.log(createGreeting("Mat", "Pat", "afternoon"));