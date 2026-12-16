import "./About.css"
import girl from '../../assets/girl.svg';

const About = () => {
    return (
        <section className="about" id="about">

            <div className="about__content">
            <h2 className="about__title">Acerca de mi</h2>
            <p className="about__paragraph">Soy desarrollador</p>
            <p className="about__paragraph">Aprendizaje continuo</p>
            <a href="#" className="btn btn__light">ver mi GitHub</a>

        </div>

            <figure className="about__figure">
                <img src={girl} alt="developer" className="about__picture"/>
            </figure>

        </section>
    );
};

export default About;
