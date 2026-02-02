import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";

export default function App() {
  return (
    <BrowserRouter>
   <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-r from-stone-500 to-stone-700 text-white flex flex-col">
    <Navbar/>
 
  <main className="flex-1 w-full px-3 sm:px-6 md:px-10 lg:px-16">
     <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    


    <Route
      path="/"
      element={
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      }
    />

    <Route
      path="/movie/:id"
      element={
        <ProtectedRoute>
          <MovieDetails />
        </ProtectedRoute>
      }
    />

  </Routes>
  </main>
  </div>
</BrowserRouter>

  );
}
