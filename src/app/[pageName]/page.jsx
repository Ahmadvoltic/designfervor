'use client'
import { useParams } from 'next/navigation';
import React from 'react'
let mainPages = "";

const page = () => {
      const params = useParams();
      const { pageName } = params;
      
      switch (pageName) {
        case "privacy":
            return (
                <div>this is dynamic page</div>
              )
    
        case "pricing":
            return (
                <div>this is dynamic page</div>
              )
     
        case "contact-us":
            return (
                <div>this is dynamic page</div>
              )
      
        case "about-us":
            return (
                <div>this is dynamic page</div>
              )
        
     
      
        default:
            return (
                <div>No page Found </div>
              )
          break;
      }
 
}

export default page