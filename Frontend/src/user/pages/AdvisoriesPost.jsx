import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Outlet, useParams } from "react-router-dom";

function Advisories() {
  const { id } = useParams()
  const [post, setPost] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3006/barangay/${id}`);
        setPost(data);
        console.log(data)
      } catch (error) {
        console.log(error);
      }
    };
    fetch();
  }, [id]);


  return (
    <div>
      <Outlet />
      <section className='p-4 pt-8'>
			hello	
      </section>
    </div>

  );

}


export default Advisories;
