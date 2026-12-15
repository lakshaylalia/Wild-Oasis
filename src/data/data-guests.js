
const firstNames = [
  'Jonas', 'Jonathan', 'Emma', 'Mohammed', 'Maria',
  'Fatima', 'Ahmed', 'John', 'Marie', 'David',
  'Ramesh', 'Khadija', 'Gabriel', 'Li', 'Nina',
  'Carlos', 'Ibrahim', 'Sara', 'Taro', 'Abdul',
  'Julie', 'James', 'Sophia', 'Michael', 'Olivia',
  'William', 'Ava', 'Benjamin', 'Isabella', 'Lucas',
  'Mia', 'Henry', 'Charlotte', 'Alexander', 'Amelia',
  'Daniel', 'Harper', 'Matthew', 'Evelyn', 'Joseph',
  'Grace', 'Ryan', 'Chloe', 'Thomas', 'Noah',
  'Arjun', 'Priya', 'Rahul', 'Ananya', 'Fatimah'
];

const lastNames = [
  'Schmedtmann', 'Smith', 'Johansson', 'Mueller',
  'Anderson', 'Williams', 'Rodriguez', 'Ali',
  'Ahmed', 'Silva', 'Gomez', 'Hassan',
  'Doe', 'Patel', 'Dupont', 'Brown',
  'Tanaka', 'Rahman', 'Nguyen', 'Lee',
  'Hernandez', 'Chen', 'Martin', 'Taylor',
  'Wilson', 'Thomas', 'Garcia', 'Miller',
  'Davis', 'Jackson'
];

const countries = [
  { nationality: 'Portugal', code: 'pt' },
  { nationality: 'Great Britain', code: 'gb' },
  { nationality: 'Finland', code: 'fi' },
  { nationality: 'Germany', code: 'de' },
  { nationality: 'Bolivia', code: 'bo' },
  { nationality: 'United States', code: 'us' },
  { nationality: 'United Kingdom', code: 'gb' },
  { nationality: 'Egypt', code: 'eg' },
  { nationality: 'Spain', code: 'es' },
  { nationality: 'China', code: 'cn' },
  { nationality: 'Sudan', code: 'sd' },
  { nationality: 'Brazil', code: 'br' },
  { nationality: 'Mexico', code: 'mx' },
  { nationality: 'Pakistan', code: 'pk' },
  { nationality: 'Australia', code: 'au' },
  { nationality: 'France', code: 'fr' },
  { nationality: 'India', code: 'in' },
  { nationality: 'Kuwait', code: 'kw' },
  { nationality: 'South Africa', code: 'za' },
  { nationality: 'Japan', code: 'jp' },
  { nationality: 'Saudi Arabia', code: 'sa' },
  { nationality: 'Vietnam', code: 'vn' },
  { nationality: 'South Korea', code: 'kr' },
  { nationality: 'Colombia', code: 'co' },
  { nationality: 'Canada', code: 'ca' },
  { nationality: 'Argentina', code: 'ar' },
  { nationality: 'Nigeria', code: 'ng' },
  { nationality: 'Taiwan', code: 'tw' },
  { nationality: 'Italy', code: 'it' },
  { nationality: 'Netherlands', code: 'nl' }
];

export const guests = Array.from({ length: 200 }, (_, i) => {
  const firstName = firstNames[i % firstNames.length];
  const lastName = lastNames[Math.floor(i / firstNames.length)];
  const country = countries[i % countries.length];

  return {
    fullName: `${firstName} ${lastName}`,

    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i + 1}@example.com`,

    nationality: country.nationality,

    nationalID: String(1000000000 + i * 1234567).padStart(10, '0'),

    countryFlag: `https://flagcdn.com/${country.code}.svg`
  };
});
