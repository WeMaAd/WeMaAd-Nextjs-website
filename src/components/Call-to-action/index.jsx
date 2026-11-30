import React from "react";
import Split from "../Split";
import BookCall from "../Book-call";

const CallToAction = ({ img, theme, subBG }) => {
  return (
    <section
      className={`call-action section-padding ${subBG ? "sub-bg" : ""} bg-img`}
      style={{ backgroundImage: `url(${img ? img : "/img/pattern.png"})` }}
    >
      <div className="container">
        <div className="row">
            <div className="col-md-7 col-lg-7">
            <div className="content sm-mb30">
              <Split>
                <h6 className="wow words chars splitting" data-splitting>
                  Let&apos;s Talk
                </h6>
                <h2
                  className="wow words custom-font chars splitting"
                  data-splitting
                >
                  about your <b>next project</b>.
                </h2>
              </Split>
            </div>
          </div>

          <div className="col-md-5 col-lg-5 valign">
            <BookCall theme={theme === "light" ? "dark" : "lit"} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
