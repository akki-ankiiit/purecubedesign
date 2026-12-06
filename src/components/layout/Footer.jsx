import React from 'react'
import { HoverLink, NavItem, U } from '../../components/ui'
import { PureCubeLogo } from '../../components/icons'

export default function Footer() {
  return (
    <footer className="section clip theme_on-dark" data-bg="dark">
      <div className="container">
        <div className="footer-w">
          <div className="footer-s" data-scroll-reveal="w">
            <U n={64} className="b-mob" />
            <U n={8} className="b-desk" />
            <div className="footer-s_logo">
              <div className="logo panache b-desk w-embed" data-fluid-mask="">
                <PureCubeLogo />
              </div>
              <div className="logo panache b-mob w-embed" style={{ color: '#f9f4ee' }}>
                <PureCubeLogo />
              </div>
            </div>
            <U n={8} className="b-desk" />
            <div className="footer-s_main">
              <div className="grid">
                <div className="footer-s_nav-title b-desk" data-scroll-reveal="ctn">
                  <div className="l1 text-dark">
                    Explore
                  </div>
                </div>
                <div className="footer-s_nav" data-scroll-reveal="ctn">
                  <HoverLink href="/" label="Home" size="h2" data-modal-close="mob" />
                  <HoverLink href="/about" label="About us" size="h2" data-modal-close="mob" />
                  <HoverLink href="/projects" label="Projects" size="h2" data-modal-close="mob" />
                  <HoverLink href="/contact" label="Contact" size="h2" data-modal-close="mob" />
                </div>
                <div className="footer-s_officess">
                  <div className="grid _6-columns">
                    <div className="footer-s_officess_item" data-scroll-reveal="ctn">
                      <div className="l1 text-dark">
                        Email us directly
                      </div>
                      <U n={16} />
                      <div className="contact-list">
                        <div className="contact-list_item" data-empty="w">
                          <div className="contact-list_item_title">
                            <div className="h3 text-dark">
                              M.
                            </div>
                          </div>
                          <div className="contact-list_item_name">
                            <div className="data-cms w-dyn-list">
                              <div className="data-cms_list w-dyn-items" role="list">
                                <div
                                  className="data-cms_list_item w-dyn-item"
                                  data-empty="item"
                                  role="listitem"
                                >
                                  <HoverLink
                                    href="mailto:ankur@purecubedesign.com"
                                    label="ankur@purecubedesign.com"
                                    size="h3"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <U n={48} />
                    </div>
                    <div className="footer-s_officess_item" data-scroll-reveal="ctn">
                      <div className="l1 text-dark">
                        Call us directly
                      </div>
                      <U n={16} />
                      <div className="contact-list">
                        <div className="contact-list_item" data-empty="">
                          <div className="contact-list_item_title">
                            <div className="h3 text-dark">
                              T.
                            </div>
                          </div>
                          <div className="contact-list_item_name">
                            <HoverLink
                              href="tel:+919904540333"
                              label="+91-9904540333"
                              size="h3"
                              data-empty="item"
                            />
                          </div>
                        </div>
                      </div>
                      <U n={48} />
                    </div>
                    <div className="footer-s_officess_item" data-scroll-reveal="ctn">
                      <div className="l1 text-dark">
                        Visit us
                      </div>
                      <U n={16} />
                      <div className="h3 text-dark">
                        Road No. 14, GS Nagar, Venkat Nagar, Banjara Hills, Hyderabad, Telangana 500034
                      </div>
                      <U n={48} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <U n={192} />
            <div className="footer-s_bot" data-scroll-reveal="ctn">
              <div className="grid">
                <div className="footer-s_year">
                  <div className="l1 text-dark">
                    ©
                    <span className="year" data-year="">
                      {new Date().getFullYear()}
                    </span>
                    .
                  </div>
                </div>
                <div className="footer-s_copyright">
                  <div className="l1 text-dark">
                    PureCubeDesign. All rights reserved
                  </div>
                </div>
                <div className="footer-s_legal">
                  <U n={16} />
                  <div className="legal-cms w-dyn-list">
                    <div className="legal-cms_list w-dyn-items" data-comma-list="" role="list">
                      <div className="legal-cms_list_item w-dyn-item" role="listitem">
                        <NavItem
                          href="/assets/6a88381a0b931013d91f079c_PRIVACY_POLICY_PANACHE.pdf"
                          label="Privacy policy"
                        />
                        <div className="l1 text-dark" data-comma="">
                          ,
                        </div>
                      </div>
                      <div className="legal-cms_list_item w-dyn-item" role="listitem">
                        <NavItem
                          href="/assets/6a8838267a119bbcfc8d9afa_TERMS_OF_USE_PANACHE.pdf"
                          label="Terms of Use"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <U n={8} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
