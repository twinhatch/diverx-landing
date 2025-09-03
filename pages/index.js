import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/components/navbar";
import { FaFacebookF } from "react-icons/fa";
import { BiLogoInstagramAlt } from "react-icons/bi";
import { BsTwitter, BsYoutube } from "react-icons/bs";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Link from "next/link";
import { useState } from "react";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import Head from "next/head";
import { Api } from "@/utils/service";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const inter = Inter({ subsets: ["latin"] });

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};
const dates = [
  {
    url: "/Group1.png",
  },
  {
    url: "/Group2.png",
  },
  {
    url: "/Group3.png",
  },
  {
    url: "/Group4.png",
  },
  {
    url: "/Group5.png",
  },
  // {
  //   url: '/Rectangle-11.png'
  // },
];

export default function Home(props) {
  const [state, setState] = useState();
  const router = useRouter();
  const [subscribeEmail, setSubscribeEmail] = useState({
    email: "",
  });

  const handleSubscribe = () => {
    if (!subscribeEmail.email) {
      toast.error("email is required");
    }

    Api("post", "/api/add-subscriber", subscribeEmail, router).then(
      (res) => {
        console.log("email res ::", res);
         setSubscribeEmail({ email: "" });
        toast.success("Subscribe successfully");
      },
      (error) => {
        console.log(error);
        toast.error(error?.message);
      }
    );
  };

  return (
    <div>
      <Head>
        <title>DIverX</title>
      </Head>
      <div className="w-full bg-white ">
      <ToastContainer/>
        <section
          id="hero"
          className="md:min-h-screen bg-custom-yellow  flex justify-center items-center"
          style={{
            // backgroundImage: `url("Background.png")`,
            backgroundSize: "100% 100%",
            objectFit: "cover",
          }}
        >
          
          <div className=" md:min-h-screen md:max-w-7xl mx-auto md:py-10 w-full">
            <div className="md:flex md:justify-between md:pt-0 pt-5">
              <div className="flex flex-row  gap-1  md:items-center justify-center">
                {/* <img className='h-[18px] w-[18px]' src='/mail-fill.png' /> */}
                <MdEmail className="text-lg text-custom-lightblue" />
                <p className="md:text-base text-sm font-normal cursor-pointer md:px-5 px-2 text-custom-lightblue">
                  <a href="mailto:twinhatch64@gmail.com">
                    twinhatch64@gmail.com
                  </a>
                </p>
                {/* <img className='h-[18px] w-[18px]' src='/phone-fill.png' /> */}
                <FaPhoneAlt className="text-custom-lightblue text-lg" />
                <p className="md:text-base text-sm	font-normal cursor-pointer md:px-5 text-custom-lightblue md:mr-0 mr-5">
                  <a href="tel:+918779824236">+918779824236</a>
                </p>
              </div>
              <div className="flex flex-row  md:items-center justify-end md:pt-0 pt-5">
                <img
                  className="h-[18px] w-[18px] cursor-pointer "
                  src="/facebook1.png"
                  onClick={() =>
                    window.open(
                      "https://www.facebook.com/share/18LQwxhjyr/"
                    )
                  }
                />
                <img
                  className="h-[18px] w-[18px] mx-5 cursor-pointer"
                  src="/instagram1.png"
                  onClick={() =>
                    window.open(
                      "https://www.instagram.com/diverx_online/?igsh=N3Y3d2hmNnppOTdn"
                    )
                  }
                />
                {/* <img className='h-[18px] w-[18px] ' src='/twitter-fill.png' />
                <img className='h-[18px] w-[18px] mx-5' src='/youtube-fill.png' /> */}
              </div>
            </div>
            <div className="md:my-10 my-5">
              <Navbar />
            </div>

            <div className="grid md:grid-cols-2 grid-cols-1 w-full mdpx-0 px-5">
              <div className="flex justify-center items-center relative mb-5">
                <img
                  className="md:block hidden md:h-[550px] h-[630px] w-full md:ml-[70px]"
                  src="/Rectangle-1.png"
                />
                <div className="bg-white md:h-[450px] h-[605px] md:w-[580px] w-full md:absolute p-5 md:border-0 border-y-[20px] border-x-4 border-black ">
                  <p className="text-black md:text-5xl text-2xl	font-bold uppercase md:first-letter:!leading-[60px]">
                    A Great App Makes Your Life Better
                  </p>
                  <p className="text-custom-gray text-base font-normal	py-5">
                    {`DiverX offers both core and premium services, all available
                    instantly on the app's home page. Users can access these
                    services for free, with unlimited usage for managing
                    certifications, finding jobs, and more. Simply tap on a
                    service to explore and connect with the app admin for
                    assistance. Designed for convenience, DiverX ensures fast
                    and reliable online support for all diving needs. As the
                    platform grows, premium services may include subscription
                    options, keeping divers informed and
                    supported at every step.`}
                  </p>
                  <p className="text-custom-darkBlack text-[25px]  font-semibold	uppercase">
                    Download App Now
                  </p>
                  <button
                    className="text-white text-xl	font-semibold bg-custom-lightblue h-10 w-32 rounded-[5px] text-center mt-5"
                    onClick={() =>
                      window.open(
                        "https://play.google.com/store/apps/details?id=com.diverx"
                      )
                    }
                  >
                    Download
                  </button>
                </div>
              </div>

              <div className="flex justify-center items-center">
                <img src="/mobileImage.png" />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-white md:py-16 py-5">
          <div className="flex flex-col justify-center items-center md:max-w-7xl mx-auto md:px-0 px-5">
            <p className="text-custom-darkBlack font-bold	text-[31px] uppercase">
              About the App
            </p>
            <p className="text-custom-darkGray font-normal	text-base text-center md:w-[70%]">
              DiverX is the first and only all-in-one online diving platform
              designed for divers, supervisors, and industry professionals. From
              managing certifications and renewals to accessing exclusive job
              opportunities in industries like oil & gas, shipping, and
              construction, DiverX has everything you need in one app. Stay
              updated with commercial diving and PADI training programs, track
              dive logs, and receive timely reminders for certifications and
              equipment. With legal assistance, personalized support, and
              industry news, DiverX is your ultimate digital companion. Download
              now and experience the convenience of the only
              online diving service!
            </p>
            <div className="grid md:grid-cols-2 grid-cols-1 w-full">
              <div className="flex md:justify-center mt-10 justify-center md:items-start items-center">
                <img src="/Group6.png" />
              </div>

              <div className="flex flex-col justify-center items-center">
                <div
                  className="bg-white md:h-36 h-[140px] md:w-[500px] w-[320px] rounded-[10px] p-5 md:mt-10  mt-5"
                  style={{
                    boxShadow: "1px 2px 9px #DCDCDC",
                  }}
                >
                  <div className="flex flex-row items-center">
                    <img src="/checkbox-circle.png" />
                    <p className="text-custom-darkBlack md:text-xl text-base font-semibold uppercase pl-5">
                      Creative design
                    </p>
                  </div>
                  <p className="text-custom-darkGray max-w-lg mt-3 md:text-base text-xs	font-normal pl-11">
                    {`Experience a visually stunning and intuitive interface designed to elevate your diving journey.`}
                  </p>
                </div>
                <div
                  className="bg-white md:h-36 h-[140px] md:w-[500px] w-[320px] rounded-[10px] p-5 md:mt-10 mt-5"
                  style={{
                    boxShadow: "1px 2px 9px #DCDCDC",
                  }}
                >
                  <div className="flex flex-row items-center">
                    <img src="/checkbox-circle.png" />
                    <p className="text-custom-darkBlack md:text-xl text-base font-semibold uppercase pl-5">
                      Easy to Use
                    </p>
                  </div>
                  <p className="text-custom-darkGray max-w-lg mt-3 md:text-base text-xs	font-normal pl-11">
                    {`Navigate effortlessly with our user-friendly platform, tailored for divers and professionals alike.`}
                  </p>
                </div>
                <div
                  className="bg-white md:h-36 h-[140px] md:w-[500px] w-[320px] rounded-[10px] p-5 md:mt-10 mt-5"
                  style={{
                    boxShadow: "1px 2px 9px #DCDCDC",
                  }}
                >
                  <div className="flex flex-row items-center">
                    <img src="/checkbox-circle.png" />
                    <p className="text-custom-darkBlack md:text-xl text-base font-semibold uppercase pl-5">
                      Better User Experience
                    </p>
                  </div>
                  <p className="text-custom-darkGray max-w-lg mt-3 md:text-base text-xs	font-normal pl-11">
                    {`Enjoy seamless functionality and personalized features for an unmatched online diving experience.`}
                  </p>
                </div>
              </div>
              {/* <div className='bg-white md:h-36 h-[140px] md:w-[600px] w-[320px] rounded-[10px] p-5 md:mt-10 mt-5' style={{
                  boxShadow: '1px 2px 9px #DCDCDC',
                }}>
                  <div className='flex flex-row items-center'>
                    <img src='/checkbox-circle.png' />
                    <p className='text-custom-darkBlack md:text-xl text-base font-semibold uppercase pl-5'>Creative design</p>
                  </div>
                  <p className='text-custom-darkGray md:text-base text-xs	font-normal pl-11'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.</p>
                </div>

                <div className='bg-white md:h-36 h-[140px] md:w-[600px] w-[320px] rounded-[10px] p-5 md:mt-10 mt-5' style={{
                  boxShadow: '1px 2px 9px #DCDCDC',
                }}>
                  <div className='flex flex-row items-center'>
                    <img src='/checkbox-circle.png' />
                    <p className='text-custom-darkBlack md:text-xl text-bas font-semibold uppercase pl-5'>Creative design</p>
                  </div>
                  <p className='text-custom-darkGray md:text-base text-xs	font-normal pl-11'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.</p>
                </div> */}
            </div>
          </div>
        </section>

        <section
          id="features"
          className="md:py-16 bg-custom-yellow py-5 md:px-0 px-5"
          style={{
            // backgroundImage: `url("Background.png")`,
            backgroundSize: "100% 100%",
            objectFit: "cover",
          }}
        >
          <div className="flex flex-col justify-center items-center md:max-w-7xl mx-auto">
            <p className="text-black font-bold	md:text-[31px] text-2xl	 uppercase mb-5 text-center">
              App features
            </p>
            <p className="text-black font-normal text-start	md:text-base text-sm md:w-[70%] mb-5">
              DiverX is the first online platform for divers and professionals,
              offering everything in one app. Manage certifications and
              renewals, access global job opportunities, and explore commercial
              diving and PADI training programs. Track dives with digital
              logbooks, update CVs, and enhance videos and photos. Get
              personalized reminders for certifications and equipment, along
              with real-time support and legal assistance. Stay updated with the
              latest industry news and trends. With its intuitive interface and
              seamless navigation, DiverX simplifies your career and elevates
              your diving experience.
            </p>
            <div className="grid md:grid-cols-3 grid-cols-1 w-full">
              <div className="flex flex-col md:justify-between md:items-end md:py-10 md:pr-14">
                <div className="h-full flex flex-col justify-center md:items-end items-center md:mb-0 mb-5">
                  <img src="/browser.png" />
                  <p className="text-black md:text-[25px] text-xl font-semibold	uppercase md:text-right text-center py-2">
                    Unlimited Revisions
                  </p>
                  <p className="text-black md:text-base text-sm	font-normal w-[300px] md:text-right text-center">
                    Enjoy unlimited revisions on all DiverX services, ensuring
                    quality and satisfaction every time.
                  </p>
                </div>

                <div className="h-full flex flex-col justify-center md:items-end items-center">
                  <img src="/vector.png" />
                  <p className="text-black md:text-[25px] text-xl	 font-semibold	uppercase md:text-right text-center py-2">
                    Specialist Backing
                  </p>
                  <p className="text-black md:text-base text-sm	font-normal w-[300px] md:text-right text-center">
                    Get support from diving industry experts to access reliable
                    and professional online diving services.
                  </p>
                </div>
              </div>
              <div className="flex justify-center py-5 px-5 items-center md:mt-0 mt-5">
                <img className="" src="/Group3.png" />
              </div>
              <div className="flex flex-col md:justify-between md:items-start md:py-10 md:pb-0 pb-5">
                <div className="h-full flex md:ml-5 flex-col justify-center md:items-start items-center md:mb-0 mb-5">
                  <img src="/cell-phone.png" />
                  <p className="text-black md:ml-3 md:text-[25px] text-xl font-semibold	uppercase py-2 md:text-start text-center">
                    24/7 Diving Assistance
                  </p>
                  <p className="text-black md:ml-3 md:text-base text-sm font-normal w-[300px] md:text-start text-center">
                    Access round-the-clock support for all your diving needs,
                    ensuring help is just a click away anytime.
                  </p>
                </div>

                <div className="h-full flex md:ml-5 flex-col justify-center md:items-start items-center">
                  <img className="md:ml-3" src="/eye-scanner.png" />
                  <p className="text-black md:ml-3 md:text-[25px] text-xl font-semibold	uppercase py-2 md:text-start text-center">
                    Dynamically Adapting
                  </p>
                  <p className="text-black md:ml-3 md:text-base text-sm	font-normal w-[300px] md:text-start text-center">
                    Stay ahead with a platform that evolves and adapts to meet
                    the ever-changing needs of divers and professionals.
                  </p>
                </div>
              </div>
            </div>
            {/* <div className='flex flex-col justify-center items-center'>
              <img src='/male-telemarketer.png' />
              <p className='text-black text-xl font-semibold	uppercase py-5'>24/7 support by real pepole</p>
              <p className='text-black text-base	font-normal w-[300px] text-center'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div> */}
          </div>
        </section>

        <section
          id="screenshot"
          className="bg-white md:py-16 py-5 md:pc-0 px-5"
        >
          <div className="flex flex-col justify-center items-center md:max-w-7xl mx-auto">
            <p className="text-custom-darkBlack font-bold	md:text-[31px] text-2xl	 uppercase md:mb-0 mb-5 text-center">
              Discover the App Interface
            </p>
            <p className="text-custom-darkGray font-normal md:mt-5	md:text-base text-sm md:w-[580px] mb-5 text-center">
              Experience a sleek, user-friendly design crafted for divers.
              Navigate seamlessly, manage certifications, track dives, and
              access resources effortlessly with our intuitive interface.
            </p>
          </div>
          <div className="md:max-w-7xl mx-auto mt-16 md:mb-0 mb-5 relative ">
            {/* <div className='relative flex justify-center items-center'> */}
            <Carousel responsive={responsive} autoPlay={true} infinite={true}>
              {dates.map((d, i) => (
                <div className="slider" key={i}>
                  <img
                    className={`h-[500px] w-[500px] object-contain`}
                    src={d.url}
                  />
                </div>
              ))}
            </Carousel>
            {/* ref={setState}
              afterChange={() => console.log(state)} */}
            {/* <img className={`${state.state.currentSlide === i + 1 ? 'h-[500px] w-[500px]' : 'h-[400px] w-[400px]'} object-contain`} src={d.url} /> */}
            {/* <div className='absolute h-full w-full flex flex-col justify-center items-center top-0'>
              <img className="h-[650px] w-[500px] object-contain" src='/iPhone.png' />
            </div> */}
            {/* </div> */}
          </div>
        </section>

        <section className="bg-custom-yellow md:py-16 py-5">
          <div className="md:max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 grid-cols-1 w-full md:px-0 px-5">
              <div className="flex flex-col md:justify-start justify-center md:items-start items-center">
                <img className="mb-5" src="/Logo2.png" />
                <div className="flex flex-row justify-between items-center w-[20%]">
                  <FaFacebookF
                    className="text-black hover:text-custom-lightblue h-5 w-5 cursor-pointer"
                    onClick={() =>
                      window.open(
                        "https://www.facebook.com/share/18LQwxhjyr/"
                      )
                    }
                  />
                  <div className="border border-black h-5"></div>
                  <BiLogoInstagramAlt
                    className="text-black hover:text-custom-lightblue  h-5 w-5 cursor-pointer"
                    onClick={() =>
                      window.open(
                        "https://www.instagram.com/diverx_online/?igsh=N3Y3d2hmNnppOTdn"
                      )
                    }
                  />
                  <div className="border border-black h-5"></div>
                  {/* <BsTwitter className='text-white hover:text-custom-yellow  h-5 w-5' />
                  <div className='border border-white h-5'></div> */}
                  {/* <BsYoutube className='text-white hover:text-custom-yellow  h-5 w-5 ' />
                  <div className='border border-white h-5'></div> */}
                </div>
              </div>
              <div className="md:mt-0 mt-10 md:px-10">
                <p className="text-black text-[25px] font-semibold text-center	uppercase mb-5">
                  quick link
                </p>
                <div className="flex justify-between">
                  <div>
                    <p
                      onClick={() => {
                        var element = document.querySelector("#hero");
                        element.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className="text-black  text-base	font-normal mb-3 cursor-pointer"
                    >
                      Home
                    </p>
                    <p
                      onClick={() => {
                        var element = document.querySelector("#about");
                        element.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className="text-black  text-base	font-normal mb-3 cursor-pointer"
                    >
                      About
                    </p>
                    <p
                      onClick={() => {
                        var element = document.querySelector("#features");
                        element.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className="text-black  text-base	font-normal mb-3 cursor-pointer"
                    >
                      Features
                    </p>
                    <p
                      onClick={() => {
                        var element = document.querySelector("#screenshot");
                        element.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className="text-black  text-base	font-normal mb-3 cursor-pointer"
                    >
                      Screenshot
                    </p>
                    {/* <p className='text-white text-base	font-normal'>Blog</p> */}
                  </div>
                  <div className="flex flex-col">
                    <Link
                      href={`https://app.thediverx.com/privacy-policies`}
                      className="text-black text-base	font-normal mb-3 cursor-pointer"
                    >
                      Privacy policy
                    </Link>
                    <Link
                      href={`https://app.thediverx.com/terms-and-conditions`}
                      className="text-black text-base	font-normal mb-3 cursor-pointer"
                    >
                      Terms and conditions
                    </Link>
                    {/* <Link
                      href={"/refund-policy"}
                      className="text-black text-base	font-normal mb-3 cursor-pointer"
                    >
                      Refund policy
                    </Link> */}
                    {/* <Link
                      href={"/ship-delivery"}
                      className="text-black text-base	font-normal mb-3 cursor-pointer"
                    >
                      Ship and Delivery
                    </Link> */}
                    {/* <Link
                      href={"/order-checkout"}
                      className="text-black text-base	font-normal mb-3 cursor-pointer"
                    >
                      Order and Checkout
                    </Link> */}
                    <Link
                      href={"/support"}
                      className="text-black text-base	font-normal mb-3 cursor-pointer"
                    >
                      Support
                    </Link>
                  </div>
                </div>
              </div>

              <div className="md:mt-0 mt-10">
                <p className="text-black text-[25px] font-semibold	uppercase mb-5 md:text-start text-center">
                  news letter
                </p>
                <p className="text-black text-base	font-normal mb-5 w-[300px] md:text-start text-center">
                  Subscribe our newsletter to get our latest update & news
                </p>
                <div className="relative">
                  <input
                    className="text-black text-base	font-normal h-12 w-80 pl-5 rounded"
                    type="email"
                    value={subscribeEmail.email}
                    onChange={(e) =>
                      setSubscribeEmail({ email: e.target.value })
                    }
                    placeholder="Your email address"
                  />
                  <div
                    className="bg-custom-lightblue cursor-pointer h-10 w-10 rounded flex justify-center items-center absolute md:right-[110px] right-[4px] bottom-[4px]"
                    onClick={handleSubscribe}
                  >
                    <img src="/send-plane.png" alt="Subscribe" />
                    
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
