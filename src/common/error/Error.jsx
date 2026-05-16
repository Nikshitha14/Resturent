import { useRouteError } from "react-router-dom";
import styles from './Error.module.scss';

const Error = () =>{
    const err = useRouteError();
    console.log(err);
    return (
        <div className={styles.container}>
            <h1>{err.status}</h1>
            <p>Page {err.statusText}</p>
        </div>
    )
}

export default Error;