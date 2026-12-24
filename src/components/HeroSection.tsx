import '../App.css'


export const HeroSection = () => {
    return (
        <div className='hero-section'>
            <section className='hero-header'>
                <h1>Netflix</h1>
                <button>Sign in</button>
            </section>

            <h1>Unlimited movies, TV shows, and more</h1>
            <h2>Starts at $8.99. Cancel anytime.</h2>
            <h3>Ready to watch? Enter your email to create or restart your membership</h3>

            <form className='hero-email-container'>
                <input placeholder="Enter email"></input>
                <button>Get Started</button>
            </form>
        </div>
    )
}



