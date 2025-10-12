import React from 'react';
import Footer from '../comp/Footer';
import Header from '../comp/Header';
import MainContent from '../comp/MainContent';
import { Helmet } from 'react-helmet-async';

const Home = () => {
    return (
        <div>
          <Helmet>
        <title>HOME Page</title>
      </Helmet>
          <Header/>
          <MainContent NamePage="HOME" Designer="HAYA"/>
          <Footer/>

        </div>
    );
}

export default Home;
