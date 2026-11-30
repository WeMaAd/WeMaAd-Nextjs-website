/* eslint-disable @next/next/no-img-element */
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ModalVideo from "react-modal-video";
import "react-modal-video/css/modal-video.css";
import clientsTestimonialData from "../../data/sections/clients-testimonial.json";

const initialsFor = (name) =>
  name
    .replace(/^Dr\.?\s*/i, "")
    .split(/\s+/)
    .filter((part) => part && /[A-Za-z]/.test(part[0]))
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const VideoWithTestimonials = () => {
  const [isOpen, setOpen] = React.useState(false);
  const settings = {
    dots: true,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <section className="block-sec">
      <div
        className="background bg-img section-padding pb-0"
        // style={{ backgroundImage: `url(/img/slid/1-1.jpg)` }}
        style={{ backgroundImage: `url(/img/slid/aboutUs.png)` }}
        data-overlay-dark="8"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="vid-area">
                <div className="vid-icon">
                  {typeof window !== "undefined" && (
                    <ModalVideo
                      channel="vimeo"
                      autoplay
                      isOpen={isOpen}
                      // videoId="127203262"
                      videoId="749750726"
                      onClose={() => setOpen(false)}
                    />
                  )}
                  <a
                    className="vid"
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(true);
                    }}
                    // href="https://vimeo.com/127203262"
                    href="https://vimeo.com/749750726"
                  >
                    <div className="vid-butn">
                      <span className="icon">
                        <i className="fas fa-play"></i>
                      </span>
                    </div>
                  </a>
                </div>

                <div className="cont">
                  <h3 className="wow" data-splitting>
                    So that&apos;s us. There&apos;s no other way to put it.
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <div className="testim-box">
                <div className="head-box">
                  <h6 className="wow fadeIn" data-wow-delay=".5s">
                    Built end-to-end
                  </h6>
                  <h4 className="wow fadeInLeft" data-wow-delay=".5s">
                    What clients say about the products we built.
                  </h4>
                </div>
                <Slider
                  {...settings}
                  className="slic-item wow fadeInUp"
                  data-wow-delay=".5s"
                >
                  {clientsTestimonialData.map((item) => (
                      <div className="item" key={item.id}>
                        <p>{item.testimonial}</p>
                        <div className="info">
                          <div className="img">
                            <div className="img-box">
                              {/placeholder/i.test(item.img || "") ? (
                                <span className="author-initials" aria-hidden="true">
                                  {initialsFor(item.name)}
                                </span>
                              ) : (
                                <img src={item.img} alt="" width={70} height={70} loading="lazy" />
                              )}
                            </div>
                          </div>
                          <div className="cont">
                            <div className="author">
                              <h6 className="author-name custom-font">
                                {item.name}
                              </h6>
                              <span className="author-details">
                                {item.company &&
                                item.company.trim().toLowerCase() !==
                                  item.name.trim().toLowerCase()
                                  ? `${item.position}, ${item.company}`
                                  : item.position}
                                <br />
                                {item.location}
                                {item.engagement ? (
                                  <>
                                    <br />
                                    {item.engagement}
                                  </>
                                ) : null}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                  ))}
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoWithTestimonials;
