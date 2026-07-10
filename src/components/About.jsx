import aboutImage from "../assets/about.webp"

const About = () => {
    return (
        <section className="max-w-7xl mx-auto border-b-2 mt-20" id="about">
            <h2 className="text-xl lg:text-2xl tracking-tight text-center upperCase mb-12 mx-4">
                About
            </h2>

            <div className="flex flex-col items-center lg:space-x-0 mx-4 mb-20">
                <div className="mb-8 lg:mb-0">
                    <img src={aboutImage} alt="About VastuSpaze" className="w-full h-auto"/>
                </div>
                <p className="text-lg lg:text-xl font-light text-center lg:text-left max-w-5xl mx-auto mt-8">
                    VastuSpaze is a trusted house renovation company dedicated to transforming
                     homes into beautiful, functional, and comfortable living spaces. We specialize
                      in complete home makeovers, kitchen and bathroom remodeling, interior upgrades,
                       painting, flooring, and custom renovation solutions tailored to each client's vision.
                        Our experienced team combines quality craftsmanship, innovative designs, and premium 
                        materials to deliver exceptional results on time and within budget. At VastuSpaze, 
                        customer satisfaction is at the heart of everything we do. Whether you're refreshing 
                        a single room or renovating your entire home, we bring creativity, precision, 
                        and professionalism to every project, turning your dream space into reality with lasting quality
                </p>
            </div>
        </section>
    )
}
export default About;