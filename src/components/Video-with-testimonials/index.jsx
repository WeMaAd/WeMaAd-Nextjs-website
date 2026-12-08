/* eslint-disable @next/next/no-img-element */
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import clientsTestimonialData from "../../data/sections/clients-testimonial.json";

const initialsFor = (name) =>
  name
    .replace(/^Dr\.?\s*/i, "")
    .split(/\s+/)
    .filter((part) => part && /[A-Za-z]/.test(part[0]))
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const VideoWithTestimonials = ({
  background = "/img/slid/testimonials-home.jpg",
  kicker = "Built end-to-end",
  heading = "What clients say about the products we built.",
}) => {
  const [isOpen, setOpen] = React.useState(false);
  const playRef = React.useRef(null);
  const closeRef = React.useRef(null);
  const videoRef = React.useRef(null);

  const closeStory = React.useCallback(() => {
    if (videoRef.current) videoRef.current.pause();
    setOpen(false);
    if (playRef.current) playRef.current.focus();
  }, []);

  React.useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") closeStory();
    };
    document.addEventListener("keydown", onKey);
    if (closeRef.current) closeRef.current.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, closeStory]);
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
        style={{ backgroundImage: `url(${background})` }}
        data-overlay-dark="8"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="vid-area">
                <div className="vid-icon">
                  <button
                    type="button"
                    className="vid"
                    ref={playRef}
                    onClick={() => setOpen(true)}
                    aria-label="Play the WeMaAd story"
                  >
                    <div className="vid-butn">
                      <span className="icon">
                        <i className="fas fa-play"></i>
                      </span>
                    </div>
                  </button>
                </div>

                <div className="cont">
                  <h3 className="wow" data-splitting>
                    How WeMaAd works.
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <div className="testim-box">
                <div className="head-box">
                  <h6 className="wow fadeIn" data-wow-delay=".5s">
                    {kicker}
                  </h6>
                  <h4 className="wow fadeInLeft" data-wow-delay=".5s">
                    {heading}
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
      {isOpen ? (
        <div className="story-modal" onClick={closeStory}>
          <div
            className="story-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="story-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="story-modal-bar">
              <h2 id="story-modal-title">How WeMaAd works</h2>
              <button
                type="button"
                className="story-modal-close"
                ref={closeRef}
                onClick={closeStory}
              >
                Close
              </button>
            </div>
            <video
              ref={videoRef}
              className="story-modal-video"
              controls
              playsInline
              preload="metadata"
              poster="/img/wemaad-story-poster.jpg"
              src="/video/wemaad-story.mp4"
            >
              How WeMaAd works. Senior product engineers from Cairo.
            </video>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default VideoWithTestimonials;
