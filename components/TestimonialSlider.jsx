import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonialData = [
  {
    image: "/t-avt-3.png",
    name: "Siddharth Kunapara",
    position: "Entrepreneur",
    message:
      "Working with Jenish was the best decision we made. Our new web platform not only looks stunning but also performs like a dream. Within just a few weeks of launching the invoice generator, we saw a 40% boost in workflow efficiency and a major drop in processing delays. The average page load time is under 800ms, and backend operations—like invoice creation, tax calculation, and PDF generation—respond in less than 150ms consistently. Managing invoices, clients, and reports has never been smoother. Jenish delivered true full-stack magic with precision, speed, and a user-first mindset!",
  },
  {
    image:
      "https://media.licdn.com/dms/image/v2/D4D03AQFslbRVe9GDsA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1693469189428?e=1750291200&v=beta&t=BUI2HyT_JPYT5pQ0Li1Ck_PhufwWL2pqb8F-GO6fLP4",
    name: "Priyesh Vamja",
    position: "Founder Nuera Fintech",
    message: `Jenish understood exactly what we needed for our trading platform—almost like he could read our minds.
He built AlgoTraderGT from the ground up. The app loads in under 0.5 seconds, even while showing live market data, and the backend can handle thousands of trades and updates every second without slowing down. It works smoothly on web, mobile, and desktop, all from the same codebase.
What Jenish created wasn’t just a product—it’s a business asset that we trust completely. I’d work with him again in a heartbeat.`,
  },
  {
    image: "/t-avt-3.png",
    name: "Brijesh Vadukiya",
    position: "Founder Benzatine Infotech",
    message: `The moment we saw the first demo, we knew Jenish was building something way beyond our expectations.
He created a stunning 3D website for us that runs perfectly on both mobile and desktop without lag. Even with high-quality 3D animations and smooth transitions, the pages load in under 1.2 seconds, and users stay engaged 3x longer than before. The whole experience feels modern, clean, and interactive—like something you'd see from a top global brand.
Jenish didn’t just build us a website—he built us a digital masterpiece that people can’t stop talking about.`,
  },
];

const TestimonialSlider = () => {
  return (
    <Swiper
      navigation
      pagination={{
        clickable: true,
      }}
      modules={[Navigation, Pagination]}
      className="h-[400px]"
    >
      {testimonialData.map((person, i) => (
        <SwiperSlide key={i}>
          <div className="flex flex-col items-center md:flex-row gap-x-8 h-full px-16">
            {/* avatar, name, position */}
            <div className="w-full max-w-[300px] flex flex-col xl:justify-center items-center relative mx-auto xl:mx-0">
              <div className="flex flex-col justify-center text-center">
                {/* avatar */}
                <div className="mb-2 mx-auto">
                  <Image
                    src={person.image}
                    width={100}
                    height={100}
                    style={{ borderRadius: "50%" }}
                    alt={person.name}
                  />
                </div>

                {/* name */}
                <div className="text-lg">{person.name}</div>

                {/* position */}
                <div className="text-[12px] uppercase font-extralight tracking-widest">
                  {person.position}
                </div>
              </div>
            </div>

            {/* quote & message */}
            <div className="flex-1 flex flex-col justify-center before:w-[1px] xl:before:bg-white/20 xl:before:absolute xl:before:left-0 xl:before:h-[200px] relative xl:pl-20">
              {/* quote icon */}
              <div className="mb-4">
                <FaQuoteLeft
                  className="text-4xl xl:text-6xl text-white/20 mx-auto md:mx-0"
                  aria-aria-hidden
                />
              </div>

              {/* message */}
              <div className="xl:text-lg text-center md:text-left">
                {person.message}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TestimonialSlider;
