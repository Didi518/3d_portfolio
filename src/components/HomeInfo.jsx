import { Link } from 'react-router-dom'

import { arrow } from '../assets/icons'

const InfoBox = ({ btnText, link, text }) => (
  <div className="info-box">
    <p className="font-medium sm:text-xl text-center">{text}</p>
    <Link to={link} className="neo-brutalism-white neo-btn">
      {btnText}
      <img src={arrow} alt="" className="w-4 h-4 object-contain" />
    </Link>
  </div>
)

const renderContent = {
  1: (
    <h1 className="sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5">
      Félicitations ! Vous avez découvert une{' '}
      <span className="font-semibold">mission secrète</span> !
      <br />
      Bienvenue sur mon portfolio 3D de 2023.
    </h1>
  ),
  2: (
    <InfoBox
      text="Découvrez mon parcours à cette époque."
      link="/presentation"
      btnText="Mon parcours"
    />
  ),
  3: (
    <InfoBox
      text="Retrouvez mes premières réalisations."
      link="/projets"
      btnText="Mes projets"
    />
  ),
  4: (
    <InfoBox
      text="Prêt à retourner à Vice City ?"
      link="/contact"
      btnText="Retour vers GTD"
    />
  ),
}
const HomeInfo = ({ currentStage }) => {
  return renderContent[currentStage] || null
}

export default HomeInfo
