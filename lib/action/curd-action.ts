 
 
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
 
 
export const createEquipment = async (newEquipment: object) => {
  const response = await fetch(
    `${BASE_URL}/equipments`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newEquipment),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to post equipment");
  }

  return data;
};

// Approve Equipment
export const approveEquipment = async (id: string) => {
  const response = await fetch(
    `${BASE_URL}/equipments/approve/${id}`,
    {
      method: "PATCH",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to approve equipment");
  }

  return data;
};

// Reject Equipment
export const rejectEquipment = async (id: string) => {
  const response = await fetch(
    `${BASE_URL}/equipments/${id}`,
    {
      method: "DELETE",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to reject equipment");
  }

  return data;
};
export const Delete = async (id: string) => {
  const response = await fetch(
    `${BASE_URL}/equipments/${id}`,
    {
      method: "DELETE",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to Delete equipment");
  }

  return data;
};



export const updateEquipment = async (
    id: string,
    updatedData: object
) => {
    const response = await fetch(`${BASE_URL}/equipments/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to update equipment");
    }

    return data;
};