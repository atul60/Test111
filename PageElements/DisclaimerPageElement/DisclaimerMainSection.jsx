import './DisclaimerMainSectionCss.css'
import AnimatedText from "../../AnimatedText"
import { logDOM } from '@testing-library/dom';
export default function DisclaimerMainSection() {
    const legalDisclaimerArray = [
        {
            id: 1,
            title: "Introduction",
            content: "All artistic work, walkthrough, E-brochure, views etc. as made available in this website are indicative in nature and do not amount to any agreement or legally binding condition on the Company. The specifications as displayed in the website are subject to change, as may be decided by the Company or any Competent Authority and the applicant/allottee or any person using this website shall not have any right to raise any objection in this regard. The materials and information in the website are provided \"AS IS\" and without any implied or express warranties by the Company, including but not limited to, merchantability or fitness for appropriate purpose. The users are suggested to consult their own advisors with respect to their legal and tax situation for any direct or indirect, incidental, consequential damages arising out of use of information made available in the website."
        },
        {
            id: 2,
            title: "About Project Details",
            content: "The layout, landscapes, pathways, connectors, images, specifications, villas / bungalows / apartment / complex plans, features, amenities and facilities as shown in various collaterals and mediums are preliminary and subject to change(s)/variation(s). Such variations, additions, alterations, deletions and/or modifications therein as it may decide at its sole discretion, deem appropriate and fit, or as may be directed by any competent authority. Such alternations may include change in location, increase or decrease in the area of the flats, floors, buildings or towers. No complaint regarding design, layout and accommodation shall be entertained by the Company. The map shown is not to scale and the distances mentioned are approximate under ideal traffic conditions. All the exterior and interior images, furniture and fittings are not part of standard deliverables."
        },
        {
            id: 3,
            title: "Trademark",
            content: "The website contains trade mark, graphic images, buttons, layout and other texts to distinguish its services and products. This trademark and service marks shall always remain intellectual property of the Company and are protected under the laws of India."
        },
        {
            id: 4,
            title: "Copyright",
            content: "The information, text, graphic, images, pdfs, videos, sounds, link and any other information or other resources published or contained in the website are either owned exclusively by the Company or the Company has license to use the same, which will not be copied, distributed, displayed, reproduced by the user of the website, in any form or by any means whether electronic, mechanical, recording or otherwise without written approval of the Company."
        },
        {
            id: 5,
            title: "Hyperlink",
            content: "The Company never warranties or intending to give warranties to Hyperlink(s) set-out on its website as to whether it will be accurate at the time of your access. These links are provided for convenience of the users only and may not remain current or up-to-date at the time of use. Since the Company has no control on such Hyperlinks, such Hyperlinks should not be construed as an endorsement, approval or recommendation by the Company of the owner or operator of these Hyperlink(s) or any information, graphics, materials, products or services referred or contained on these Hyperlinks, unless and until to the extent express stipulated to the contrary."
        },
        {
            id: 6,
            title: "Information",
            content: "The Company hereby confirms and accepts that all information provided on the website (including general information) is not in the nature of advice. The Company is not obliged to monitor any transmission made through the representative webpage, however, the Company has the right to monitor any transmission or transfer of data if it is made through or made available to this website. The Company may use the \"disclosure information\" of the users which is gathered from the website. The Company shall not be liable to any information (direct or indirect) generated through any action taken or reliance by the user on any information or any other material accessed through the website including via any Hyperlink. The site may not operate continuously without any interruption. It may be suspended and/or discontinued with or without any particular reason at any time without the Company being liable for any direct or indirect loss to anybody as a result of such action."
        },
        {
            id: 7,
            title: "Liability",
            content: "The Company, in any event, shall not be responsible for any loss and/or damage in any nature whatsoever, arising out of whether in contract or tort or otherwise which may be suffered by the user in connection with or arising out of use of the website or any Hyperlink either by way of loss of profits, loss of business opportunities, business interruption or loss of information etc."
        },
        {
            id: 8,
            title: "Termination of Access",
            content: "Breach of any of the above-mentioned conditions by the user will attract immediate termination of the license of the user, without any legal notice. The provisions herein, excluding but limited to and disclaiming the liability of the Company will nevertheless survive such termination."
        },
        {
            id: 9,
            title: "General",
            content: "If any of these conditions are unenforceable or declared illegal due to any reason, the remaining conditions shall, nevertheless, remain valid and continue to be enforceable. The user shall be completely responsible for all charges, fees, duties, taxes arising out of the use of the website."
        },
        {
            id: 10,
            title: "Jurisdiction",
            content: "These conditions of disclaimer are governed by the relevant laws of West Bengal and the users are agreed to submit to the exclusive jurisdiction of the competent courts at Kolkata, India. To return to the site, click wherever indicated, and by doing so the user acknowledges that the user has read, understood and accepted the conditions herein."
        }
    ];
    console.log("array is ==>", legalDisclaimerArray);

    // DisclaimerContentWrapper
    // DisclaimerCard
    return (
        <>
            <div className="DisclaimerMainContainer">
                <div className="ourPackageUpperSection disclaimer-page">
                    <AnimatedText
                        tag="h2"
                        type="words"
                        y={30}
                        className="rb-title ourpackageTitle"
                    >
                        Disclaimer
                    </AnimatedText>
                </div>

                <div className="DisclaimerContentWrapper">
                    <div className="DisclaimerCard">

                        {
                            legalDisclaimerArray.map((v, i) => (
                                <div key={i}>
                                    <h4 className='disclaimer-heading'>{v.title}</h4>
                                    {/* <br /> */}
                                    <p className='disclaimer-text'>{v.content}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>

            </div>


        </>
    )
}