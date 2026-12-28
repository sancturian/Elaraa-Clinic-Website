import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import consultationRoom from "../../assets/clinic-consultation-room.jpeg";
import clinicEntrance from "../../assets/clinic-entrance.jpeg";
import waitingArea from "../../assets/clinic-waiting-area.jpeg";

const photos = [
  {
    src: consultationRoom,
    alt: "Consultation desk and examination area at ELARAA Women's Clinic",
    fit: "object-cover",
  },
  {
    src: clinicEntrance,
    alt: "ELARAA Women's Clinic entrance with its sign and flower garlands",
    fit: "object-contain",
  },
  {
    src: waitingArea,
    alt: "Clinic waiting area with a chair and a frosted glass partition",
    fit: "object-cover",
  },
];

const buttonStyles =
  "inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-rose-pale focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-maroon";

export default function ClinicCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const photo = photos[activeIndex];

  const move = (direction) => {
    setActiveIndex((index) => (index + direction + photos.length) % photos.length);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Clinic photos"
      className="relative h-[350px] overflow-hidden bg-paper-alt shadow-[0_40px_60px_-30px_rgba(92,26,43,0.4)] md:h-[500px]"
    >
      <img
        src={photo.src}
        alt={photo.alt}
        className={`block h-full w-full ${photo.fit}`}
      />
      <div className="absolute top-3 right-3 flex items-center rounded-full bg-paper p-0.5 text-maroon shadow-md">
        <button type="button" aria-label="Previous clinic photo" onClick={() => move(-1)} className={buttonStyles}>
          <ChevronLeft size={19} aria-hidden="true" />
        </button>
        <span role="status" aria-atomic="true" className="min-w-10 text-center text-xs font-semibold tabular-nums">
          <span aria-hidden="true">{activeIndex + 1} / {photos.length}</span>
          <span className="sr-only">Photo {activeIndex + 1} of {photos.length}. {photo.alt}</span>
        </span>
        <button type="button" aria-label="Next clinic photo" onClick={() => move(1)} className={buttonStyles}>
          <ChevronRight size={19} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
