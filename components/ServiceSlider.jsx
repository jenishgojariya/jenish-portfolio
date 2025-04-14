import {
  RxCrop,
  RxPencil2,
  RxDesktop,
  RxReader,
  RxRocket,
  RxArrowTopRight,
} from "react-icons/rx";
import { FreeMode, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const serviceData = [
  {
    Icon: RxCrop,
    title: "Branding",
    description: `I craft brands that speak clearly, connect emotionally, and convert effortlessly.
Rooted in a proven ancient storytelling structure, I follow the StoryBrand framework taught by Donald Miller.`,
  },
  {
    Icon: RxPencil2,
    title: "Design",
    description: `I design with purpose—where beauty meets functionality.
    Every pixel aligns with a clear user journey and strategic business goal.`,
  },
  {
    Icon: RxDesktop,
    title: "Development",
    description: `I craft secure, accessible, and SEO-optimized web apps that perform seamlessly across all devices.
Every line of code is written with user trust, discoverability, and inclusivity at its core.`,
  },
  {
    Icon: RxReader,
    title: "Copywriting",
    description:
      "I blend human creativity with AI-powered tools like ChatGPT, Jasper, and Grammarly to craft compelling, brand-aligned content that converts.",
  },
  {
    Icon: RxRocket,
    title: "SEO",
    description:
      "I implement battle-tested SEO strategies to boost visibility and ranking, ensuring your site gets found by the right audience at the right time.",
  },
];

const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 15,
        },
      }}
      pagination={{
        clickable: true,
      }}
      modules={[FreeMode, Pagination]}
      freeMode
      className="h-[240px] sm:h-[340px]"
    >
      {serviceData.map((item, i) => (
        <SwiperSlide key={i}>
          <div className="bg-[rgba(65,47,123,0.15)] h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300">
            {/* icon */}
            <div className="text-4xl text-accent mb-4">
              <item.Icon aria-hidden />
            </div>

            {/* title & description */}
            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-[350px] leading-normal">{item.description}</p>
            </div>

            {/* arrow */}
            <div className="text-3xl">
              <RxArrowTopRight
                className="group-hover:rotate-45 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ServiceSlider;
