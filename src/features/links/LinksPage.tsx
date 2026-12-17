import './styles/style.css';
import './styles/skeleton-auto.css';
import './styles/brands.css';
import './styles/animation.css';
import './styles/shared.button.css';

export default function LinksPage() {
  return (
    <div className="links-page"> 
        <div className="background background-animated" aria-hidden="true"></div>
        <main className="container">
        <div className="column">
            <img
                src="https://avatars.githubusercontent.com/u/79281929?v=4"
                alt="Adrian Alexander Cano's Profile Picture"
                className="rounded-avatar avatar-img profile-entrance"
            />

            <section aria-labelledby="about-heading" className="profile-entrance">
                <h1 id="about-heading">Adrian Alexander Cano</h1>
                <span>@byanderraw</span>
                <p>Creative Technologist & Emerging Visual Artist</p>
            </section>

            <footer aria-label="Social Media and Links">
                <nav aria-label="Links">
                <div className="social-icon-div">
                    <a
                    href="https://www.instagram.com/byanderraw/"
                    className="button-hover"
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Adrian Alexander Cano on Instagram"
                    >
                    <i
                        className="fa-brands fa-instagram social-icon only-icon fadein"
                    ></i>
                    </a>
                    <a
                    href="https://www.tiktok.com/@byanderraw"
                    className="button-hover"
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Adrian Alexander Cano on TikTok"
                    >
                    <i
                        className="fa-brands fa-tiktok social-icon only-icon fadein"
                    ></i>
                    </a>
                    <a
                    href="https://x.com/byanderraw"
                    className="button-hover"
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Adrian Alexander Cano on X"
                    >
                    <i
                        className="fa-brands fa-x-twitter social-icon only-icon fadein"
                    ></i>
                    </a>
                    <a
                    href="https://www.linkedin.com/in/byanderraw/"
                    className="button-hover"
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Adrian Alexander Cano on LinkedIn"
                    >
                    <i
                        className="fa-brands fa-linkedin social-icon only-icon fadein"
                    ></i>
                    </a>
                    <a
                    href="https://github.com/byanderraw"
                    className="button-hover"
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Adrian Alexander Cano on GitHub"
                    >
                    <i
                        className="fa-brands fa-github social-icon only-icon fadein"
                    ></i>
                    </a>
                </div>

                <div aria-label="Links">
                    <div className="shake">
                    <div className="button-entrance">
                        <a
                        href="https://github.com/byanderraw/hydra-sketchbook"
                        className="button button-hover"
                        target="_blank"
                        rel="me noopener noreferrer"
                        ><i className="fa-brands fa-github social-icon"></i> Explore
                        my Hydra sketchbook
                        </a>
                    </div>
                    </div>
                    <div className="button-entrance">
                    <a
                        href="https://www.behance.net/byanderraw"
                        className="button button-hover"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="Adrian Alexander Cano on Behance"
                        ><i className="fa-brands fa-behance social-icon"></i> Check my
                        visual work</a
                    >
                    </div>
                    <div className="button-entrance">
                    <a
                        href="mailto:adriansalgado.wtch@gmail.com?subject=Colaboraci%C3%B3n%20o%20propuesta%20profesional"
                        className="button button-hover"
                        rel="me noopener noreferrer"
                        aria-label="Adrian Alexander Cano by email"
                        ><i className="fa-solid fa-envelope social-icon"></i> Send me an
                        email</a
                    >
                    </div>

                    <p className="profile-entrance">Inspiration & New Media Art</p>

                    <div className="button-entrance">
                    <a
                        href="https://pinterest.com/byanderraw/_saved/"
                        className="button button-hover"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="Adrian Alexander Cano on Pinterest"
                    >
                        <i className="fa-brands fa-pinterest-p social-icon"></i>
                        Inspiration Gallery</a
                    >
                    </div>
                </div>
                </nav>
            </footer>
        </div>
        </main>
    </div>
  );
}