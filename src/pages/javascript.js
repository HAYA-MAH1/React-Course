import React from 'react';
import Footer from '../comp/Footer';
import Header from '../comp/Header';
import MainContent from '../comp/MainContent';
import { Helmet } from 'react-helmet-async';

const Javascript = () => {
    return (
        <div>
          <Helmet>
        <title>JAVASCRIPT Page</title>
      </Helmet>
          <Header/>
          <MainContent NamePage="JAVASCRIPT" Designer="HAYA"/>
          <Footer/>

        </div>
    );
}

export default Javascript;
