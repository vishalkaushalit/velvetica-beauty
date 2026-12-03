import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import StoreLayout from "./layouts/StoreLayout";

const App = () => {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StoreLayout />}>
            <Route index element={<Home />} />
            {/* <Route path="about-us" element={<AboutUs />} /> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
