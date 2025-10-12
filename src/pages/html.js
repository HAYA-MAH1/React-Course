import React from 'react';
import Footer from '../comp/Footer';
import Header from '../comp/Header';
import MainContent from '../comp/MainContent';
import { Helmet } from 'react-helmet-async';

const Html = () => {
    return (
        <div>
            <Helmet>
        <title>HTML Page</title>
      </Helmet>
          <Header/>
          <MainContent NamePage="HTML" Designer="HAYA"/>
  <Footer/>

        </div>
    );
}

export default Html;
