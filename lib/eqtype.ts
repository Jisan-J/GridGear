export type EquipmentDataType = {
  _id: string;
  name: string;
  description: string;
  category: string;
  rentalPrice: number;
  rentalType: "Hourly" | "Daily" | "Weekly" | "Monthly";
  location: string;
  availableQuantity: number;
  image: string;
  owner: {
    name: string;
    email: string;
    phone: string;
    image: string;
  };
  termsAndConditions: string;
  status:string;
};