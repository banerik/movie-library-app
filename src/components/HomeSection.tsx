import React from "react";

interface HomeSectionProps {
  text: string;
  imageSrc: string;
  imageAlt: string;
}

const HomeSection: React.FC<HomeSectionProps> = ({
  text,
  imageSrc,
  imageAlt,
}) => {
  return (
    <>
      <p>{text}</p>
      <img className="home-image" src={imageSrc} alt={imageAlt} />
      <br />
    </>
  );
};

export default HomeSection;
