import React, { useState } from 'react';
import Navbar from './component/Navbar/navbar.jsx';
import Hero from './component/Hero/Hero';   
import Programs from './component/programs/programs.jsx'; 
import Title from './component/Title/Title.jsx';
import About from './component/About/About.jsx';
import Campus from './component/Campus/Campus.jsx';
import Testimonials from './component/Testimonials/Testimonials.jsx';
import Contact from './component/Contact/Contact.jsx';
import Footer from './component/Footer/Footer.jsx';
import VideoPlayer from './component/VideoPlayer/VideoPlayer.jsx';

const App = () => {
  const [playState, setPlayState] = useState(false);

  return (
    <div>
      <Navbar />
      <Hero />
      <div className='container'>
        <Title subTitle='Our PROGRAM' title='what we offer' />
        <Programs />
        <About setPlayState={setPlayState} />
        <Title subTitle='Gallery' title='Campus Photos' />
        <Campus />
        <Title subTitle='Testimonials' title='What Student Say' />
        <Testimonials />
        <Title subTitle='Contact Us' title='Get in Touch' />
        <Contact />
        <Footer />
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState} />
    </div>
  );
};

export default App;




