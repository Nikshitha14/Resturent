import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useResturentCard from '../../hooks/useResturentCard';
import ResturantentCard, { WithRestaurantentCard } from '../resturantentcard/ResturantentCard';
import styles from './Resturantent.module.scss';

const Resturantent = () => {
    const { listData, searchText, setListData, setSearchText, listSearchData } = useResturentCard();
    console.log(listData, 'listData');

    const ResturentPromotedCard = WithRestaurantentCard(ResturantentCard);

    return (
        <div className={styles.page}>
            <div className={styles.heading}>
                <h1>Restaurants in Mangalore</h1>
                <div className={styles.container}>
                    <button
                        className={styles.button}
                        onClick={() => {
                            const filtered = listSearchData.filter(
                                (res) => res?.info?.avgRating >= 4.5
                            );
                            setListData(filtered);
                        }} >
                        Top Rated Restaurant ⭐
                    </button>
                    <input
                        type="text"
                        placeholder="Search Restaurants..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                    <button
                        onClick={() => {
                            const filtered = listSearchData.filter((res) => res?.name.toLowerCase().includes(searchText.toLowerCase()));
                            setListData(filtered);
                        }} >
                        Search
                    </button>
                </div>
            </div>

            <div className={styles.wrapper} >
                {listData.map((item) => (
                    <Link to={`/resturantent/${item?.id}`} key={item?.id}>
                        {item?.promoted ? <ResturentPromotedCard restaurant={item} /> :
                            <ResturantentCard restaurant={item} />}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Resturantent;