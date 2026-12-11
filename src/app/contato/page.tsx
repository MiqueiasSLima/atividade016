import Title from "@/app/components/Title/index";
import styles from './Contato.module.css';

export default function Contato() {
  return (
     <>
      <Title title="Contato" />
      <section className={styles.main__item}>
        <h3>Entre em contato conosco e nos conte sobre seu planos de viagem que iremos lhe atender!</h3>

        <form className={styles.main__formulario}>
            <label>Nome</label>
            <br/>
            <input className={styles.main__input} type="text" id="nome" name="nome" placeholder="Digite seu nome" required/>
            <br/>
            <br/>
            <label>Email</label>
            <br/>
            <input className={styles.main__input} type="email" id="email" name="email" placeholder="Digite seu email" required/>
            <br/>
            <br/>
            <label>Número de celular</label>
            <br/>
            <input className={styles.main__input} type="number" id="numero" name="numero" placeholder="Digite seu número" required/>
            <br/>
            <br/>
            <label>Conte-nos sobre o que você precisa</label>
            <br/>
            <textarea className={styles.main__input}></textarea>
            <br/>
            <br/>
            <button className={styles.formulario_botao}>Enviar</button>
        </form>

      </section>

     </>
  );
}
