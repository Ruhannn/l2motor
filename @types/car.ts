export type Car = {
  _id: string;
  name: string;
  year: number;
  bodyType: string;
  fuelType: string;
  price: number;
  description: string;
  imageUrl: string;
};

export type CarSummary = Pick<Car, "_id" | "name" | "price" | "imageUrl">;
