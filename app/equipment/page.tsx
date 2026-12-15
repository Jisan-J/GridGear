
import { Catalog } from "@/components/catalog";
import EquipmentCard from "@/components/equipment-card";
import { getEquipments } from "@/lib/api/equipments";
import { EquipmentDataType } from "@/lib/eqtype";

import React from "react";
type SearchParams = {
    search?: string;
    category?: string;
    rentalType?: string;
    price?: string;
    availability?: string;
    sort?: string;
};
const Allequipment = async ({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) => {

    const params = await searchParams;
    console.log(params);
    const urlsearch = new URLSearchParams(params as Record<string, string>);
    const query = urlsearch.toString();
    console.log(query);
    

    const rentals: EquipmentDataType[] = await getEquipments(query);

    return (
        <div className="equipment-page">
            <main className="equipment-layout shell">
                <Catalog params={params} />

                <section className="equipment-results">
                    <div className="section-heading equipment-results-heading">
                        <div>
                            <p className="eyebrow">
                                <i />
                                EXPLORE OUR COLLECTION
                            </p>

                            <h1 className="screen-title">All equipment</h1>

                            <p className="muted mt-2">
                                Find the right equipment for your next project.
                            </p>
                        </div>

                        <p className="muted equipment-count">
                            <span>{rentals.length}</span> Equipment Found
                        </p>
                    </div>

                    {rentals.length > 0 ? (
                        <div className="equipment-card-grid">
                            {rentals.map((equipment: EquipmentDataType) => (
                                <EquipmentCard
                                    key={equipment._id}
                                    equipment={equipment}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="equipment-empty-state">
                            <h2>No Equipment Found</h2>
                            <p>
                                There are currently no equipment available.
                                Please check back later.
                            </p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

export default Allequipment;
