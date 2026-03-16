import type { ListingProps } from "../domain/ListingItemTypes";
import { ListingItem } from "./ListingItem";
import "./Listing.css";

export function Listing({ items = [] }: ListingProps) {
    return (
        <div className="product-grid">
        {items.map(item => (
            <ListingItem
                key={item.listing_id}
                {...item}
            />
        ))}
        </div>
    )
}