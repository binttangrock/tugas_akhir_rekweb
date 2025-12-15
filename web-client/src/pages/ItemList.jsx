import React, {useEffect, useState} from 'react';
import api from '../api/axios';

export default function ItemsList(){
  const [items, setItems] = useState([]);
  useEffect(()=> {
    api.get('/items').then(res => setItems(res.data)); 
  }, []);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Items</h1>
      <table className="table-auto w-full"> 
        {/* render rows */}
      </table>
    </div>
  )
}
