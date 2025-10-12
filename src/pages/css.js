import React from 'react';
import Footer from '../comp/Footer';
import Header from '../comp/Header';
import MainContent from '../comp/MainContent';
import { Helmet } from 'react-helmet-async';

const Css = () => {
    return (
        <div>
            <Helmet>
        <title>CSS Page</title>
        <meta name='description' content='css css'/>
      </Helmet>
      <p>CSS Page</p>
          <Header/>
  <MainContent NamePage="CSS" Designer="HAYA"/>
  <Footer/>

        </div>
    );
}

export default Css;
