import React from 'react';
import './MainContent.css'

const MainContent = ({NamePage, Designer}) => {
  return (
    <div>
      <main>
{NamePage} PAGE 
<br/>
Design By: {Designer}
  </main>
    </div>
  );
}

export default MainContent;

