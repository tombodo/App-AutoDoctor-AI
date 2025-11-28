export const CAR_MAKES = [
  "Acura", "Alfa Romeo", "Audi", "BMW", "Bugatti", "Buick", "Cadillac", "Chevrolet", "Chrysler", 
  "Citroën", "Dacia", "Dodge", "Ferrari", "Fiat", "Ford", "GMC", "Honda", "Hyundai", "Infiniti", 
  "Jaguar", "Jeep", "Kia", "Lamborghini", "Land Rover", "Lexus", "Lincoln", "Maserati", "Mazda", 
  "McLaren", "Mercedes-Benz", "Mini", "Mitsubishi", "Nissan", "Opel", "Peugeot", "Porsche", "Ram", 
  "Renault", "Rolls-Royce", "Saab", "Seat", "Skoda", "Subaru", "Suzuki", "Tesla", "Toyota", 
  "Volkswagen", "Volvo"
];

export const CAR_YEARS = Array.from({ length: 36 }, (_, i) => (2025 - i).toString());

// Common models for a few popular brands to populate suggestions, 
// though the app allows free text for models to cover "all cars".
export const POPULAR_MODELS: Record<string, string[]> = {
  "Renault": ["Clio", "Megane", "Captur", "Twingo", "Scenic", "Austral", "Espace", "Arkana", "Zoe"],
  "Peugeot": ["208", "2008", "308", "3008", "508", "5008", "Rifter", "Partner"],
  "Citroën": ["C3", "C3 Aircross", "C4", "C5 Aircross", "Berlingo", "C1"],
  "Volkswagen": ["Golf", "Polo", "Tiguan", "Passat", "T-Roc", "ID.3", "ID.4"],
  "BMW": ["Série 1", "Série 3", "Série 5", "X1", "X3", "X5", "M3", "M4"],
  "Audi": ["A1", "A3", "A4", "A6", "Q3", "Q5", "Q7", "TT", "R8"],
  "Mercedes-Benz": ["Classe A", "Classe C", "Classe E", "GLA", "GLC", "GLE", "Classe S"],
  "Toyota": ["Yaris", "Corolla", "RAV4", "C-HR", "Land Cruiser", "Hilux", "Prius"],
  "Ford": ["Fiesta", "Focus", "Puma", "Kuga", "Mustang", "Ranger"],
};