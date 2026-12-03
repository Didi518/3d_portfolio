import { GTD_URL } from '../constants'

const CTA = () => {
  return (
    <section className="cta">
      <p className="cta-text">
        Découvrez mon portfolio actuel
        <br className="sm:block hidden" />
        Grand Theft Developer
      </p>
      <a href={GTD_URL} className="btn">
        Découvrir
      </a>
    </section>
  )
}

export default CTA
