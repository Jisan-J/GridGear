
const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const createBooking = async (bookingData: object) => {
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Booking failed");
  }

  console.log(data);
  return data;
};



export const getCustomerBookings = async (email: string) => {
    const res = await fetch(
        `${BASE_URL}/customer-bookings?email=${encodeURIComponent(email)}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch customer bookings");
    }

    return res.json();
};