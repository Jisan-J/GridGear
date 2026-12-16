import { headers } from "next/headers";
import { auth } from "../auth";



const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const getAllEquipments = async () => {
    const res = await fetch(`${BASE_URL}/all-equipments`);
    return res.json();
}  
export const getEquipments = async (query='') => {
    const res = await fetch(`${BASE_URL}/equipments?${query}`);
    return res.json();
}

export const getSingleEquipment = async (id: string) => {
    const res = await fetch(
        `${BASE_URL}/equipments/${id}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch equipment");
    }

    return res.json();
};
/* 
export const getSingleEquipment = async (id: string) => {
    const res = await fetch(
        `${BASE_URL}/equipments/${id}`
    );

    return res.json();
}; */


export const getHomePageEquipment = async () => {
    const res = await fetch(`${BASE_URL}/home-equipments`);
    return res.json();
}
export const getOwner = async () => {
    const res = await fetch(`${BASE_URL}/owner`);
    return res.json();
}
export const getUsers = async () => {
    const res = await fetch(`${BASE_URL}/users`);
    return res.json();
}


export const getOwnerEquipments = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const email = session?.user.email;

    const res = await fetch(
        `${BASE_URL}/owner-equipments?email=${email}`,
        { cache: "no-store" }
    );

    return res.json();
};

export const getPendingEquipments = async () => {
  const res = await fetch(
    `${BASE_URL}/equipments/pending`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch pending equipments");
  }

  return res.json();
};

