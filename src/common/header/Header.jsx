import { Link } from 'react-router-dom';
import styles from './Header.module.scss';
import useOnlineStatus from '../../hooks/useOnlineStatus';
import { useContext } from 'react';
import userContext from '../../hooks/useContext';

const Header = () => {
const online = useOnlineStatus();
  const { loggedInUser } = useContext(userContext);
console.log("hello");

    return (
        <div className={styles.wrapper}>
            <h1>Fork&Flow</h1>
            <nav>
                <ul className={styles.ulcontainer}>
                    <li>{online ? 'Online🟢' : 'Offline🔴'}</li>
                    <li><Link to="/">Home</Link></li>
                    <li> <Link to="../about"> About</Link></li>
                    <li><Link to="../contact">Contact</Link></li>
                    <li>{loggedInUser}</li>
                </ul>
            </nav>
        </div>
    )
}

export default Header;