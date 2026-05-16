import React, { useState } from 'react';
import ItemList from './ItemList';
import styles from '../menucard/MenuCard.module.scss';

const CardList = ({ cardDetails }) => {
    const [isOpen, setIsOpen] = useState([]);

    const handleToggle = (index) => {
        setIsOpen(prev => {
            const newOpen = [...prev];
            newOpen[index] = !newOpen[index];
            return newOpen;
        }); 
    }

    return (
        <div className={styles.cardWrapper}>
            <div className={styles.cardHeader} >
                {
                    cardDetails?.menu?.map((category, index) => {
                        return (
                            <div key={category.title} >
                                <div  className={styles.categorytitle} onClick={() => handleToggle(index)}>
                                    <h2>{category.title}</h2>
                                    <p>{isOpen[index] ? '🔼' : '🔽'}</p>
                                </div>
                                {isOpen[index] && <ItemList cardDetails={cardDetails}  />}
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default CardList;