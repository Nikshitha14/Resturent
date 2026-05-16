
import { useParams } from 'react-router-dom';
import styles from '../menucard/MenuCard.module.scss';
import useResturentSingleCard from '../../../hooks/useResturentSingleCard';
import CardList from './CardList';

const MenuCard = () => {
    const { id: resId } = useParams();
    const  cardDetails = useResturentSingleCard(resId);
    console.log(cardDetails, 'cardDetails');
    
    return (
        <div className={styles.wrapper}>
            <h2>{cardDetails?.name}</h2>
            <CardList cardDetails={cardDetails} />
            
            {/* <img src={cardDetails?.image} height={150} width={200} className={styles.foodImg} />
            <p>{cardDetails?.name}</p>
            <p>{cardDetails?.cuisines?.join(', ')}</p>
            <p>⭐ {cardDetails?.avgRating}</p> */}
        </div>
    )
}

export default MenuCard;
