
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold text-center text-dark tracking-tight sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-6 text-xl text-gray-600 text-center">
            Zaroor Foods started with a simple idea: to bring authentic, delicious Indian cuisine to food lovers everywhere, with the convenience of online ordering.
          </p>
          <div className="mt-12">
            <img 
              className="rounded-lg shadow-xl w-full h-96 object-cover" 
              src="https://picsum.photos/seed/restaurant/1200/400" 
              alt="Our Restaurant Kitchen" 
            />
          </div>
          <div className="mt-12 prose prose-lg text-gray-600 mx-auto">
            <p>
              Founded in 2024, our journey began in a small kitchen with a passion for traditional recipes passed down through generations. We believed that good food is about more than just taste; it's about the memories, the comfort, and the joy it brings.
            </p>
            <p>
              We are committed to using only the freshest, locally-sourced ingredients. Our chefs meticulously craft each dish, ensuring that every bite is a perfect blend of flavor, aroma, and texture. From our sizzling tandoori appetizers to our rich, creamy curries, we strive for perfection in every meal.
            </p>
            <h2 className="text-2xl font-bold text-dark mt-8">Our Mission</h2>
            <p>
              Our mission is to make high-quality, hygienic, and delicious food accessible to everyone. We aim to provide a seamless online ordering experience, from browsing our menu to the moment your food arrives at your doorstep, hot and ready to be enjoyed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
