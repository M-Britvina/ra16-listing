import "./App.css";
import { Listing } from "./components/Listing";
import data from "./data/etsy.json";

function App() {  
    const suggestions = data.filter(item => item.state === "active")
        .map(item => 
            ({
                listing_id: item.listing_id,
                url: item.url,
                MainImage: item.MainImage,
                title: item.title,
                currency_code: item.currency_code,
                price: item.price,
                quantity: item.quantity
            })
        );
    return (
        <>
            <Listing items={suggestions} />
        </>
    )
}

export default App
