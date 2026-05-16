import { useState, useEffect } from 'react';
const useResturentCard = () => {
        const [listData, setListData] = useState([]);
        const [searchText, setSearchText] = useState('');
        const [listSearchData, setListSearchData] = useState([]);
    
        useEffect(() => {
            featchData();
        }, []);
    
        const featchData = async () => {
            const data = await fetch('http://localhost:3001/restaurants');
            const json = await data.json();
            const restaurants = json;
            setListData(restaurants);
            setListSearchData(restaurants);
        };

    return { listData, setListData, searchText, setSearchText, listSearchData };
}

export default useResturentCard;