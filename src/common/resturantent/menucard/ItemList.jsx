
const ItemList = ({ cardDetails }) => {
    console.log(cardDetails, 'cardDetails in item list');
    return (
        <div >
            {cardDetails?.menu?.map((menuItems) => {
                return menuItems?.items?.map((item) => {
                    return (
                        <div key={item.id}>
                            <p>{item.name}</p>
                            <p>₹{item.price}</p>
                            <img src={item.image} alt={item.name} width="100" />
                        </div>
                    )
                })
            })}
        </div>
    );
};

export default ItemList;