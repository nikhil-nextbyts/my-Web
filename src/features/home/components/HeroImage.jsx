import illustration from "../../../assets/photo_illustration.png";
import profile from "../../../assets/profile.png";
import { useState } from "react";

function HeroImage() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="h-64 w-64 mx-auto cursor-pointer "
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className="relative h-full w-full duration-700"
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.7s",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        <div
          className="absolute top-1/2 left-1/2 w-[80%] h-[80%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-[#fffcf2]"
          style={{
            backfaceVisibility: "hidden",
          }}
        >
          <img
            src={illustration}
            alt="Illustration"
            className="h-full w-full object-cover"
          />
        </div>

        <div
          className="absolute top-1/2 left-1/2 w-[80%] h-[80%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-xl"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
          }}
        >
          <img
            src={profile}
            alt="Nikhil Saini"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default HeroImage;
