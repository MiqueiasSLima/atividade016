import { Destino } from "@/types/types";
import styles from './Card.module.css';

type Props = {
    destino: Destino
}

const Card = ({destino} : Props) => {
    const {id, title, imagem, description} = destino;
    return(
        <div className={styles.card} key={id}>
            <img className={styles.card__poster} src={imagem} alt={`Imagem do destino ${title}`} width={400} height={300}/>
            <div className={styles.card__info}>
                <h3 className={styles.card__title}>{title}</h3>
                <p className={styles.card__description}>{description}</p>
            </div>
        </div>
    )
}

export default Card;