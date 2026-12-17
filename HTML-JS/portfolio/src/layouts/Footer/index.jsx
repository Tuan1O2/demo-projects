import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import IMAGES from "@constants/imgUrl";

import CopyrightIcon from '@mui/icons-material/Copyright';
import CircularProgress from "@mui/material/CircularProgress";

import { FooterStyle } from "@components/styles";
import classNames from "classnames/bind";
const cx = classNames.bind(FooterStyle);

export default function Footer({ visits, isLoadingVisits }) {
  // handle responsive algaes
  const [algaeCount, setAlgaeCount] = useState(9);

  const handleResize = () => {
    const width = window.innerWidth;
    if (width <= 360) {
      setAlgaeCount(3);
    } else if (width <= 480) {
      setAlgaeCount(5);
    } else if (width <= 768) {
      setAlgaeCount(7);
    } else {
      setAlgaeCount(9);
    }
  };
  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <footer className="flex flex-col items-center text-white bg-black">
      <div className="flex items-center gap-3 text-[cyan] hover:cursor-default">
        <div className="flex gap-1">
          <CopyrightIcon />
          <p className="text-base">Dinh Quang Tuan | Since 2024</p>
        </div>
        <p className="text-base">|</p>

        <p className="text-base" aria-live="polite" aria-busy={isLoadingVisits}>Visits:{' '}
          {visits ?? (isLoadingVisits ? null : "—")}
          {isLoadingVisits && (
            <CircularProgress
              size={15}
              color="inherit"
              className="ml-1 align-middle"
              aria-label="Loading visits"
            />
          )}
        </p>
      </div>
      {/* <div className="flex items-center gap-1 text-[cyan] hover:cursor-default">
        <CopyrightIcon />
        <p className="text-base">Dinh Quang Tuan</p>
      </div> */}
      <div className={cx([`grid-cols-${algaeCount}`, "grid"])}>
        {Array.from({ length: algaeCount }, (_, index) => (
          <img
            key={index}
            src={IMAGES.algae}
            alt={`image-${index}`}
            className="h-40 mb-[-1.4rem]"
          />
        ))}
      </div>
      {/* <img src={IMAGES.seabed} className="w-full mt-[-30%]" alt="seabed-img" /> */}
    </footer>
  )
}

Footer.propTypes = {
  visits: PropTypes.number,
  isLoadingVisits: PropTypes.bool,
};
