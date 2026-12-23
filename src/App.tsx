
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import dalmations from './assets/101_Dalmations.png'
import aladdin from './assets/Aladdin.png'
import alice from './assets/Alice.png'
import bambi from './assets/Bambi.png'
import beautyAndBeast from './assets/BeautyAndTheBeast.png'
import cinderella from './assets/Cinderella.png'
import fantasia from './assets/Fantasia.png'
import findingNemo from './assets/FindingNemo.png'
import lionKing from './assets/LionKing.png'
import mulan from './assets/Mulan.png'
import netflix0 from './assets/Netflix_0.png'
import netflix1 from './assets/Netflix_1.png'
import netflix2 from './assets/Netflix_2.png'
import netflix3 from './assets/Netflix_3.png'

import './App.css'
import { HeroSection } from './components/HeroSection'
import { Body1 } from './components/Body1'
import { Body2 } from './components/Body2'
import { Body3 } from './components/Body3'



function App() {

  return (
    <>
      <HeroSection/>
      <div className="ticks"></div>



      <section>
        <h2>Trending Now</h2>

        <Body1 
          image = { dalmations }
          number={1}
        />
        
        <Body1 
          image = { aladdin }
          number={2}
        />

        <Body1 
          image = { alice }
          number={3}
        />

        <Body1 
          image = { bambi }
          number={4}
        />

        <Body1 
          image = { beautyAndBeast }
          number={5}
        />

        <Body1 
          image = { cinderella }
          number={6}
        />
        
        <Body1 
          image = { fantasia }
          number={7}
        />

        <Body1 
          image = { findingNemo }
          number={8}
        />

        <Body1 
          image = { lionKing}
          number={9}
        />

        <Body1 
          image = { mulan }
          number={10}
        />
      </section>

      <h1>Reasons to join!</h1>

      <section>
        <Body2
          header="Enjoy on your TV"
          description="Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more."
          image= { netflix0 }
        />

        <Body2
          header="Download your shows to watch offline"
          description="Save your favorites easily and always have something to watch."
          image= { netflix1 }
        />

        <Body2
          header="Watch everywhere"
          description="Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV."
          image= { netflix2 }
        />

        <Body2
          header="Create profiles for kids"
          description="Send kids on adventures with their favorite characters in a space made just for them — free with your membership."
          image= { netflix3 }
        />
      </section>

      <h1>Frequently Asked Questions</h1>

      <section>
        <Body3
          header="What is Netflix?"
          description="Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices."
        />

        <Body3
          header="How much does Netflix cost?"
          description="Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $8.99 to $26.99/month (pre-tax)."
        />

        <Body3
          header="Where can I watch?"
          description="Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles."
        />

        <Body3
          header="How do I cancel?"
          description="Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime."
        />

        <Body3
          header="What can I watch on Netflix?"
          description="Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want."
        />

        <Body3
          header="Is Netflix good for kids?"
          description="The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space."
        />
      </section>



      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
