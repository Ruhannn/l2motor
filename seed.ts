import { MongoClient } from "mongodb";
import { Car } from "./@types/car";

const client = new MongoClient(process.env.DATABASE_URI!);

const cars: Omit<Car, "_id">[] = [
  {
    name: "2025 Toyota Camry LE",
    year: 2025,
    bodyType: "Sedan",
    fuelType: "Hybrid",
    price: 28400,
    description:
      "The US-market 2025 Camry LE is a front-wheel-drive midsize sedan with Toyota's 2.5-liter hybrid system and 225 net combined horsepower.",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/2025_Toyota_Camry_LE%2C_front_left.jpg/1280px-2025_Toyota_Camry_LE%2C_front_left.jpg",
  },
  {
    name: "2025 Honda Civic Sedan Sport Touring Hybrid",
    year: 2025,
    bodyType: "Sedan",
    fuelType: "Hybrid",
    price: 31950,
    description:
      "The Sport Touring Hybrid is the top hybrid trim of the 2025 US-market Civic Sedan, with a 200-horsepower two-motor hybrid powertrain.",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/2025_Honda_Civic_Hybrid_Sport_Touring_%28facelift%29%2C_front_4.18.25.jpg/1280px-2025_Honda_Civic_Hybrid_Sport_Touring_%28facelift%29%2C_front_4.18.25.jpg",
  },
  {
    name: "2025 Toyota RAV4 Hybrid XLE",
    year: 2025,
    bodyType: "SUV",
    fuelType: "Hybrid",
    price: 33410,
    description:
      "The 2025 RAV4 Hybrid XLE is a five-seat compact SUV with standard all-wheel drive and Toyota's 219-horsepower hybrid system.",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/2025_Toyota_RAV4_XLE_Hybrid%2C_rear_left%2C_07-24-2026_%28cropped%29.jpg/1280px-2025_Toyota_RAV4_XLE_Hybrid%2C_rear_left%2C_07-24-2026_%28cropped%29.jpg",
  },
  {
    name: "2025 Honda CR-V Sport Hybrid",
    year: 2025,
    bodyType: "SUV",
    fuelType: "Hybrid",
    price: 34650,
    description:
      "The front-wheel-drive 2025 CR-V Sport Hybrid pairs a 2.0-liter two-motor hybrid system with a five-seat compact SUV body.",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/25_Honda_CR-V_Hybrid_Sport.jpg/1280px-25_Honda_CR-V_Hybrid_Sport.jpg",
  },
  {
    name: "2025 Toyota Prius LE",
    year: 2025,
    bodyType: "Hatchback",
    fuelType: "Hybrid",
    price: 28350,
    description:
      "The front-wheel-drive 2025 Prius LE is a five-seat hybrid hatchback with 194 net combined horsepower and an EPA-estimated 57 MPG combined.",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/2025_Toyota_Prius_LE%2C_front_right%2C_09-06-2025.jpg/1280px-2025_Toyota_Prius_LE%2C_front_right%2C_09-06-2025.jpg",
  },
  {
    name: "2025 Honda Accord LX",
    year: 2025,
    bodyType: "Sedan",
    fuelType: "Petrol",
    price: 28295,
    description:
      "The US-market 2025 Accord LX is a front-wheel-drive midsize sedan powered by a 1.5-liter turbocharged gasoline engine and CVT.",
    imageUrl:
      "https://di-uploads-pod21.dealerinspire.com/hendrickhondacharleston/uploads/2024/10/mlp-img-top-2025-accord.png",
  },
  {
    name: "2025 Hyundai IONIQ 5 N",
    year: 2025,
    bodyType: "SUV",
    fuelType: "Electric",
    price: 66200,
    description:
      "The 2025 IONIQ 5 N is Hyundai's all-wheel-drive electric performance SUV, with 601 horsepower normally and up to 641 horsepower with N Grin Boost.",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/2025_Hyundai_Ioniq_5_N%2C_front_NYIAS_2025.jpg/1280px-2025_Hyundai_Ioniq_5_N%2C_front_NYIAS_2025.jpg",
  },
];

async function seed() {
  try {
    await client.connect();
    const database = client.db("carApp");
    await database.collection("cars").deleteMany({});
    await database.collection("cars").insertMany(cars);
    await database.collection("favorites").deleteMany({});
    console.log("Seeded cars and cleared favorites");
  } finally {
    await client.close();
  }
}

seed().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
