import SubHeader from "@/components/sub-header/sub-header";
import Footer from "@/components/footer/footer";
import style from "./detalhesproduto.module.css";

const DetalheProduto = () => {
    return (
        <>
            <SubHeader />
            <main id={style.main}>
                <div id={style.container} className="layout_guide">
                    <h1>
                        Detalhes X-Bacon
                    </h1>
                    <img src="../imgs/HamburguerAlcatraComBacon.png" alt="foto de hamburguer" />
                    <h2>Descrição</h2>
                    <p>Um pão brioche macio segura a fera: duas (ou três) carnes altas e suculentas,
                        queijo cheddar derretido escorrendo pelas laterais, bacon crocante, cebola caramelizada no ponto adocicado, alface fresca,
                        tomate e um molho especial intenso que amarra tudo. Para completar o ataque,
                        uma camada extra de onion rings ou molho defumado que transforma cada mordida numa explosão.
                    </p>

                </div>
            </main>
            <Footer />
        </>
    )
}
export default DetalheProduto;