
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
import './App.css'
import { HeroSection } from './components/HeroSection'
import { Body1 } from './components/Body1'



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
