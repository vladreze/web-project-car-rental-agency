import './HeroSection.css'; 

export default function HeroSection(){
    return(
        <section className="hero" >
            <video className="hero__video" autoPlay loop muted playsInline poster="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1600&q=80">
                <source src="https://assets.mixkit.co/videos/preview/mixkit-sports-car-driving-on-a-highway-at-sunset-34565-large.mp4" type="video/mp4"/>
            </video>

            <div className="header__overlay" />
                <div className="hero__content">
                    <p className="hero__subtitle">PREMIUM CAR RENTAL</p>
                    <h1 className="hero__title">Drive something extraordinary.</h1>
                    <a href="#main-content" className="hero__btn">
                        Explore our cars
                    </a>
                </div>

                <a href="#main-content" className="hero__scroll">
                    SCROLL DOWN ↓
                </a>
        </section>
    );
}