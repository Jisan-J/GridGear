
"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";

import { categories } from "@/data/market";
import { FiSearch } from "react-icons/fi";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type CatalogParams = {
    search?: string;
    category?: string;
    rentalType?: string;
    price?: string;
    availability?: string;
    sort?: string;
};

export function Catalog({ params }: { params: CatalogParams }) {

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(params.search ?? "");

    // Update URL Search Params
    const updateFilter = (key: string, value: string) => {

        const query = new URLSearchParams(searchParams.toString());

        if (value && value !== "all") {
            query.set(key, value);
        } else {
            query.delete(key);
        }

        const queryString = query.toString();

        router.push(
            queryString ? `${pathname}?${queryString}` : pathname
        );
    };

    // Search Handler
    const handleSearch = () => {
        updateFilter("search", search.trim());
    };

    // Reset All Filters
    const resetFilters = () => {
        setSearch("");
        router.push(pathname);
    };

    return (
        <aside className="catalog-sidebar">

            {/* Heading */}
            <div className="section-heading">
                <div>

                    <p className="eyebrow">
                        <i />
                        THE MARKETPLACE
                    </p>

                    <h1 className="screen-title">
                        All equipment
                    </h1>

                    <p className="muted mt-2">
                        Find professional gear for your next project.
                    </p>

                </div>
            </div>


            {/* Filters */}
            <Card className="glass filters catalog-filter-card">

                {/* Search */}
                <label className="search-field">

                    <FiSearch
                        size={19}
                        className="shrink-0"
                        aria-hidden="true"
                    />

                    <Input
                        type="search"
                        aria-label="Search equipment or location"
                        placeholder="Search equipment, category"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSearch();
                            }
                        }}
                    />

                </label>


                {/* Category */}
                <label className="field">

                    Category

                    <select
                        value={params.category || "all"}
                        onChange={(e) =>
                            updateFilter("category", e.target.value)
                        }
                    >

                        <option value="all">
                            All categories
                        </option>

                        {categories.map(([category]) => (

                            <option
                                key={category}
                                value={category}
                            >
                                {category}
                            </option>

                        ))}

                    </select>

                </label>


                {/* Rental Type */}
                <label className="field">

                    Rental type

                    <select
                        value={params.rentalType || "all"}
                        onChange={(e) =>
                            updateFilter("rentalType", e.target.value)
                        }
                    >

                        <option value="all">
                            Any period
                        </option>

                        <option value="Daily">
                            Daily
                        </option>

                        <option value="Weekly">
                            Weekly
                        </option>

                        <option value="Monthly">
                            Monthly
                        </option>

                    </select>

                </label>


                {/* Price Range */}
                <label className="field">

                    Price range

                    <select
                        value={params.price || "all"}
                        onChange={(e) =>
                            updateFilter("price", e.target.value)
                        }
                    >

                        <option value="all">
                            Any price
                        </option>

                        <option value="0-5k">
                            0 - 5K
                        </option>

                        <option value="5k-10k">
                            5K - 10K
                        </option>

                        <option value="10k-20k">
                            10K - 20K
                        </option>

                        <option value="20k+">
                            20K+
                        </option>

                    </select>

                </label>


                {/* Availability */}
                <label className="field">

                    Availability

                    <select
                        value={params.availability || "all"}
                        onChange={(e) =>
                            updateFilter("availability", e.target.value)
                        }
                    >

                        <option value="all">
                            Any availability
                        </option>

                        <option value="available">
                            Available
                        </option>

                        <option value="unavailable">
                            Unavailable
                        </option>

                    </select>

                </label>

            </Card>


            {/* Catalog Bottom Bar */}
            <div className="catalog-bar">

                <p className="muted">
                    Explore equipment listings
                </p>

                <div className="flex flex-wrap gap-2">

                    {/* Reset */}
                    <button
                        type="button"
                        className="btn secondary"
                        onClick={resetFilters}
                    >
                        Reset filters
                    </button>


                    {/* Sorting */}
                    <select
                        aria-label="Sort equipment"
                        value={params.sort || "all"}
                        onChange={(e) =>
                            updateFilter("sort", e.target.value)
                        }
                    >

                        <option value="all">
                            Featured
                        </option>

                        <option value="low-to-high">
                            Price: low to high
                        </option>

                        <option value="high-to-low">
                            Price: high to low
                        </option>

                        <option value="recent">
                            Recently added
                        </option>

                    </select>

                </div>

            </div>

        </aside>
    );
}
