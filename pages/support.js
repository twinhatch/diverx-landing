import React, { useState } from 'react'
import { checkForEmptyKeys } from "@/services/InputsNullChecker";
import { Api } from '@/utils/service';
import { useRouter } from 'next/router';
import Loader from '@/components/loader';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Support(props) {
    const router = useRouter()
    const [submitted, setSubmitted] = useState(false);
    const [mineLoader, setMineLoader] = useState(false);
    const [userDetail, setUserDetail] = useState({
        firstName: "",
        lastName: "",
        emailAddress: "",
        reasonForComplaint: "",
        Details: "",
    });

    const submit = () => {
        let { anyEmptyInputs } = checkForEmptyKeys(userDetail);
        if (anyEmptyInputs.length > 0) {
            setSubmitted(true);
            return;
        }
        setMineLoader(true);
        Api("post", "/api/create-support", userDetail, router).then(
            (res) => {
                console.log("res================>", res);
                setMineLoader(false);

                if (res) {
                    setUserDetail({
                        firstName: "",
                        lastName: "",
                        emailAddress: "",
                        reasonForComplaint: "",
                        Details: "",
                    });
                    toast.success("Submit your complain successfully");
                }
            },
            (err) => {
                setMineLoader(false);
                console.log(err);
                toast.error(err?.data?.message);
            }
        );
    };
    return (
        <section className='w-screen h-full md:py-20'>
            <Loader open={mineLoader} />
            <ToastContainer />
            {/* <div className='h-full max-w-6xl mx-auto p-4 md:p-0'>
                <h1 className='text-black text-2xl md:text-3xl font-semibold text-custom-orange uppercase text-center mt-2 mb-10'>Grievance Redressal Mechanism</h1>
                <p className='text-md md:text-lg text-black mb-3 font-bold'>1. Designated Person:</p>
                <p className='text-md md:text-lg text-black mb-1'>Appoint a specific person within your organization responsible for handling customer complaints. Clearly communicate their details, such as name, contact number, and email, to customers.</p>

                <p className='text-md md:text-lg text-black mb-3 font-bold'>2. Communication Channels:</p>
                <p className='text-md md:text-lg text-black mb-1'>Establish multiple communication channels for customers to register complaints, including phone, email, and other electronic means. Ensure that these channels are easily accessible and visible to customers.</p>

                <p className='text-md md:text-lg text-black mb-3 font-bold'>3. Customer Complaint Form:</p>
                <p className='text-md md:text-lg text-black mb-1'>Create a standardized customer complaint form to collect essential information such as customer details, nature of the complaint, date, and any supporting documents. Make this form available through your website or other communication channels.</p>

                <p className='text-md md:text-lg text-black mb-3 font-bold'>4. Acknowledge Receipt:</p>
                <p className='text-md md:text-lg text-black mb-1'>Send an automated acknowledgment to customers as soon as a complaint is received, confirming that their grievance is under review. Include a reference number for tracking purposes.</p>

                <p className='text-md md:text-lg text-black mb-3 font-bold'>5. Investigation Process:</p>
                <p className='text-md md:text-lg text-black mb-1'>Establish a structured process for investigating complaints. Assign each case to the designated person, who should analyze the issue, gather relevant information, and collaborate with relevant departments to find a resolution.</p>

                <p className='text-md md:text-lg text-black mb-3 font-bold'>6. Timely Response:</p>
                <p className='text-md md:text-lg text-black mb-1'>Adhere to the committed response time of 5 business days. Respond to the customer with a detailed explanation of the resolution, actions taken, or additional steps required. If more time is needed for a complex issue, inform the customer about the delay and provide regular updates.</p>

                <p className='text-md md:text-lg text-black mb-3 font-bold'>7. Escalation Matrix:</p>
                <p className='text-md md:text-lg text-black mb-1'>Develop an escalation matrix outlining the hierarchy of authorities to handle unresolved complaints. Clearly define the levels of escalation, indicating when and how issues should be elevated within the organization.</p>

                <p className='text-md md:text-lg text-black mb-3 font-bold'>8. Feedback Loop:</p>
                <p className='text-md md:text-lg text-black mb-1'>Implement a feedback mechanism where customers can provide feedback on the resolution process. Use this feedback to continually improve your grievance redressal</p>

                <p className='text-md md:text-lg text-black mb-3 font-bold'>9. Legal Compliance:</p>
                <p className='text-md md:text-lg text-black mb-1'>Ensure that your mechanism complies with any applicable legal requirements regarding customer complaints and grievance redressal.</p>
                <p className='text-md md:text-lg text-black mb-1'>By implementing these steps, you create a robust Customer Grievance Redressal Mechanism that not only addresses customer concerns promptly but also contributes to building trust and loyalty.</p>
            </div> */}
            <div className='h-full max-w-6xl mx-auto px-5 pb-5 pt-5 md:pt-0 md:px-0 md:pb-0'>
                <div className='flex flex-col justify-center items-center'>
                    <p className='text-black text-3xl font-bold mb-5'>Grievance Redressal Form</p>
                    <img className='w-24 h-24 object-cover' src='/Logo2.png' />
                    <p className='text-md md:text-lg text-black my-5'>If you are not satisfied with our services and would like to submit a complaint, please follow the procedure below</p>
                </div>


                <div className='grid w-full md:grid-cols-2 grid-cols-1 md:gap-5'>
                    <div>
                        <div className="mr-2 relative w-full sm:pb-0 pb-1 mt-3">
                            <p className='text-black text-lg mb-2'>First Name</p>
                            <input
                                placeholder="First Name"
                                className="w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-3 py-2  border outline-gray-400 flex justify-start items-center"
                                value={userDetail.firstName}
                                onChange={(text) => {
                                    setUserDetail({ ...userDetail, firstName: text.target.value });
                                }}
                            />
                        </div>
                        {submitted && userDetail.firstName === "" && (
                            <p className="text-red-700 mt-1">First Name is required</p>
                        )}
                    </div>

                    <div>
                        <div className="mr-2 relative w-full sm:pb-0 pb-1 mt-3">
                            <p className='text-black text-lg mb-2'>Last Name</p>
                            <input
                                placeholder="Last Name"
                                className="w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-3 py-2  border outline-gray-400 flex justify-start items-center"
                                value={userDetail.lastName}
                                onChange={(text) => {
                                    setUserDetail({ ...userDetail, lastName: text.target.value });
                                }}
                            />
                        </div>
                        {submitted && userDetail.lastName === "" && (
                            <p className="text-red-700 mt-1">Last Name is required</p>
                        )}
                    </div>
                </div>

                <div className="mr-2 relative w-full sm:pb-0 pb-1 mt-3">
                    <p className='text-black text-lg mb-2'>Email Address</p>
                    <input
                        placeholder="Email Address"
                        className="w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-3 py-2  border outline-gray-400 flex justify-start items-center"
                        value={userDetail.emailAddress}
                        onChange={(text) => {
                            setUserDetail({ ...userDetail, emailAddress: text.target.value });
                        }}
                    />
                </div>
                {submitted && userDetail.emailAddress === "" && (
                    <p className="text-red-700 mt-1">Email Address is required</p>
                )}

                <div className="mr-2 relative w-full sm:pb-0 pb-1 mt-3">
                    <p className='text-black text-lg mb-2'>Reason for Complaint</p>
                    <input
                        placeholder="Choose your reason for Contacting us"
                        className="w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-3 py-2  border outline-gray-400 flex justify-start items-center"
                        value={userDetail.reasonForComplaint}
                        onChange={(text) => {
                            setUserDetail({ ...userDetail, reasonForComplaint: text.target.value });
                        }}
                    />
                </div>
                {submitted && userDetail.reasonForComplaint === "" && (
                    <p className="text-red-700 mt-1">Reason for Complaint is required</p>
                )}

                <div className="mr-2 relative w-full sm:pb-0 pb-1 mt-3">
                    <p className='text-black text-lg mb-2'>Please Provide any Details</p>
                    <input
                        placeholder="Please Provide any Details"
                        className="w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-3 py-2  border outline-gray-400 flex justify-start items-center"
                        value={userDetail.Details}
                        onChange={(text) => {
                            setUserDetail({ ...userDetail, Details: text.target.value });
                        }}
                    />
                </div>
                {submitted && userDetail.Details === "" && (
                    <p className="text-red-700 mt-1">Please Provide any Details is required</p>
                )}
                <div className='mt-5'>
                    <button
                        onClick={submit}
                        type="button"
                        className="text-black  sm:py-3 py-2 w-full rounded-2xl text-xl bg-custom-yellow"
                    >
                        Submit
                    </button>

                </div>

                <div className='flex flex-col justify-center items-center'>
                    <p className='text-md md:text-lg text-black my-5'>If your complaint has not been handled properly or there has been a delay in resolving the issue to your satisfaction, please escalate to our Chief Officer: <a href='mailto:sk@twinhatch.com' className='text-blue-800'>sk@twinhatch.com</a></p>
                </div>
                <div className='flex flex-row justify-center items-center border-t-2 border-slate-400 pt-5'>
                    <img className='w-20 h-20' src='/Logo-1.jpeg' />
                    <p className='text-md md:text-lg text-black pl-5'>Powedred by Twinhatch private limited</p>
                </div>
            </div>
        </section >
    )
}

export default Support