import React from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import owner1 from "../../assets/owner1.jpg";
import owner2 from "../../assets/owner2.jpg";

const AboutPage = () => {
  const owners = [
    {
      id: 1,
      name: 'Jitendra Kemble',
      role: 'Portrait & Landscape Photographer',
      bio: 'With over 19 years of experience, Jitendra specializes in capturing authentic emotions and breathtaking landscapes. His work has been featured in prestigious photography magazines.',
      image: owner1,
      skills: ['Portrait', 'Landscape', 'Natural Light', 'Lightroom', 'Wedding'],
      quote: 'Photography is not about capturing what you see, but what you feel.'
    },
    {
      id: 2,
      name: 'Prajwal Kemble',
      role: 'Cinematography',
      bio: 'Prajwal has spent the last 7 years documenting urban life, street culture, and social events. His work focuses on authentic storytelling through candid moments.',
      image: owner2,
      skills: ['Documentary', 'B&W', 'Photoshop', 'Event', 'Shortfilm'],
      quote: 'The best photographs are those that tell stories without words.'
    }
  ];

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Page Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About <span className="text-amber-600">Sukhkarta</span> Photography
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Brothers and passionate photographers dedicated to capturing life's most precious moments.
            Through our complementary styles, we create visual stories that last a lifetime.
          </p>
        </motion.div>

        {/* Owners Section */}
        <div className="space-y-16">
          {owners.map((owner, index) => {
            const [ref, inView] = useInView({
              threshold: 0.1,
              triggerOnce: true
            });

            return (
              <motion.div
                key={owner.id}
                ref={ref}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                variants={staggerContainer}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-stretch`}
              >
                {/* Image Column - Matching height with info section */}
                <motion.div
                  variants={scaleIn}
                  className="lg:w-2/5 w-full flex"
                >
                  <div className="relative overflow-hidden rounded-xl shadow-xl group w-full flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                    <motion.div
                      className="relative w-full h-full min-h-[300px] md:min-h-[400px] flex items-center justify-center p-4"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.img
                        src={owner.image}
                        alt={owner.name}
                        className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <motion.div
                        className="absolute bottom-4 left-4 text-white"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <div className="text-sm font-semibold bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm">
                          {owner.role.split('&')[0].trim()}
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Info Column */}
                <motion.div
                  variants={fadeInUp}
                  className="lg:w-3/5 w-full flex"
                >
                  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 w-full flex flex-col justify-center">
                    <div className="mb-5">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">{owner.name}</h3>
                        <motion.div
                          className="w-2 h-2 bg-amber-500 rounded-full"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>
                      <p className="text-gray-600 mb-4 text-lg font-medium">{owner.role}</p>
                      <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mb-6"></div>
                    </div>

                    <p className="text-gray-700 mb-6 leading-relaxed text-base md:text-lg">{owner.bio}</p>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <span className="text-amber-500">🎯</span> Specializations
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {owner.skills.map((skill, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            className="px-3 py-1.5 bg-gradient-to-r from-amber-50 to-orange-50 text-gray-800 rounded-full border border-amber-200 text-sm font-medium shadow-sm hover:shadow-md transition-shadow"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    <motion.div
                      className="mt-auto border-l-3 border-amber-500 pl-5 py-3 bg-gradient-to-r from-amber-50/30 to-transparent rounded-r-lg"
                      whileHover={{ scale: 1.01, boxShadow: "0 4px 20px rgba(245, 158, 11, 0.15)" }}
                    >
                      <p className="text-gray-700 italic text-base md:text-lg">"{owner.quote}"</p>
                      <p className="text-gray-600 mt-2 text-sm font-medium">— {owner.name.split(' ')[0]}</p>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Our Story Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          viewport={{ once: true }}
          className="mt-20 bg-white rounded-2xl p-8 md:p-10 shadow-xl border border-gray-100"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Our Journey</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-8"></div>

              <div className="flex justify-center mb-10">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <img
                      src={owner1}
                      alt="Jitendra"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl absolute -right-10 top-10">
                    <img
                      src={owner2}
                      alt="Prajwal"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Born and raised in a family that cherished visual arts, we discovered our passion for photography as teenagers.
                What started with a simple camera has grown into a lifelong partnership built on mutual respect and complementary vision.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                variants={fadeInUp}
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl border border-amber-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">J</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Jitendra's Perspective</h3>
                </div>
                <p className="text-gray-700">
                  "I believe in capturing the beauty of nature and human emotions in their purest form.
                  Every portrait tells a story, and every landscape holds a memory."
                </p>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl border border-amber-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">P</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Prajwal's Approach</h3>
                </div>
                <p className="text-gray-700">
                  "For me, photography is about documenting reality as it unfolds.
                  The streets, the people, the moments in between - that's where true stories are found."
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Our Values Section */}
        {/* <motion.div
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🤝",
                title: "Authenticity",
                description: "We capture real moments, genuine emotions, and authentic stories that reflect the true essence of our subjects."
              },
              {
                icon: "✨",
                title: "Excellence",
                description: "From composition to post-processing, we maintain the highest standards in every photograph we deliver."
              },
              {
                icon: "❤️",
                title: "Passion",
                description: "Our love for photography drives us to go above and beyond in capturing your special moments."
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-gray-100"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div> */}

        {/* CTA Section */}
        {/* <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 md:p-10 shadow-xl relative overflow-hidden">
            <motion.div
              className="absolute inset-0 opacity-10"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
              style={{
                backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
                backgroundSize: '400% 400%'
              }}
            />

            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Let's Create Something Beautiful Together
              </h2>
              <p className="text-amber-50 mb-6 max-w-2xl mx-auto text-lg">
                Whether it's a portrait session, wedding coverage, or a special project, we'd love to hear your story.
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-amber-600 font-bold px-8 py-3 rounded-full hover:bg-gray-50 transition-colors duration-300 shadow-lg text-lg"
              >
                Start Your Photographic Journey
              </motion.button>

              <p className="text-amber-100 mt-6 text-sm">
                Contact us for a free consultation
              </p>
            </div>
          </div>
        </motion.div> */}
      </div>
    </div>
  );
};

export default AboutPage;