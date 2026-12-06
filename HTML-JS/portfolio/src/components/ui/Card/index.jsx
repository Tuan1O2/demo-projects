import PropTypes from "prop-types";
import { Link } from 'react-router-dom'
import { FlippingCard, FlippingCardBack, FlippingCardFront } from "react-ui-cards";

export default function Card({ show, showOtherSide, prj }) {
  return (
    <FlippingCard>
      <FlippingCardFront>
        <p className={`${show} p-1 text-lg font-bold bg-gradient-to-l from-[#5F0F40] to-[black]`}>{prj.name}</p>
        <img src={prj.image} alt="prj-img" className="w-full h-full bg-contain" />
      </FlippingCardFront>
      <FlippingCardBack>
        <div className={`${show} w-full h-full p-6 flex flex-col justify-center items-center gap-4 rounded-xl border-2 border-[#5F0F40]`}>
          <p className="text-base text-justify">{prj.description}</p>
          {prj.link && (
            <Link to={prj.link} className="w-fit p-2 pl-4 pr-4 text-[1rem] font-semibold rounded-full outline-0 bg-[darkorange] hover:bg-orange-400">Read more</Link>
          )}
        </div>
        {prj.image_back && (
          <div className={`${showOtherSide} w-full h-full rounded-xl border-2 border-[#5F0F40]`}>
            <img src={prj.image_back} alt="prj-img" className="w-full h-full bg-contain" />
          </div>
        )}
      </FlippingCardBack>
    </FlippingCard>
  )
}

Card.propTypes = {
  show: PropTypes.string,
  showOtherSide: PropTypes.string,
  prj: PropTypes.shape({
    name: PropTypes.string,
    image: PropTypes.string.isRequired,
    description: PropTypes.string,
    link: PropTypes.string,
    image_back: PropTypes.string,
  }).isRequired,
};
