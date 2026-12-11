import Title from "@/app/components/Title/index"
import styles from './Inicio.module.css'

export default function Home() {
  return (
     <>
     <div className={styles.conteudo}>
        <Title title="Inicio"/>
        <div className={styles.conteudo__container}>
            <img className={styles.imagem} src="/imagem_world.jpg" alt="Imagem avião e aeroporto"/>
        </div>
        <p className={styles.paragrafo}>Viaje sem medo! Os objetivos serão construídos durante a jornada!</p>
        <p className={styles.paragrafo}>Mas se prepare antes de Viajar! A melhor maneira é descobrindo seu destino pelo Viajinx!</p>
        <p className={styles.paragrafo}>O Viajinx é o melhor site de Viagens do Brasil!</p>
     </div>
     </>
  );
}
