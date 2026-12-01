const createGreeting = (firstName, lastName, timeOfDay) =>
    {
        return(`Good ${timeOfDay}, ${firstName} ${lastName}`);
    }

console.log(createGreeting("Ava", "Stone", "morning"));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));
