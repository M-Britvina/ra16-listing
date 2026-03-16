import type { ListingItemProps } from "../domain/ListingItemTypes";
import "./ListingItem.css";

export function ListingItem(props: ListingItemProps) {
    const { MainImage, title, currency_code, price, quantity } = props;

    return (
        <div className="product-card">
            <img src={MainImage?.url_570xN} alt={title} className="product-image" />
            <div className="product-info">
                <h3 className="product-title">{formatTitle(title)}</h3>
                <div className="price-container">
                    <div className="product-price">{formatPrice(price, currency_code)}</div>
                    <span className={`stock-badge ${getLevel(quantity)}`}>{quantity} left</span>
                </div>
            </div>
        </div>
    )
}

function formatTitle(title?: string): string {
    if (!title) {
        return "";
    }
    
    return title.length <= 50 ? title : title.substring(0, 50).trim() + "…";
}

function formatPrice(price?: string, currency_code?: string): string {
    if (!price || !currency_code) {
        return "";
    }

    if (currency_code === "USD") {
         return `$${price}`;
    }
    if (currency_code === "EUR") {
         return `€${price}`;
    }
    if (currency_code === "GBP") {
         return `£${price}`;
    }
    
    return `${currency_code} ${price}`;
  }

function getLevel (quantity?: number): string {
    if (!quantity) { 
        return "";
    }
    if (quantity <= 10) {
        return "stock-low";
    } 
    if (quantity <= 20) {
        return "stock-medium";
    }
    return "stock-high";
};
