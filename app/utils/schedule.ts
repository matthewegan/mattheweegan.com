export const sessions = [
  {
    sport: "Soccer",
    name: "First Touch",
    age: 6,
    season: "Spring",
    day: "Mon",
    time: "4 pm",
  },
  {
    sport: "Soccer",
    name: "Ball Skills",
    age: 8,
    season: "Spring",
    day: "Wed",
    time: "5 pm",
  },
  {
    sport: "Soccer",
    name: "Small-Sided Games",
    age: 8,
    season: "Spring",
    day: "Sat",
    time: "9 am",
  },
  {
    sport: "Soccer",
    name: "Finishing",
    age: 8,
    season: "Fall",
    day: "Tue",
    time: "5 pm",
  },
  {
    sport: "Soccer",
    name: "Goalkeeper Skills",
    age: 10,
    season: "Fall",
    day: "Sat",
    time: "10 am",
  },
  {
    sport: "Hockey",
    name: "Learn to Skate",
    age: 5,
    season: "Winter",
    day: "Wed",
    time: "4 pm",
  },
  {
    sport: "Hockey",
    name: "Stick Skills",
    age: 8,
    season: "Winter",
    day: "Sat",
    time: "11 am",
  },
  {
    sport: "Hockey",
    name: "Power Skating",
    age: 10,
    season: "Summer",
    day: "Mon",
    time: "5 pm",
  },
];

export function matchSessions(filters: {
  sport?: string;
  age?: number;
  season?: string;
  query?: string;
  day?: string;
  sort?: string;
}) {
  const query = filters.query?.trim().toLowerCase();
  const rows = sessions.filter(
    (row) =>
      (!filters.sport || row.sport === filters.sport) &&
      (!filters.age || row.age === filters.age) &&
      (!filters.season || row.season === filters.season) &&
      (!filters.day || row.day === filters.day) &&
      (!query || `${row.sport} ${row.name}`.toLowerCase().includes(query)),
  );
  if (filters.sort === "name")
    rows.sort((a, b) => a.name.localeCompare(b.name));
  if (filters.sort === "age") rows.sort((a, b) => a.age - b.age);
  return rows;
}
