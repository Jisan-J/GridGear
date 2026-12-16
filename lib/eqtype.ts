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

export type BookingDataType = {
    _id: string;
    equipmentId: string;
    equipmentName: string;
    equipmentImage: string;
    rentalPrice: number;
    rentalType: string;
    customer: {
        name: string;
        email: string;
    };
    owner: {
        name: string;
        email: string;
        phone: string;
        image: string;
    };
    quantity: number;
    startDate: string;
    endDate: string;
    phone: string;
    deliveryAddress: string;
    specialInstructions: string;
    totalPrice: number;
    payment: {
        status: string;
        transactionId: string | null;
    };
    createdAt: string;
};