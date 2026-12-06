import React from 'react'
import { Line, U } from '../../components/ui'

const css = `
.founder-s_title{grid-area:1 / 1 / 2 / 9}
.founder-s_img{grid-area:1 / 10 / 2 / 13;align-self:start;margin-top:var(--_units---u-48)}
.founder-s_img img{width:100%;height:auto;aspect-ratio:3 / 4;object-fit:cover;object-position:50% 20%;display:block;filter:grayscale(1) contrast(1.05)}
@media (max-width:991px){
  .founder-s_title{grid-area:1 / 1 / 2 / 5}
  .founder-s_img{grid-area:2 / 1 / 3 / 3;margin-top:var(--_units---u-32)}
}
`

export default function FounderSection() {
  return (
    <section className="section clip theme_on-dark" data-bg="dark">
      <style>{css}</style>
      <div className="container">
        <div className="about-w">
          <div className="about-s">
            <U n={128} />
            <div className="grid">
              <div className="founder-s_title about-s_title w-clearfix">
                <div className="about-s_title_quote">
                  <div className="about-s_title_quote_marks">
                    <div className="a1 text-dark" data-scroll-reveal="ctn">
                      “
                    </div>
                  </div>
                </div>
                <div className="red-line_title" data-scroll-reveal="p">
                  <h2 className="l1 text-dark" data-scroll-reveal="p">
                    Our founder
                  </h2>
                </div>
                <h3 className="h2 text-dark" data-scroll-reveal="p">
                  Founded by Ankur Saraff in 2014, Pure Cube Design Studio is more than a design firm; it’s a canvas for innovation, creativity, and authenticity. Ankur’s passion for architecture and design began during his journeys across the world, where he encountered diverse structures and forms. Inspired by these experiences and enriched by learning from design masters, he created Pure Cube Design Studio — a place where bold ideas, timeless artistry, and functionality come to life.
                </h3>
                <U n={64} />
                <div className="amen-s_quote_author">
                  <div className="l1 text-dark" data-scroll-reveal="p">
                    <strong>Ankur Saraff</strong>
                  </div>
                  <div className="h3 s text-dark" data-scroll-reveal="p">
                    Founder, Pure Cube Design Studio
                  </div>
                </div>
              </div>
              <div className="founder-s_img" data-scroll-reveal="ctn">
                <img
                  src="/assets/ankur/ankur.png"
                  alt="Ankur Saraff, founder of Pure Cube Design Studio"
                  width="799"
                  height="800"
                  loading="lazy"
                />
              </div>
            </div>
            <U n={128} />
            <div className="page-divider">
              <Line shape="h" variant="10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
