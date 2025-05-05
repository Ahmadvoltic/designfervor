import JoinUs from "@/components/JoinUs";
import PrimaryHero from "@/components/PrimaryHero";
import React from "react";
import Heading from "@/components/Texts/PrivacyPolicyHeading";
import Line from "@/components/Texts/PrivacyPolicyDesc";

const PrivacyPolicy = () => {
  const content = [
    {
      title: "1. Information We Collect",
      desc: "We may collect the following types of information:",
      points: [
        {
          boldText: "Business Contact Information: ",
          text: "Name, job title, email address, phone number, and company name.",
        },
        {
          boldText: "Business Details: ",
          text: "Industry, company size, business address, VAT or tax identification numbers.",
        },
        {
          boldText: "Account Information: ",
          text: "Login credentials, purchase history, preferences.",
        },
        {
          boldText: "Usage Data: ",
          text: "IP address, browser type, pages visited, time spent, referring URLs.",
        },
        {
          boldText: "Communication Data: ",
          text: "Messages, emails, call logs, and other communications with us.",
        },
      ],
    },
    {
      title: "2. How We Use Your Information",
      desc: "We use the information we collect for legitimate business purposes, including to:",
      points: [
        {
          boldText: "",
          text: "Provide and maintain our services.",
        },
        {
          boldText: "",
          text: "Communicate with you about our offerings.",
        },
        {
          boldText: "",
          text: "Process transactions and manage contracts.",
        },
        {
          boldText: "",
          text: "Improve our website and user experience.",
        },
        {
          boldText: "",
          text: "Respond to inquiries and provide support.",
        },
        {
          boldText: "",
          text: "Send updates, newsletters, and marketing materials (you may opt out at any time).",
        },
        {
          boldText: "",
          text: "Comply with legal and regulatory obligations.",
        },
      ],
    },
    {
      title: "3. Legal Basis for Processing (GDPR)",
      desc: "If you are located in the European Economic Area (EEA), we process your data under the following legal bases:",
      points: [
        {
          boldText: "",
          text: "Your consent.",
        },
        {
          boldText: "",
          text: "The performance of a contract.",
        },
        {
          boldText: "",
          text: "Compliance with a legal obligation.",
        },
        {
          boldText: "",
          text: "Legitimate business interests.",
        },
      ],
    },
    {
      title: "4. Information Sharing and Disclosure",
      desc: "We do not sell your personal data. We may share information with:",
      points: [
        {
          boldText: "Service providers: ",
          text: "Who help us operate our website and business.",
        },
        {
          boldText: "Business partners: ",
          text: "For joint offerings (with appropriate consent where required).",
        },
        {
          boldText: "Legal authorities: ",
          text: "If required by law or to protect our legal rights.",
        },
      ],
    },
    {
      title: "5. Data Retention",
      desc: "We retain your personal information only as long as necessary for the purposes stated in this policy or as required by law.",
    },
    {
      title: "6. Data Security",
      desc: "We implement appropriate technical and organizational measures to protect your personal data from unauthorized access, use, or disclosure.",
    },
    {
      title: "7. Your Rights",
      desc: "Depending on your location, you may have the following rights:",
      points: [
        {
          boldText: "",
          text: "Access to your personal data.",
        },
        {
          boldText: "",
          text: "Correction of inaccurate data.",
        },
        {
          boldText: "",
          text: `Deletion of your data ("Right to be forgotten").`,
        },
        {
          boldText: "",
          text: "Objection to or restriction of processing.",
        },
        {
          boldText: "",
          text: "Data portability.",
        },
        {
          boldText: "",
          text: "Withdrawal of consent.",
        },
      ],
    },
    {
      title: "8. International Transfers",
      desc: "If we transfer your data outside of your country, we ensure appropriate safeguards are in place in accordance with applicable data protection laws.",
    },
    {
      title: "9. Cookies and Tracking Technologies",
      desc: "We use cookies and similar technologies to enhance your experience and analyze site usage. You can control cookies through your browser settings.",
    },
    {
      title: "10. Third-Party Links",
      desc: "Our website may contain links to other websites. We are not responsible for the privacy practices of those third-party sites.",
    },
    {
      title: "11. Changes to This Policy",
      desc: "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.",
    },
    {
      title: "12. Contact Us",
      desc: "If you have questions or concerns about this policy or our data practices, contact us at:",
    },
  ];

  return (
    <div className="w-full h-auto overflow-hidden">
      <PrimaryHero
        primaryText="PRIVACY POLICY"
        primaryDesc="Protecting your privacy is our top priority. This policy outlines how we collect, use, and safeguard your information to ensure a safe and secure experience"
      />
      <div className="w-full h-auto py-5 sm:py-7 md:py-10 lg:py-12 xl:py-25 px-5 sm:px-7 md:px-10 lg:px-12">
        <div className="container 2xl:mx-auto flex flex-col gap-6 sm:gap-12">
          <div className="w-full h-auto flex flex-col gap-3 sm:gap-6">
            <Heading text="Privacy Policy" />
            <Line
              boldText="DesignTingle "
              text="is committed to protecting your privacy. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you visit our website or engage with our services."
            />
          </div>
          {content.map((v, i) => {
            return (
              <div key={i} className={`w-full h-auto flex flex-col gap-3 sm:gap-6`}>
                <Heading text={v.title} />
                <div className="w-full h-auto">
                  <Line text={v.desc} />
                  <ul className="pl-7 list-disc w-full h-auto">
                    {v.points?.map((vs, is) => {
                      return (
                        <li key={is}>
                          <Line boldText={vs.boldText} text={vs.text} />
                        </li>
                      );
                    })}
                  </ul>
                  {v.title === "7. Your Rights" && (
                    <p className="font-normal text-lg leading-[29px] text-black Poppins">
                      To exercise any of these rights, contact us at{" "}
                      <span className="font-medium">Info@designtingle.</span>
                    </p>
                  )}
                  {v.title === "12. Contact Us" && (
                    <ul className="text-black Poppins">
                      <Line boldText="Design Tingle" />
                      <Line boldText="Info@designtingle" />
                      <Line text="Email: Info@designtingle" />
                      <Line text="Phone: +1 206 701 6598" />
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <JoinUs />
    </div>
  );
};

export default PrivacyPolicy;
