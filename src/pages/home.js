import React from 'react';
import Footer from '../comp/Footer';
import Header from '../comp/Header';
import MainContent from '../comp/MainContent';

const Home = () => {
    return (
        <div>
          <Header/>
          <MainContent NamePage="HOME" Designer="HAYA"/>
          <Footer/>

        </div>
    );
}

export default Home;
