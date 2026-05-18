export const generateRandomData = (count = 10) => {
  const cities = [
    "London",
    "Tokyo",
    "New York",
    "Paris",
    "Mumbai",
    "Berlin",
    "Sydney",
  ];
  const conditions = ["Sunny", "Cloudy", "Rainy", "Stormy"];

  return Array.from({ length: count }).map((_, index) => ({
    id: index,
    city: cities[Math.floor(Math.random() * cities.length)],
    temp: Math.floor(Math.random() * 35) + 5, // Random temp between 5 and 40
    condition: conditions[Math.floor(Math.random() * conditions.length)],
    time: `${Math.floor(Math.random() * 12) + 1}:00 PM`,
  }));
};
