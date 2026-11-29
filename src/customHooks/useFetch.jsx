import { useEffect, useState } from 'react';

export default function useFetch(apiPath, extra=[]){
  let [api,setApi] = useState([]);

  useEffect(()=>{
    fetch(apiPath)
    .then(response => response.json())
    .then(data => setApi(data))
  },extra);

  return api;
}