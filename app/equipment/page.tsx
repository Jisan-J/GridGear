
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
        <div className="min-h-screen bg-[#09090B]">

            <Catalog params={params}/>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {/* Section Heading */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">

                    <div className="space-y-2">

                        <p className="text-sm font-semibold text-cyan-400 tracking-widest uppercase">
                            Explore Our Collection
                        </p>

                        <h2 className="text-2xl sm:text-3xl font-bold text-white">
                            All Equipment
                        </h2>

                        <p className="text-sm text-[#A1A1AA]">
                            Find the right equipment for your next project.
                        </p>

                    </div>

                    <p className="text-sm text-[#A1A1AA]">
                        <span className="text-white font-semibold">
                            {rentals.length}
                        </span>{" "}
                        Equipment Found
                    </p>

                </div>


                {/* Equipment Grid */}
                {rentals.length > 0 ? (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">

                        {rentals.map((equipment: EquipmentDataType) => (

                            <EquipmentCard
                                key={equipment._id}
                                equipment={equipment}
                            />

                        ))}

                    </div>

                ) : (

                    <div className="rounded-2xl border border-white/10 bg-[#1B1628]/80 py-20 text-center">

                        <h3 className="text-xl font-bold text-white mb-2">
                            No Equipment Found
                        </h3>

                        <p className="text-sm text-[#A1A1AA]">
                            There are currently no equipment available.
                            Please check back later.
                        </p>

                    </div>

                )}

            </section>

        </div>
    );
};

export default Allequipment;
