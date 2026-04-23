import style from "./sub-header.module.css"
import Link from "next/link"
const SubHeader = () => {
    return(
    <>
        <section className={style.subHeader}>
            <div className = {`${style.subHeaderContainer} layout_guide`}>
                <img src="../imgs/Logo_footer.svg" alt="logo Vh Burger" />
            <Link href="/home#cardapio" className={style.link}>Voltar</Link>
            </div>
        </section>
    </>
    )
}
export default SubHeader