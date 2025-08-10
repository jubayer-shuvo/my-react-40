import { Suspense } from 'react';
import './App.css'
import Countries from './component/Countries/Countries'

const countriesPromise = fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res => res.json());

function App() {

  return (
    <>


      <Suspense fallback={<h3>nadir vai jacche</h3>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>


    </>
  )
}

export default App
