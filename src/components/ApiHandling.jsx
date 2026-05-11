import React,{useState,useEffect} from 'react'

export default function ApiHandling() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(json => {
      setData(json);
      setLoading(false);
    })
    .catch(error => {
      console.error('Error fetching data:', error);
      setLoading(false);
    });
  },[]);
  return (
    <div>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div>
            {data?.map((item) => (
              <div key={item.id}>{item.title}</div>
            ))}
          </div>
        )}

    </div>
  )
}
