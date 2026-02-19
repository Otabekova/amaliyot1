import './App.css'
import { Routes, Route } from "react-router"
import Home from './components/Home'
import Movie from "./Movie";
import Layout from './layouts/Layout';






function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />}></Route>
          <Route path="/Movies" element={<Movie />}></Route>
        </Route>
      </Routes>
    </>
  );
}

export default App