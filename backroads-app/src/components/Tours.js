import Title from './Title';
// import { tours } from '../data.js';
import Tour from './Tour.js';

const Tours = () => {
  return (
    <section className="section" id="tours">
      <Title title="featured" subTitle="tours" />

      <div className="section-center featured-center">
        <Tour />
      </div>
    </section>
  );
};
export default Tours;
