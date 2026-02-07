
import styles from "./page.module.css";
export default function Home(){
    return (
  <div>
     <section className={styles.banner}>
          </section>
<h1 className={styles.h1}>
      Growth Partners
    </h1>
    <p className={styles.p}>
      Connect with top consultants hand-picked by
    </p>
     <p className={styles.p1}>  Elixir consulting and finance.</p>
     <>
     <button className={styles.btn}>Read more </button> 
     <button className={styles.btn1}>Contact us</button>
     </>
     <h3 className={styles.header}>
      Welcome to the Elixir
     </h3>
     <p className={styles.para}>
      Get expert consultancy and support with Elixir, an advisory firm 
      </p>  
      <p className={styles.break}>that stand by your side always.</p>
      <img src="/images/pie-chart.jpg" alt="Company Logo" className={styles.piechart} />
      <h5 className={styles.h5}>Business Consulting</h5>
      <div className={styles.paras}>
      <p className={styles.pa1}>Solution for every business </p>
       <p className={styles.pa2}> related problems, readily </p>
       <p className={styles.pa3}>and skillfully.</p>
       <div className={styles.Risk}>
         <img src="/images/bell.jpg" className={styles.bell} />
         <h5 className={styles.risk}>Risk Managment</h5>
        </div> 
       </div>
    </div>
     
    );
}
    