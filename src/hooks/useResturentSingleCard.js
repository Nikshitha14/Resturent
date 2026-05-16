import { useState, useEffect } from "react";

const useResturentSingleCard = (resId) =>{
    const [cardDetails, setCardDetails] = useState([]);

    useEffect(() => {
        fetchMenuCard();
    }, []);

    const fetchMenuCard = async () =>{
        const data = await fetch(`http://localhost:3001/restaurants/${resId}`);
        const json =await data.json();
        setCardDetails(json);
    }
    return cardDetails;
}

export default useResturentSingleCard;