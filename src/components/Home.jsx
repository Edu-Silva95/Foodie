import OurMeals from './OurMeals';
import Featured from './Featured';
import Footer from './Footer';
import Reorder from './Reorder';

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center">
        <Featured />
        <h2 className="text-xl">
          <Reorder />
        </h2>
      </div>

      <div className="flex flex-col items-center mb-4 mt-10">
        <h1 className="text-2xl font-bold text-yellow-400">Our Meals:</h1>
        <OurMeals />
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
}
