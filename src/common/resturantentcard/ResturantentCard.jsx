import styles from './ResturantentCard.module.scss';

const ResturantentCard = ({ restaurant }) => {
    const { name, image, cuisines, costForTwo, avgRating, } = restaurant;
    return (

        <div className={styles.container}>
            <img
                className={styles.foodImg}
                src={image}
                alt="restaurant"
            />
            <div className={styles.content}>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.cuisines}>{cuisines.join(', ')}</p>
                <div className={styles.meta}>
                    <span className={styles.rating}>⭐ {avgRating}</span>
                    <span className={styles.cost}>{costForTwo}</span>
                </div>
            </div>
        </div>
    )
}

export const WithRestaurantentCard = (ResturantentCard) => {
    return (props) => {
        return (
            <div className={styles.labelContiner}>
                <label className={styles.promotedlabel}>Promoted</label>
                <ResturantentCard {...props} />
            </div>
        )
    }

}

export default ResturantentCard;



